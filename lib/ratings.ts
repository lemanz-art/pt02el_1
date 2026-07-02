export function calculateRating(order: number): number {
  // Ratings from 10 to 9.5 in 0.1 steps based on order (1-6)
  // Order 1 = 10.0, Order 2 = 9.9, Order 3 = 9.8, Order 4 = 9.7, Order 5 = 9.6, Order 6 = 9.5
  const rating = 10.0 - (order - 1) * 0.1
  return Math.max(9.5, Number(rating.toFixed(1)))
}

export function calculateStars(order: number): number {
  if (order <= 3) return 5
  if (order <= 7) return 4.5
  return 4
}
