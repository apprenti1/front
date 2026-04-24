// Article
export interface Article {
  id: string
  name: string
  description?: string
  quantity: number
  emoji?: string
  color?: 'amber' | 'blue' | 'emerald'
}

export interface ApiArticle {
  id: string
  name: string
  description?: string | null
  unitsPerPallet?: number | null
  weightKgPerPallet: string | number
  volumeCbmPerPallet: string | number
  createdAt: string
  updatedAt: string
}

// Priority
export type Priority = 'best_price' | 'best_delay'

// API Priority
export type ApiOrderPriority = 'BEST_PRICE' | 'BEST_DELAY'

// API Order Status
export type ApiOrderStatus =
  | 'CREATED'
  | 'ASSIGNED'
  | 'OUT_FOR_DELIVERY'
  | 'DELIVERED'
  | 'VALIDATED'
  | 'FAILED'
  | 'CANCELED'

export interface OrderItemInput {
  articleId: string
  quantity: number
}

export interface CreateOrderRequest {
  storeId: string
  priority: ApiOrderPriority
  requestedDate: string
  requestedSlotStartTime: string
  requestedSlotEndTime: string
  items: OrderItemInput[]
}

export interface ApiOrderItem {
  id: string
  orderId: string
  articleId: string
  quantity: number
  snapshotUnitsPerPallet?: number
  snapshotWeightKg: string
  snapshotVolumeCbm: string
}

export interface ApiOrder {
  id: string
  trackingId: string
  status: ApiOrderStatus
  priority: ApiOrderPriority
  stackable: boolean
  storeId: string
  requestedDate: string
  requestedSlotStartTime: string
  requestedSlotEndTime: string
  createdAt: string
  updatedAt: string
  items: ApiOrderItem[]
  deliveryStop?: {
    id: string
  } | null
}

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
