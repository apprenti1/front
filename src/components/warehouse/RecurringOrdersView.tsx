import { useState, useEffect } from 'react'
import { api } from '../../services/api'
import type { Order } from '../../types'
import Icon from '../Icon'

export default function RecurringOrdersView() {
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [showCancelModal, setShowCancelModal] = useState(false)
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null)
  const [cancelLoading, setCancelLoading] = useState(false)
  const [cancelError, setCancelError] = useState<string | null>(null)

  useEffect(() => {
    fetchOrders()
  }, [])

  const fetchOrders = async () => {
    try {
      setLoading(true)
      const data = await api.getOrders()
      setOrders(data)
      setError(null)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erreur lors du chargement')
      setOrders([])
    } finally {
      setLoading(false)
    }
  }

  const handleCancelOrder = async () => {
    if (!selectedOrderId) return
    try {
      setCancelLoading(true)
      setCancelError(null)
      await api.updateOrderStatus(selectedOrderId, 'CANCELED')
      setOrders(prev =>
        prev.map(o => o.id === selectedOrderId ? { ...o, status: 'CANCELED' } : o)
      )
      setShowCancelModal(false)
      setSelectedOrderId(null)
    } catch (err) {
      setCancelError(err instanceof Error ? err.message : 'Erreur lors de l\'annulation')
    } finally {
      setCancelLoading(false)
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'PENDING':
        return 'chip-amber'
      case 'ASSIGNED':
        return 'chip-blue'
      case 'IN_DELIVERY':
        return 'chip-flame'
      case 'DELIVERED':
        return 'chip-green'
      case 'CANCELED':
        return 'chip-red'
      default:
        return 'chip-slate'
    }
  }

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'PENDING':
        return 'En attente'
      case 'ASSIGNED':
        return 'Assignée'
      case 'IN_DELIVERY':
        return 'En livraison'
      case 'DELIVERED':
        return 'Livrée'
      case 'CANCELED':
        return 'Annulée'
      default:
        return status
    }
  }

  const getPriorityLabel = (priority: string) => {
    return priority === 'BEST_PRICE' ? 'Meilleur prix' : 'Meilleur délai'
  }

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: '2-digit',
    })
  }

  if (loading) {
    return (
      <div className="p-8">
        <div className="text-center text-ink-500">Chargement...</div>
      </div>
    )
  }

  return (
    <div className="p-8">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-ink-900 mb-1">Commandes récurrentes</h2>
        <p className="text-sm text-ink-500">Liste de vos commandes en cours et futures</p>
      </div>

      {error && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
          {error}
        </div>
      )}

      <div className="overflow-x-auto">
        <table className="w-full bg-white rounded-2xl border border-ink-100">
          <thead>
            <tr className="border-b border-ink-100">
              <th className="px-6 py-4 text-left text-xs font-semibold text-ink-600 uppercase">ID</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-ink-600 uppercase">Statut</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-ink-600 uppercase">Priorité</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-ink-600 uppercase">Empilable</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-ink-600 uppercase">Date demandée</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-ink-600 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody>
            {orders.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-6 py-8 text-center text-ink-500">
                  Aucune commande
                </td>
              </tr>
            ) : (
              orders.map(order => (
                <tr key={order.id} className="border-b border-ink-100 hover:bg-ink-50 transition">
                  <td className="px-6 py-4 text-xs font-mono text-ink-900">{order.trackingId.slice(0, 8)}</td>
                  <td className="px-6 py-4">
                    <span className={`chip ${getStatusColor(order.status)} text-xs`}>
                      {getStatusLabel(order.status)}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-ink-700">{getPriorityLabel(order.priority)}</td>
                  <td className="px-6 py-4 text-sm text-ink-700">{order.stackable ? '✓' : '–'}</td>
                  <td className="px-6 py-4 text-sm text-ink-700">{formatDate(order.requestedDate)}</td>
                  <td className="px-6 py-4">
                    {order.status !== 'CANCELED' && order.status !== 'DELIVERED' && (
                      <button
                        onClick={() => {
                          setSelectedOrderId(order.id)
                          setShowCancelModal(true)
                        }}
                        className="text-xs font-semibold px-3 py-1.5 text-red-600 hover:text-red-900 hover:bg-red-50 rounded-lg transition"
                      >
                        Annuler
                      </button>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Cancel Modal */}
      {showCancelModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl shadow-lg max-w-md w-full p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-xl bg-red-50 text-red-600 flex items-center justify-center">
                <Icon name="alert-circle" className="text-xl" />
              </div>
              <h3 className="text-xl font-bold">Annuler la commande</h3>
            </div>

            <p className="text-ink-600 text-sm mb-6">
              Êtes-vous sûr de vouloir annuler cette commande ? Cette action ne peut pas être annulée.
            </p>

            {cancelError && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-3 text-sm text-red-700 mb-6">
                {cancelError}
              </div>
            )}

            <div className="flex gap-3">
              <button
                onClick={() => setShowCancelModal(false)}
                disabled={cancelLoading}
                className="flex-1 text-sm font-semibold px-4 py-2.5 border border-ink-200 text-ink-900 rounded-xl hover:bg-ink-50 transition disabled:opacity-50"
              >
                Non, garder
              </button>
              <button
                onClick={handleCancelOrder}
                disabled={cancelLoading}
                className="flex-1 text-sm font-semibold px-4 py-2.5 bg-red-600 hover:bg-red-700 text-white rounded-xl transition disabled:opacity-50"
              >
                {cancelLoading ? 'Annulation...' : 'Annuler'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
