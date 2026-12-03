// IDs and context limits reported by `kiro-cli chat --list-models --format json`.
// The CLI does not advertise an output limit; use a conservative local cap.
export const recentModels = [
  { id: 'amazon-ergo', name: 'Amazon Ergo', context: 1000000 },
  { id: 'claude-opus-5-5', wire: 'claude-opus-5.5', name: 'Claude Opus 5.5', context: 1000000 },
  {
    id: 'claude-sonnet-5-5',
    wire: 'claude-sonnet-5.5',
    name: 'Claude Sonnet 5.5',
    context: 1000000
  },
  { id: 'claude-haiku-5-5', wire: 'claude-haiku-5.5', name: 'Claude Haiku 5.5', context: 1000000 },
  { id: 'gpt-6.2-astra', name: 'GPT 6.2 Astra', context: 986000 },
  { id: 'gpt-6-luna', name: 'GPT 6 Luna', context: 986000 },
  { id: 'grok-4.7', name: 'Grok 4.7', context: 500000 }
]
