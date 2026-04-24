// Article
export interface Article {
  id: string
  name: string
  description: string
  quantity: number
  emoji: string
  color: 'amber' | 'blue' | 'emerald'
}

// Priority
export type Priority = 'best_price' | 'best_delay'

// Recurring Order
export interface RecurringOrderArticle {
  count: number
  name: string
}

export interface RecurringOrder {
  id: string
  name: string
  frequency: string
  articles: RecurringOrderArticle[]
  nextDelivery: string
  color: 'brand' | 'flame' | 'emerald' | 'blue'
}
