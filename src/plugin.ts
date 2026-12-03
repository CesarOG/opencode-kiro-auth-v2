import { KIRO_CONSTANTS } from './constants.js'
import { AuthHandler } from './core/auth/auth-handler.js'
import { KeepAliveController } from './core/auth/token-keepalive.js'
import { RequestHandler } from './core/request/request-handler.js'
import {
  hashDiagnosticIdentity,
  KIRO_DIAGNOSTIC_AGENT_HEADER,
  KIRO_DIAGNOSTIC_MESSAGE_HEADER,
  KIRO_DIAGNOSTIC_SESSION_HEADER,
  KIRO_DIAGNOSTIC_TRACE_HEADER,
  KIRO_REQUEST_KIND_HEADER
} from './core/request/request-kind.js'
import { AccountCache } from './infrastructure/database/account-cache.js'
import { AccountRepository } from './infrastructure/database/account-repository.js'
import { modelCatalog } from './model-catalog.js'
import { AccountManager } from './plugin/accounts.js'
import { bootstrapAuthIfNeeded } from './plugin/auth-bootstrap.js'
import { loadConfig } from './plugin/config/index.js'
import { migrateSafeFilesIfNeeded } from './plugin/storage/migrate-layout.js'

type ToastFunction = (message: string, variant: string) => void

const KIRO_PROVIDER_ID = 'kiro-auth'

let activeKeepAliveController: KeepAliveController | null = null
let keepAliveTeardownRegistered = false

function disposeActiveKeepAliveController(): void {
  activeKeepAliveController?.dispose()
  activeKeepAliveController = null
}

function registerKeepAliveTeardown(): void {
  if (keepAliveTeardownRegistered) {
    return
  }

  keepAliveTeardownRegistered = true
  process.once('beforeExit', disposeActiveKeepAliveController)
  process.once('SIGTERM', disposeActiveKeepAliveController)
}

function installKeepAliveController(controller: KeepAliveController, enabled: boolean): void {
  disposeActiveKeepAliveController()
  activeKeepAliveController = controller
  if (enabled) {
    registerKeepAliveTeardown()
  }
  controller.start()
}

export function __getActiveKeepAliveControllerForTest(): KeepAliveController | null {
  return activeKeepAliveController
}

export async function createRuntime(directory: string, client?: any) {
  try {
    migrateSafeFilesIfNeeded()
  } catch (error) {
    console.warn(
      'Kiro storage layout migration failed non-fatally:',
      error instanceof Error ? error.message : String(error)
    )
  }

  const config = loadConfig(directory)

  const cache = new AccountCache(60000)
  const repository = new AccountRepository(cache)

  const authHandler = new AuthHandler(config, repository)
  const accountManager = await AccountManager.loadFromDisk(config.account_selection_strategy, {
    quotaAvoidanceEnabled: config.quota_avoidance_enabled,
    quotaReserveThreshold: config.quota_reserve_threshold,
    stopOnOverage: config.stop_on_overage,
    overageThreshold: config.overage_threshold,
    distributeAcrossProcesses: config.distribute_across_processes,
    perRequestSpread: config.per_request_spread,
    invalidateAccountCache: (accountId) => repository.invalidateAccount(accountId)
  })
  authHandler.setAccountManager(accountManager)

  const requestHandler = new RequestHandler(accountManager, config, repository, client)
  authHandler.setAccountRefreshService(requestHandler.sharedAccountRefreshService)
  const keepAlive = new KeepAliveController(
    config,
    accountManager,
    requestHandler.sharedTokenRefresher,
    repository
  )
  // Compute the base URL once so both the config hook and auth loader use the same value
  const baseURL = KIRO_CONSTANTS.BASE_URL.replace('/generateAssistantResponse', '').replace(
    '{{region}}',
    config.default_region || 'us-east-1'
  )

  return { config, authHandler, accountManager, repository, requestHandler, baseURL, keepAlive }
}

export const createKiroPlugin =
  (id: string) =>
  async ({ client, directory }: any) => {
    const { config, authHandler, requestHandler, baseURL, keepAlive } = await createRuntime(
      directory,
      client
    )
    installKeepAliveController(keepAlive, config.token_keepalive_enabled)
    const showToast: ToastFunction = (message: string, variant: string) => {
      client.tui.showToast({ body: { message, variant } }).catch(() => {})
    }

    return {
      config: async (input: any) => {
        // Ensure there's an auth entry so OpenCode calls the loader on startup.
        // This is a no-op if the entry already exists.
        bootstrapAuthIfNeeded(id)

        if (!input.provider) input.provider = {}
        if (!input.provider[id]) input.provider[id] = {}
        // Always set npm and api — these must be present regardless of whether
        // the user has already defined the provider in their opencode.json.
        input.provider[id].npm = '@ai-sdk/openai-compatible'
        // Set the base URL at the provider level. OpenCode reads provider.api as
        // model.api.url, which resolveSDK() uses to construct the endpoint URL.
        // Only set if not already overridden by the user.
        if (!input.provider[id].api) {
          input.provider[id].api = baseURL
        }
        if (!input.provider[id].models) {
          input.provider[id].models = structuredClone(modelCatalog)
        }
      },
      'chat.headers': async (input: any, output: { headers: Record<string, string> }) => {
        const providerID = input?.model?.providerID ?? input?.provider?.info?.id
        if (providerID !== id) return
        if (input?.agent === 'compaction') output.headers[KIRO_REQUEST_KIND_HEADER] = 'compaction'
        if (config.diagnostic_log_level === 'off') return

        output.headers[KIRO_DIAGNOSTIC_TRACE_HEADER] = crypto.randomUUID()
        const identities = [
          [KIRO_DIAGNOSTIC_SESSION_HEADER, hashDiagnosticIdentity(input?.sessionID)],
          [KIRO_DIAGNOSTIC_AGENT_HEADER, hashDiagnosticIdentity(input?.agent)],
          [KIRO_DIAGNOSTIC_MESSAGE_HEADER, hashDiagnosticIdentity(input?.message?.id)]
        ] as const
        for (const [header, value] of identities) {
          if (value !== undefined) output.headers[header] = value
        }
      },
      auth: {
        provider: id,
        loader: async (getAuth: any) => {
          await getAuth()
          await authHandler.initialize(showToast as any)

          return {
            apiKey: '',
            // Provide baseURL explicitly so the @ai-sdk/openai-compatible provider
            // always has a valid URL. The custom fetch below intercepts all Kiro
            // API calls, so this value is only used for URL construction.
            baseURL,
            fetch: (input: any, init?: any) => requestHandler.handle(input, init, showToast)
          }
        },
        methods: authHandler.getMethods()
      },
      provider: {
        id,
        models: async (provider: any) => {
          const models = provider?.models || {}
          const normalized: Record<string, any> = {}

          for (const [modelID, model] of Object.entries(models)) {
            const modelInfo = model as any
            normalized[modelID] = {
              ...modelInfo,
              api: {
                ...modelInfo.api,
                npm: '@ai-sdk/openai-compatible',
                // Ensure url is always set. modelInfo.api.url should already be
                // populated from the config hook's provider.api field, but we
                // set it explicitly as a fallback for any edge cases.
                url: modelInfo.api?.url || baseURL
              }
            }
          }

          return normalized
        }
      }
    }
  }

export const KiroOAuthPlugin = createKiroPlugin(KIRO_PROVIDER_ID)
