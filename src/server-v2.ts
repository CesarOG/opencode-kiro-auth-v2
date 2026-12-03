import { createAdaptorServer } from '@hono/node-server'
import { Integration, Model, Plugin, Provider } from '@opencode/plugin'
import { randomBytes } from 'node:crypto'
import { once } from 'node:events'
import { rm } from 'node:fs/promises'
import { createCliWorkspace, handleCliRequest } from './cli-transport.js'
import { modelCatalog } from './model-catalog.js'

const id = Provider.ID.make('kiro-auth')

export const v2Plugin = Plugin.define({
  id,
  async setup(ctx) {
    const directory = await createCliWorkspace()
    const shutdown = new AbortController()
    const secret = randomBytes(32).toString('hex')
    // The native OpenAI-compatible driver speaks HTTP. Keep its bridge local,
    // and authorize only requests issued by this plugin instance.
    const server = createAdaptorServer({
      fetch: async (req) => {
        if (req.headers.get('authorization') !== `Bearer ${secret}`) {
          return new Response(null, { status: 401 })
        }
        if (req.method !== 'POST' || new URL(req.url).pathname !== '/chat/completions') {
          return new Response(null, { status: 404 })
        }
        return handleCliRequest(req, directory, shutdown.signal)
      }
    })
    const cleanup = async () => {
      shutdown.abort()
      server.close()
      if ('closeAllConnections' in server) server.closeAllConnections()
      await rm(directory, { recursive: true, force: true })
    }
    try {
      server.listen(0, '127.0.0.1')
      await once(server, 'listening')
      const address = server.address()
      if (!address || typeof address === 'string') throw new Error('Missing Kiro bridge port')
      const baseURL = `http://127.0.0.1:${address.port}`
      const models = Object.entries(modelCatalog).map(([key, spec]) => {
        const model = Model.Info.default(id, Model.ID.make(key))
        return {
          ...model,
          name: spec.name,
          limit: spec.limit,
          capabilities: { ...model.capabilities, input: ['text'], output: ['text'] }
        }
      })
      await ctx.provider.transform((editor) =>
        editor.add({
          info: {
            ...Provider.Info.empty(id),
            name: 'Kiro',
            activation: 'enabled',
            integrationID: Integration.ID.make(id),
            package: '@opencode/ai/providers/openai-compatible',
            settings: { baseURL }
          },
          models
        })
      )
      await ctx.integration.transform((editor) =>
        editor.method.update({
          integrationID: id,
          method: {
            id: 'cli',
            type: 'external',
            label: 'Kiro CLI (kiro-cli login)'
          }
        })
      )
      await ctx.session.hook(
        'http.request',
        (event) => {
          if (new URL(event.request.url).origin !== baseURL)
            throw new Error('Unexpected Kiro bridge origin')
          event.request.headers.set('authorization', `Bearer ${secret}`)
        },
        { providerID: id }
      )
      return cleanup
    } catch (error) {
      await cleanup()
      throw error
    }
  }
})
