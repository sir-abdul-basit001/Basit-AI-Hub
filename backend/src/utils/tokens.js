export function estimateTokens(text = '') { return Math.max(1, Math.ceil(String(text).length / 4)); }
