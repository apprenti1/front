import React, { createContext, useState, useEffect } from 'react'
import type { ReactNode } from 'react'
import { api, getAccessToken } from '../services/api'

interface AuthUser {
  id: string
  email: string
  name: string | null
  role: 'ADMIN' | 'WAREHOUSE_MANAGER' | 'COURIER' | 'CLIENT'
  storeId?: string
  createdAt: string
}

interface AuthContextType {
  user: AuthUser | null
  loading: boolean
  error: string | null
  refetchUser: () => Promise<void>
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<AuthUser | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const loadUser = async () => {
    try {
      if (getAccessToken()) {
        const userData = await api.me()
        let hydratedUser = userData as AuthUser

        if (!hydratedUser.storeId) {
          try {
            const storeLookup = await api.getStoreIdByUserId(hydratedUser.id)
            hydratedUser = { ...hydratedUser, storeId: storeLookup.storeId }
          } catch (storeErr) {
            // Keep user authenticated even if store mapping is missing.
            // Store pages already handle missing storeId gracefully.
            console.warn('Unable to resolve storeId for current user:', storeErr)
          }
        }

        setUser(hydratedUser)
        setError(null)
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erreur de chargement')
      setUser(null)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadUser()
  }, [])

  return (
    <AuthContext.Provider value={{ user, loading, error, refetchUser: loadUser }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = React.useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth doit être utilisé dans AuthProvider')
  }
  return context
}
