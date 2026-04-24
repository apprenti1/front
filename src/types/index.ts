// Article
export interface Article {
  id: string
  name: string
  description?: string
  quantity?: number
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

// Delivery
export interface Delivery {
  id: string
  status: 'PLANNED' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELED'
  date: string
  warehouseId: string
  courierId: string
  truckId: string
  groupedDeliveryId: string | null
  scheduledDeparture: string
  estimatedArrival: string
  estimatedTravelMin: number
  peakMode: string
  additionalCost: string | null
  createdAt: string
  updatedAt: string
  warehouse?: any
  truck?: any
  courier?: any
  stops?: any[]
  groupedDelivery?: any
}

// Truck
export interface Truck {
  id: string
  plateNumber: string
  size: 'SMALL' | 'MEDIUM' | 'LARGE'
  status: 'AVAILABLE' | 'IN_USE' | 'MAINTENANCE'
  maxWeightKg: string
  maxVolumeCbm: string
  allowedZones: string[]
  warehouseId: string
}

// User
export interface User {
  id: string
  email: string
  name: string | null
  role: 'store' | 'warehouse'
  createdAt: string
}

// Order
export interface Order {
  id: string
  trackingId: string
  status: 'PENDING' | 'ASSIGNED' | 'IN_DELIVERY' | 'DELIVERED' | 'CANCELED'
  priority: 'BEST_PRICE' | 'BEST_DELAY'
  stackable: boolean
  storeId: string
  requestedDate: string
  requestedSlotStartTime: string | null
  requestedSlotEndTime: string | null
  createdAt: string
  updatedAt: string
}
