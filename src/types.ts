export type Purpose = 'convert' | 'inform' | 'support' | 'educate' | 'engage'
export type FunnelStage = 'awareness' | 'consideration' | 'decision' | 'retention'
export type Tone = 'technical' | 'casual' | 'formal' | 'persuasive' | 'neutral'

export interface ContentIntent {
  purpose: Purpose | null
  audience: string[]
  funnelStage: FunnelStage | null
  tone: Tone[]
  constraints: string
}

export const PURPOSE_OPTIONS: Purpose[] = [
  'convert',
  'inform',
  'support',
  'educate',
  'engage',
]

export const FUNNEL_STAGE_OPTIONS: FunnelStage[] = [
  'awareness',
  'consideration',
  'decision',
  'retention',
]

export const TONE_OPTIONS: Tone[] = [
  'technical',
  'casual',
  'formal',
  'persuasive',
  'neutral',
]
