import { recentModels } from './recent-models.js'

export const modelCatalog = {
  ...Object.fromEntries(
    recentModels.map(({ id, name, context }) => [
      id,
      {
        name,
        limit: { context, output: 8192 },
        modalities: { input: ['text'], output: ['text'] }
      }
    ])
  ),
  auto: {
    name: 'Auto (1.0x)',
    limit: { context: 200000, output: 64000 },
    modalities: { input: ['text', 'image', 'pdf'], output: ['text'] }
  },
  // Claude Sonnet
  'claude-sonnet-4': {
    name: 'Claude Sonnet 4.0 (1.3x)',
    limit: { context: 200000, output: 64000 },
    modalities: { input: ['text', 'image', 'pdf'], output: ['text'] }
  },
  'claude-sonnet-4-5': {
    name: 'Claude Sonnet 4.5 (1.3x)',
    limit: { context: 200000, output: 64000 },
    modalities: { input: ['text', 'image', 'pdf'], output: ['text'] }
  },
  'claude-sonnet-4-6': {
    name: 'Claude Sonnet 4.6 (1.3x)',
    limit: { context: 1000000, output: 64000 },
    modalities: { input: ['text', 'image', 'pdf'], output: ['text'] }
  },
  'claude-sonnet-4-6-low': {
    name: 'Claude Sonnet 4.6 (low) (1.3x)',
    limit: { context: 1000000, output: 64000 },
    modalities: { input: ['text', 'image', 'pdf'], output: ['text'] }
  },
  'claude-sonnet-4-6-medium': {
    name: 'Claude Sonnet 4.6 (medium) (1.3x)',
    limit: { context: 1000000, output: 64000 },
    modalities: { input: ['text', 'image', 'pdf'], output: ['text'] }
  },
  'claude-sonnet-4-6-high': {
    name: 'Claude Sonnet 4.6 (high) (1.3x)',
    limit: { context: 1000000, output: 64000 },
    modalities: { input: ['text', 'image', 'pdf'], output: ['text'] }
  },
  'claude-sonnet-4-6-max': {
    name: 'Claude Sonnet 4.6 (max) (1.3x)',
    limit: { context: 1000000, output: 64000 },
    modalities: { input: ['text', 'image', 'pdf'], output: ['text'] }
  },
  'claude-sonnet-5': {
    name: 'Claude Sonnet 5 (1.3x)',
    limit: { context: 1000000, output: 64000 },
    modalities: { input: ['text', 'image', 'pdf'], output: ['text'] }
  },
  'claude-sonnet-5-low': {
    name: 'Claude Sonnet 5 (low) (1.3x)',
    limit: { context: 1000000, output: 64000 },
    modalities: { input: ['text', 'image', 'pdf'], output: ['text'] }
  },
  'claude-sonnet-5-medium': {
    name: 'Claude Sonnet 5 (medium) (1.3x)',
    limit: { context: 1000000, output: 64000 },
    modalities: { input: ['text', 'image', 'pdf'], output: ['text'] }
  },
  'claude-sonnet-5-high': {
    name: 'Claude Sonnet 5 (high) (1.3x)',
    limit: { context: 1000000, output: 64000 },
    modalities: { input: ['text', 'image', 'pdf'], output: ['text'] }
  },
  'claude-sonnet-5-xhigh': {
    name: 'Claude Sonnet 5 (xhigh) (1.3x)',
    limit: { context: 1000000, output: 64000 },
    modalities: { input: ['text', 'image', 'pdf'], output: ['text'] }
  },
  'claude-sonnet-5-max': {
    name: 'Claude Sonnet 5 (max) (1.3x)',
    limit: { context: 1000000, output: 64000 },
    modalities: { input: ['text', 'image', 'pdf'], output: ['text'] }
  },
  // Claude Haiku
  'claude-haiku-4-5': {
    name: 'Claude Haiku 4.5 (0.4x)',
    limit: { context: 200000, output: 64000 },
    modalities: { input: ['text', 'image'], output: ['text'] }
  },
  // Claude Opus
  'claude-opus-4-5': {
    name: 'Claude Opus 4.5 (2.2x)',
    limit: { context: 200000, output: 64000 },
    modalities: { input: ['text', 'image', 'pdf'], output: ['text'] }
  },
  'claude-opus-4-6': {
    name: 'Claude Opus 4.6 (2.2x)',
    limit: { context: 1000000, output: 64000 },
    modalities: { input: ['text', 'image', 'pdf'], output: ['text'] }
  },
  'claude-opus-4-7': {
    name: 'Claude Opus 4.7 (2.2x)',
    limit: { context: 1000000, output: 64000 },
    modalities: { input: ['text', 'image', 'pdf'], output: ['text'] }
  },
  'claude-opus-4-7-low': {
    name: 'Claude Opus 4.7 (low) (2.2x)',
    limit: { context: 1000000, output: 64000 },
    modalities: { input: ['text', 'image', 'pdf'], output: ['text'] }
  },
  'claude-opus-4-7-medium': {
    name: 'Claude Opus 4.7 (medium) (2.2x)',
    limit: { context: 1000000, output: 64000 },
    modalities: { input: ['text', 'image', 'pdf'], output: ['text'] }
  },
  'claude-opus-4-7-high': {
    name: 'Claude Opus 4.7 (high) (2.2x)',
    limit: { context: 1000000, output: 64000 },
    modalities: { input: ['text', 'image', 'pdf'], output: ['text'] }
  },
  'claude-opus-4-7-xhigh': {
    name: 'Claude Opus 4.7 (xhigh) (2.2x)',
    limit: { context: 1000000, output: 64000 },
    modalities: { input: ['text', 'image', 'pdf'], output: ['text'] }
  },
  'claude-opus-4-7-max': {
    name: 'Claude Opus 4.7 (max) (2.2x)',
    limit: { context: 1000000, output: 64000 },
    modalities: { input: ['text', 'image', 'pdf'], output: ['text'] }
  },
  'claude-opus-4-8': {
    name: 'Claude Opus 4.8 (2.2x)',
    limit: { context: 1000000, output: 64000 },
    modalities: { input: ['text', 'image', 'pdf'], output: ['text'] }
  },
  'claude-opus-4-8-low': {
    name: 'Claude Opus 4.8 (low) (2.2x)',
    limit: { context: 1000000, output: 64000 },
    modalities: { input: ['text', 'image', 'pdf'], output: ['text'] }
  },
  'claude-opus-4-8-medium': {
    name: 'Claude Opus 4.8 (medium) (2.2x)',
    limit: { context: 1000000, output: 64000 },
    modalities: { input: ['text', 'image', 'pdf'], output: ['text'] }
  },
  'claude-opus-4-8-high': {
    name: 'Claude Opus 4.8 (high) (2.2x)',
    limit: { context: 1000000, output: 64000 },
    modalities: { input: ['text', 'image', 'pdf'], output: ['text'] }
  },
  'claude-opus-4-8-xhigh': {
    name: 'Claude Opus 4.8 (xhigh) (2.2x)',
    limit: { context: 1000000, output: 64000 },
    modalities: { input: ['text', 'image', 'pdf'], output: ['text'] }
  },
  'claude-opus-4-8-max': {
    name: 'Claude Opus 4.8 (max) (2.2x)',
    limit: { context: 1000000, output: 64000 },
    modalities: { input: ['text', 'image', 'pdf'], output: ['text'] }
  },
  'claude-opus-4-8-thinking': {
    name: 'Claude Opus 4.8 Thinking (2.2x)',
    limit: { context: 1000000, output: 64000 },
    modalities: { input: ['text', 'image', 'pdf'], output: ['text'] }
  },
  'claude-opus-5': {
    name: 'Claude Opus 5 (2.2x)',
    limit: { context: 1000000, output: 64000 },
    modalities: { input: ['text', 'image', 'pdf'], output: ['text'] }
  },
  'claude-opus-5-low': {
    name: 'Claude Opus 5 (low) (2.2x)',
    limit: { context: 1000000, output: 64000 },
    modalities: { input: ['text', 'image', 'pdf'], output: ['text'] }
  },
  'claude-opus-5-medium': {
    name: 'Claude Opus 5 (medium) (2.2x)',
    limit: { context: 1000000, output: 64000 },
    modalities: { input: ['text', 'image', 'pdf'], output: ['text'] }
  },
  'claude-opus-5-high': {
    name: 'Claude Opus 5 (high) (2.2x)',
    limit: { context: 1000000, output: 64000 },
    modalities: { input: ['text', 'image', 'pdf'], output: ['text'] }
  },
  'claude-opus-5-xhigh': {
    name: 'Claude Opus 5 (xhigh) (2.2x)',
    limit: { context: 1000000, output: 64000 },
    modalities: { input: ['text', 'image', 'pdf'], output: ['text'] }
  },
  'claude-opus-5-max': {
    name: 'Claude Opus 5 (max) (2.2x)',
    limit: { context: 1000000, output: 64000 },
    modalities: { input: ['text', 'image', 'pdf'], output: ['text'] }
  },
  // Open weight models
  'deepseek-3.2': {
    name: 'DeepSeek 3.2 (0.25x)',
    limit: { context: 128000, output: 64000 },
    modalities: { input: ['text'], output: ['text'] }
  },
  'glm-5': {
    name: 'GLM-5 (0.5x)',
    limit: { context: 200000, output: 64000 },
    modalities: { input: ['text'], output: ['text'] }
  },
  'minimax-m2.5': {
    name: 'MiniMax M2.5 (0.25x)',
    limit: { context: 200000, output: 64000 },
    modalities: { input: ['text'], output: ['text'] }
  },
  'minimax-m2.1': {
    name: 'MiniMax M2.1 (0.15x)',
    limit: { context: 200000, output: 64000 },
    modalities: { input: ['text'], output: ['text'] }
  },
  'qwen3-coder-next': {
    name: 'Qwen3 Coder Next (0.05x)',
    limit: { context: 256000, output: 64000 },
    modalities: { input: ['text'], output: ['text'] }
  },
  'gpt-5.6-sol': {
    name: 'GPT 5.6 Sol (2.4x)',
    limit: { context: 272000, output: 64000 },
    modalities: { input: ['text', 'image'], output: ['text'] }
  },
  'gpt-5.6-sol-low': {
    name: 'GPT 5.6 Sol (low) (2.4x)',
    limit: { context: 272000, output: 64000 },
    modalities: { input: ['text', 'image'], output: ['text'] }
  },
  'gpt-5.6-sol-medium': {
    name: 'GPT 5.6 Sol (medium) (2.4x)',
    limit: { context: 272000, output: 64000 },
    modalities: { input: ['text', 'image'], output: ['text'] }
  },
  'gpt-5.6-sol-high': {
    name: 'GPT 5.6 Sol (high) (2.4x)',
    limit: { context: 272000, output: 64000 },
    modalities: { input: ['text', 'image'], output: ['text'] }
  },
  'gpt-5.6-sol-xhigh': {
    name: 'GPT 5.6 Sol (xhigh) (2.4x)',
    limit: { context: 272000, output: 64000 },
    modalities: { input: ['text', 'image'], output: ['text'] }
  },
  'gpt-5.6-sol-max': {
    name: 'GPT 5.6 Sol (max) (2.4x)',
    limit: { context: 272000, output: 64000 },
    modalities: { input: ['text', 'image'], output: ['text'] }
  },
  'gpt-5.6-terra': {
    name: 'GPT 5.6 Terra (1.2x)',
    limit: { context: 272000, output: 64000 },
    modalities: { input: ['text', 'image'], output: ['text'] }
  },
  'gpt-5.6-terra-low': {
    name: 'GPT 5.6 Terra (low) (1.2x)',
    limit: { context: 272000, output: 64000 },
    modalities: { input: ['text', 'image'], output: ['text'] }
  },
  'gpt-5.6-terra-medium': {
    name: 'GPT 5.6 Terra (medium) (1.2x)',
    limit: { context: 272000, output: 64000 },
    modalities: { input: ['text', 'image'], output: ['text'] }
  },
  'gpt-5.6-terra-high': {
    name: 'GPT 5.6 Terra (high) (1.2x)',
    limit: { context: 272000, output: 64000 },
    modalities: { input: ['text', 'image'], output: ['text'] }
  },
  'gpt-5.6-terra-xhigh': {
    name: 'GPT 5.6 Terra (xhigh) (1.2x)',
    limit: { context: 272000, output: 64000 },
    modalities: { input: ['text', 'image'], output: ['text'] }
  },
  'gpt-5.6-terra-max': {
    name: 'GPT 5.6 Terra (max) (1.2x)',
    limit: { context: 272000, output: 64000 },
    modalities: { input: ['text', 'image'], output: ['text'] }
  },
  'gpt-5.6-luna': {
    name: 'GPT 5.6 Luna',
    limit: { context: 272000, output: 64000 },
    modalities: { input: ['text', 'image'], output: ['text'] }
  },
  'gpt-5.6-luna-low': {
    name: 'GPT 5.6 Luna (low)',
    limit: { context: 272000, output: 64000 },
    modalities: { input: ['text', 'image'], output: ['text'] }
  },
  'gpt-5.6-luna-medium': {
    name: 'GPT 5.6 Luna (medium)',
    limit: { context: 272000, output: 64000 },
    modalities: { input: ['text', 'image'], output: ['text'] }
  },
  'gpt-5.6-luna-high': {
    name: 'GPT 5.6 Luna (high)',
    limit: { context: 272000, output: 64000 },
    modalities: { input: ['text', 'image'], output: ['text'] }
  },
  'gpt-5.6-luna-xhigh': {
    name: 'GPT 5.6 Luna (xhigh)',
    limit: { context: 272000, output: 64000 },
    modalities: { input: ['text', 'image'], output: ['text'] }
  },
  'gpt-5.6-luna-max': {
    name: 'GPT 5.6 Luna (max)',
    limit: { context: 272000, output: 64000 },
    modalities: { input: ['text', 'image'], output: ['text'] }
  }
}
