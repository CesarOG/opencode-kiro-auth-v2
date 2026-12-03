export { KiroOAuthPlugin } from './plugin.js'

export type { KiroConfig } from './plugin/config/index.js'
export type { KiroAuthMethod, KiroRegion, ManagedAccount } from './plugin/types.js'

import { KiroOAuthPlugin } from './plugin.js'
import { v2Plugin } from './server-v2.js'

export default { ...v2Plugin, server: KiroOAuthPlugin }
