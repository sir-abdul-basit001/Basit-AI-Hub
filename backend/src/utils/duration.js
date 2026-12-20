const UNITS = { s: 1000, m: 60 * 1000, h: 60 * 60 * 1000, d: 24 * 60 * 60 * 1000 }

export const toMs = (value) => {
  const match = /^(\d+)([smhd])$/.exec(value)
  if (!match) throw new Error(`Invalid duration: ${value}`)
  return Number(match[1]) * UNITS[match[2]]
}
