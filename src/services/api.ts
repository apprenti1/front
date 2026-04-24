import type { ApiArticle, ApiOrder, CreateOrderRequest } from '../types'

const API_BASE_URL = 'http://localhost:3000'

let accessToken: string | null = null

export const setTokens = (access: string, refresh: string) => {
  accessToken = access
  localStorage.setItem('accessToken', access)
  localStorage.setItem('refreshToken', refresh)
}

export const clearTokens = () => {
  accessToken = null
  localStorage.removeItem('accessToken')
  localStorage.removeItem('refreshToken')
}

export const getAccessToken = () => {
  if (!accessToken) {
    accessToken = localStorage.getItem('accessToken')
  }
  return accessToken
}

const apiCall = async (
  method: string,
  endpoint: string,
  data?: unknown,
  includeAuth = true
) => {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  }

  if (includeAuth) {
    const token = getAccessToken()
    if (token) {
      headers['Authorization'] = `Bearer ${token}`
    }
  }

  const options: RequestInit = {
    method,
    headers,
  }

  if (data) {
    options.body = JSON.stringify(data)
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, options)

  if (response.status === 401) {
    clearTokens()
    window.location.href = '/login'
    throw new Error('Unauthorized')
  }

  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: response.statusText }))
    throw new Error(error.message || `API error: ${response.status}`)
  }

  return response.json()
}

export const api = {
  // Auth
  signup: (email: string, password: string, name?: string) =>
    apiCall('POST', '/auth/signup', { email, password, name }, false),

  login: (email: string, password: string) =>
    apiCall('POST', '/auth/login', { email, password }, false),

  logout: () => apiCall('POST', '/auth/logout', {}),

  me: () => apiCall('GET', '/auth/me', undefined),

  refreshAccessToken: (token: string) =>
    apiCall('POST', '/auth/refresh', { refreshToken: token }, false),

  // Articles
  getArticles: (): Promise<ApiArticle[]> => apiCall('GET', '/articles', undefined),

  getArticleById: (id: string) => apiCall('GET', `/articles/${id}`, undefined),

  createArticle: (data: {
    name: string
    description?: string
    unitsPerPallet?: number
    weightKgPerPallet: number
    volumeCbmPerPallet: number
  }) => apiCall('POST', '/articles', data),

  updateArticle: (id: string, data: Partial<{
    name: string
    description: string
    unitsPerPallet: number
    weightKgPerPallet: number
    volumeCbmPerPallet: number
  }>) => apiCall('PATCH', `/articles/${id}`, data),

  // Orders
  getOrders: () => apiCall('GET', '/orders', undefined),

  getOrdersByStore: (storeId: string): Promise<ApiOrder[]> =>
    apiCall('GET', `/orders/store/${storeId}`, undefined),

  createOrder: (data: CreateOrderRequest): Promise<ApiOrder> => apiCall('POST', '/orders', data),

  updateOrderStatus: (id: string, status: string) =>
    apiCall('PATCH', `/orders/${id}/status`, { status }),

  // Deliveries
  getDeliveries: () => apiCall('GET', '/deliveries', undefined),

  getDeliveryById: (id: string) => apiCall('GET', `/deliveries/${id}`, undefined),

  planDelivery: (orderId: string, priority: 'BEST_PRICE' | 'BEST_DELAY', acceptPeakSurcharge?: boolean) =>
    apiCall('POST', '/deliveries/plan', {
      orderId,
      priority,
      acceptPeakSurcharge,
    }),

  groupDeliveries: (deliveryIdA: string, deliveryIdB: string) =>
    apiCall('POST', '/deliveries/group', { deliveryIdA, deliveryIdB }),

  updateDeliveryStatus: (id: string, status: string) =>
    apiCall('PATCH', `/deliveries/${id}/status`, { status }),

  updateDelivery: (id: string, data: { status?: string; scheduledDeparture?: string; estimatedArrival?: string }) => {
    // If only status is provided, use the /status endpoint
    if (data.status && !data.scheduledDeparture && !data.estimatedArrival) {
      return apiCall('PATCH', `/deliveries/${id}/status`, { status: data.status })
    }
    // Otherwise, update the delivery directly
    return apiCall('PATCH', `/deliveries/${id}`, data)
  },

  deleteArticle: (id: string) => apiCall('DELETE', `/articles/${id}`, undefined),

  // Trucks
  getTrucks: () => apiCall('GET', '/trucks', undefined),

  getAvailableTrucks: () => apiCall('GET', '/trucks/available', undefined),

  getTrucksByWarehouse: (warehouseId: string) =>
    apiCall('GET', `/trucks/warehouse/${warehouseId}`, undefined),

  findCompatibleTrucks: (warehouseId: string, zone: string, weightKg: number, volumeCbm: number) =>
    apiCall('GET', `/trucks/compatible?warehouseId=${warehouseId}&zone=${zone}&weightKg=${weightKg}&volumeCbm=${volumeCbm}`, undefined),

  createTruck: (data: unknown) => apiCall('POST', '/trucks', data),

  updateTruck: (id: string, data: Partial<{
    immatriculation: string
    capacityPalettes: number
    capacityWeight: number
    capacityVolume: number
    status: string
  }>) => apiCall('PATCH', `/trucks/${id}`, data),

  deleteTruck: (id: string) => apiCall('DELETE', `/trucks/${id}`, undefined),

  // Warehouses
  getWarehouses: () => apiCall('GET', '/warehouses', undefined),

  getWarehouseById: (id: string) => apiCall('GET', `/warehouses/${id}`, undefined),

  getWarehousesByRegion: (regionId: string) =>
    apiCall('GET', `/warehouses/region/${regionId}`, undefined),

  createWarehouse: (data: unknown) => apiCall('POST', '/warehouses', data),

  updateWarehouse: (id: string, data: unknown) =>
    apiCall('PATCH', `/warehouses/${id}`, data),

  // Regions
  getRegions: () => apiCall('GET', '/regions', undefined),

  createRegion: (name: string) => apiCall('POST', '/regions', { name }),

  // Addresses
  getAddresses: () => apiCall('GET', '/addresses', undefined),

  createAddress: (data: unknown) => apiCall('POST', '/addresses', data),

  // Users
  getUsers: () => apiCall('GET', '/users', undefined),

  createUser: (data: {
    email: string
    name?: string
    role: 'store' | 'warehouse'
    password: string
  }) => apiCall('POST', '/users', data),

  updateUser: (id: string, data: Partial<{
    email: string
    name: string
    role: 'store' | 'warehouse'
  }>) => apiCall('PATCH', `/users/${id}`, data),

  deleteUser: (id: string) => apiCall('DELETE', `/users/${id}`, undefined),
}
