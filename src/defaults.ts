import type { ContentIntent } from './types'

export function createDefault(): ContentIntent {
  return {
    purpose: null,
    audience: [],
    funnelStage: null,
    tone: [],
    constraints: '',
  }
}

export function validateContent(raw: unknown): { content: ContentIntent } {
  const defaults = createDefault()
  if (!raw || typeof raw !== 'object') return { content: defaults }

  const obj = raw as Record<string, unknown>
  return {
    content: {
      purpose:
        typeof obj.purpose === 'string' ? (obj.purpose as ContentIntent['purpose']) : defaults.purpose,
      audience: Array.isArray(obj.audience)
        ? obj.audience.filter((v): v is string => typeof v === 'string')
        : defaults.audience,
      funnelStage:
        typeof obj.funnelStage === 'string'
          ? (obj.funnelStage as ContentIntent['funnelStage'])
          : defaults.funnelStage,
      tone: Array.isArray(obj.tone)
        ? obj.tone.filter((v): v is string => typeof v === 'string') as ContentIntent['tone']
        : defaults.tone,
      constraints:
        typeof obj.constraints === 'string' ? obj.constraints : defaults.constraints,
    },
  }
}
