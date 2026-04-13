export function formatPrice(price: number): string {
  if (price === 0) return 'Free';
  if (price < 0.01) return `$${price.toFixed(4)}`;
  if (price < 1) return `$${price.toFixed(3)}`;
  return `$${price.toFixed(2)}`;
}

export function formatContext(tokens: number): string {
  if (tokens >= 1_000_000) return `${(tokens / 1_000_000).toFixed(1)}M`;
  if (tokens >= 1_000) return `${Math.round(tokens / 1_000)}K`;
  return tokens.toString();
}

export function formatCost(cost: number): string {
  if (cost === 0) return '$0.00';
  if (cost < 0.01) return `$${cost.toFixed(4)}`;
  if (cost < 1) return `$${cost.toFixed(3)}`;
  if (cost < 1000) return `$${cost.toFixed(2)}`;
  return `$${cost.toLocaleString('en-US', { maximumFractionDigits: 0 })}`;
}

export function calculateMonthlyCost(
  inputTokensPerDay: number,
  outputTokensPerDay: number,
  inputPricePerM: number,
  outputPricePerM: number,
  workingDays: number
): number {
  return (
    (inputTokensPerDay * inputPricePerM / 1_000_000 +
     outputTokensPerDay * outputPricePerM / 1_000_000) * workingDays
  );
}
