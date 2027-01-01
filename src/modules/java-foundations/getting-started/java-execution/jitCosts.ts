export const initialCosts = {
  calls: 5,
  setup: 100,
  interpreted: 10,
  native: 2,
  observe: 10
}

export function compareCosts({ calls, setup, interpreted, native, observe }: typeof initialCosts) {
  const first = Math.min(calls, observe)
  const remaining = calls - first
  const investment = remaining > 0 ? setup : 0
  const savings = interpreted - native
  const baseline = calls * interpreted
  const strategy = first * interpreted + investment + remaining * native
  return {
    first, remaining, investment, baseline, strategy,
    firstWin: savings > 0 ? observe + Math.floor(setup / savings) + 1 : null
  }
}
