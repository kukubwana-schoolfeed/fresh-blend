export function generateOrderId(): string {
  return 'FB-' + Math.random().toString(36).substr(2, 6).toUpperCase()
}

export function formatPrice(price: number): string {
  return `K${price}`
}

export function calcPoints(amount: number, tier: string): number {
  if (tier === 'Blender') return Math.floor((amount / 10) * 1.5)
  if (tier === 'Superfresh') return Math.floor((amount / 10) * 2)
  return Math.floor(amount / 10)
}
