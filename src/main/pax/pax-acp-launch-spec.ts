import { join } from 'node:path'
import { agentSessionSetupFor } from '../../shared/agent-session/lifecycle/launch/agent-session-setup-commands'
import { GENERIC_ACP_DIALECT } from '../acp/acp-dialects/acp-dialect'
import { directoryAccountBinding } from '../acp/launch/acp-account-binding'
import type { AcpLaunchSpec } from '../acp/launch/acp-launch-contract'

export const PAX_LAUNCH_SPEC: AcpLaunchSpec = {
  agent: 'pax',
  // Bare pax may be the POSIX archive utility.
  command: 'pydantic-ai-pax',
  launchesWithModel: true,
  args: ({ model }) => (model ? ['acp', '--model', model] : ['acp']),
  env: {},
  dialect: GENERIC_ACP_DIALECT,
  loginCommand: agentSessionSetupFor('pax')?.loginCommand ?? [],
  account: directoryAccountBinding('XDG_CONFIG_HOME', (home) => join(home, '.config')),
  installDirectories: ({ homePath }) => [join(homePath, '.local', 'bin')],
  minimumVersions: ['0.81.0'],
  modelDiscovery: { kind: 'session', listingNamesConfiguredModel: false },
  botToolsOff: "Pax doesn't connect the MCP servers supplied by Orca",
  instructions: {
    eachStart: true,
    // Stock Pax ignores session metadata. Require an explicit opt-in for bot instructions.
    launch: async ({ text }) => ({
      sessionMeta: { 'orca.instructions': text },
      takesSessionMeta: (init) => init.agentCapabilities?._meta?.['orca.instructions'] === true
    })
  },
  transcriptImport: null,
  sessionHistory: {
    rowAgents: [],
    rowSessionId: (link) => link.handle.nativeId,
    parseResumeArgs: () => null
  }
}
