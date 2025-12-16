/**
 * Currency formatting utilities
 */

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount)
}

export function formatNumber(num: number): string {
  return new Intl.NumberFormat('en-US', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(num)
}

export function formatTokens(tokens: number): string {
  if (tokens >= 1_000_000) {
    return `${(tokens / 1_000_000).toFixed(2)}M`
  }
  if (tokens >= 1_000) {
    return `${(tokens / 1_000).toFixed(2)}K`
  }
  return tokens.toString()
}

export function getTierLabel(tier: string): { label: string; callsPerMonth: number } {
  const tiers: Record<string, { label: string; callsPerMonth: number }> = {
    low: { label: 'Low (1K calls/month)', callsPerMonth: 1000 },
    medium: { label: 'Medium (10K calls/month)', callsPerMonth: 10000 },
    high: { label: 'High (100K calls/month)', callsPerMonth: 100000 },
  }
  return tiers[tier] || tiers.medium
}

export function getModelLabel(model: string): string {
  const models: Record<string, string> = {
    'gpt-5': 'GPT-5',
    'gpt-5-mini': 'GPT-5 Mini',
    'gpt-5-nano': 'GPT-5 Nano',
  }
  return models[model] || model
}
