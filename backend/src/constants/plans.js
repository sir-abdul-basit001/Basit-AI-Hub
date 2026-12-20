export const PLANS = Object.freeze({
  FREE: {
    requests: 10,
    tokens: 30000,
  },
  PRO: {
    requests: 200,
    tokens: 600000,
  },
  BUSINESS: {
    requests: 1000,
    tokens: 3000000,
  },
})

export const PLAN_LIMITS = Object.freeze({
  free: {
    dailyRequests: 10,
    dailyTokens: 30000,
  },
  pro: {
    dailyRequests: 200,
    dailyTokens: 600000,
  },
  business: {
    dailyRequests: 1000,
    dailyTokens: 3000000,
  },
})
