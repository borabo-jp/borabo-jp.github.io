/** What the chaos-to-order scene shows at a given scroll progress. Pure: no DOM, no imports. */
export type SceneState = {
  /** 1 = the full mess, 0 = gone. Falls linearly to 0 by progress 0.35. */
  mess: number
  /** Index of the newest revealed stage (0 when none or one is shown). */
  active: number
  /** How many stages are shown, 0..stageCount. */
  revealed: number
}

const MESS_GONE_AT = 0.35
const REVEAL_FROM = 0.2

const clamp01 = (v: number) => Math.min(1, Math.max(0, v))

export function sceneState(progress: number, stageCount: number): SceneState {
  const p = clamp01(progress)
  const mess = clamp01(1 - p / MESS_GONE_AT)
  const revealed = p <= REVEAL_FROM ? 0 : Math.min(stageCount, Math.floor(((p - REVEAL_FROM) / (1 - REVEAL_FROM)) * stageCount) + 1)
  return { mess, active: Math.max(0, revealed - 1), revealed }
}
