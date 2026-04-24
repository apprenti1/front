import React, { useState, useEffect } from 'react'
import Icon from './Icon'
import { useIonicons } from '../hooks/useIonicons'
import { useAuth } from '../context/AuthContext'
import { api } from '../services/api'

interface Delivery {
  id: string
  orderId: string
  truckId: string
  status: 'PLANNED' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELED'
  plannedDeparture: string
  actualDeparture: string | null
  estimatedArrival: string
  actualArrival: string | null
  createdAt: string
  updatedAt: string
}

const WarehouseDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'all' | 'ongoing' | 'completed'>('all')
  const { user } = useAuth()
  const [deliveries, setDeliveries] = useState<Delivery[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [showCancelModal, setShowCancelModal] = useState(false)
  const [showEditModal, setShowEditModal] = useState(false)
  const [selectedDeliveryId, setSelectedDeliveryId] = useState<string | null>(null)
  const [cancelLoading, setCancelLoading] = useState(false)
  const [cancelError, setCancelError] = useState<string | null>(null)
  const [editLoading, setEditLoading] = useState(false)
  const [editError, setEditError] = useState<string | null>(null)
  const [editForm, setEditForm] = useState({
    status: 'IN_PROGRESS',
    plannedDeparture: '',
    estimatedArrival: '',
  })

  useEffect(() => {
    const loadDeliveries = async () => {
      try {
        const data = await api.getDeliveries()
        setDeliveries(data)
        setError(null)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Erreur de chargement')
      } finally {
        setLoading(false)
      }
    }

    loadDeliveries()
  }, [])

  useIonicons()

  const handleOpenEdit = (deliveryId: string) => {
    const delivery = deliveries.find(d => d.id === deliveryId)
    if (delivery) {
      setEditForm({
        status: delivery.status,
        plannedDeparture: delivery.plannedDeparture.slice(0, 16),
        estimatedArrival: delivery.estimatedArrival.slice(0, 16),
      })
      setSelectedDeliveryId(deliveryId)
      setShowEditModal(true)
      setEditError(null)
    }
  }

  const handleSaveEdit = async () => {
    if (!selectedDeliveryId) return

    setEditLoading(true)
    setEditError(null)

    try {
      await api.updateDeliveryStatus(selectedDeliveryId, editForm.status)
      setDeliveries(prev =>
        prev.map(d =>
          d.id === selectedDeliveryId
            ? {
                ...d,
                status: editForm.status as any,
                plannedDeparture: new Date(editForm.plannedDeparture).toISOString(),
                estimatedArrival: new Date(editForm.estimatedArrival).toISOString(),
              }
            : d
        )
      )
      setShowEditModal(false)
      setSelectedDeliveryId(null)
    } catch (err) {
      setEditError(err instanceof Error ? err.message : 'Erreur lors de la modification')
    } finally {
      setEditLoading(false)
    }
  }

  const handleCancelDelivery = async () => {
    if (!selectedDeliveryId) return

    setCancelLoading(true)
    setCancelError(null)

    try {
      await api.updateDeliveryStatus(selectedDeliveryId, 'CANCELED')
      setDeliveries(prev =>
        prev.map(d => d.id === selectedDeliveryId ? { ...d, status: 'CANCELED' } : d)
      )
      setShowCancelModal(false)
      setSelectedDeliveryId(null)
    } catch (err) {
      setCancelError(err instanceof Error ? err.message : 'Erreur lors de l\'annulation')
    } finally {
      setCancelLoading(false)
    }
  }

  const getFilteredDeliveries = () => {
    if (activeTab === 'ongoing') {
      return deliveries.filter(d => d.status === 'IN_PROGRESS' || d.status === 'PLANNED')
    }
    if (activeTab === 'completed') {
      return deliveries.filter(d => d.status === 'COMPLETED' || d.status === 'CANCELED')
    }
    return deliveries
  }

  const filteredDeliveries = getFilteredDeliveries()

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'PLANNED':
        return 'bg-blue-50 text-blue-700 border-blue-200'
      case 'IN_PROGRESS':
        return 'bg-flame-50 text-flame-700 border-flame-200'
      case 'COMPLETED':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200'
      case 'CANCELED':
        return 'bg-red-50 text-red-700 border-red-200'
      default:
        return 'bg-ink-50 text-ink-700 border-ink-200'
    }
  }

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'PLANNED':
        return 'Planifiée'
      case 'IN_PROGRESS':
        return 'En cours'
      case 'COMPLETED':
        return 'Terminée'
      case 'CANCELED':
        return 'Annulée'
      default:
        return status
    }
  }

  const kpis = [
    { icon: 'bus', label: 'Livraisons actives', value: '4', chip: '+2 vs hier', chipClass: 'chip-blue' },
    { icon: 'cube', label: 'Palettes en transit', value: '248', chip: '/ 300', chipClass: 'chip-slate' },
    { icon: 'trending-up', label: 'Taux remplissage', value: '87%', chip: '↑ 3%', chipClass: 'chip-green' },
    { icon: 'alert-circle', label: 'Livraisons en retard', value: '2', chip: 'À traiter', chipClass: 'chip-red' },
  ]

  return (
    <div className="flex min-h-screen bg-surface">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-ink-100 flex flex-col flex-shrink-0">
        {/* Logo */}
        <div className="p-5 border-b border-ink-100">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-ink-900 to-ink-800 flex items-center justify-center">
              <Icon name="infinite" className="text-white text-lg" />
            </div>
            <div>
              <div className="font-extrabold text-sm leading-tight">BEXT·Flow</div>
              <div className="text-[10px] text-ink-500 uppercase tracking-wider">Entrepôt Rungis</div>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-3 space-y-0.5 text-sm font-medium">
          {/* Pilotage Section */}
          <div className="text-[10px] text-ink-400 uppercase tracking-widest px-3 py-2">Pilotage</div>
          <NavLink icon="navigate" label="Livraisons en cours" badge="4" badgeClass="chip-flame" active={true} />
          <NavLink icon="repeat" label="Commandes récurrentes" />
          <NavLink icon="calendar" label="Planning" />

          {/* Ressources Section */}
          <div className="text-[10px] text-ink-400 uppercase tracking-widest px-3 py-2 mt-4">Ressources</div>
          <NavLink icon="bus" label="Camions" badge="12" />
          <NavLink icon="people" label="Chauffeurs" badge="18" />
          <NavLink icon="storefront" label="Magasins desservis" />
          <NavLink icon="cube" label="Catalogue articles" />

          {/* Analyses Section */}
          <div className="text-[10px] text-ink-400 uppercase tracking-widest px-3 py-2 mt-4">Analyses</div>
          <NavLink icon="stats-chart" label="Indicateurs" />
          <NavLink icon="settings" label="Paramètres" />
        </nav>

        {/* User Card */}
        <div className="p-3 border-t border-ink-100">
          <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-ink-50 cursor-pointer">
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-brand-500 to-brand-800 text-white flex items-center justify-center font-bold text-sm">
              {user?.name?.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2) || 'U'}
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-semibold truncate">{user?.name || 'Utilisateur'}</div>
              <div className="text-[11px] text-ink-500 truncate">{user?.role || 'WAREHOUSE_MANAGER'}</div>
            </div>
            <Icon name="ellipsis-horizontal" className="text-ink-400" />
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0 flex flex-col">
        {/* Top Bar */}
        <header className="bg-white border-b border-ink-100 px-8 py-4 flex items-center justify-between">
          <div>
            <div className="text-xs text-ink-500">Région Île-de-France</div>
            <h1 className="text-xl font-bold">Bonjour {user?.name || 'Utilisateur'} 👋</h1>
          </div>
          <div className="flex items-center gap-3">
            {/* Search */}
            <div className="relative">
              <Icon name="search" className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-400" />
              <input
                placeholder="Rechercher livraison, trackingId, magasin…"
                className="pl-10 pr-4 py-2 bg-ink-50 border-0 rounded-xl w-80 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/20"
              />
            </div>

            {/* Notifications */}
            <button className="relative w-10 h-10 rounded-xl bg-ink-50 hover:bg-ink-100 flex items-center justify-center transition">
              <Icon name="notifications" />
              <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-flame-500"></span>
            </button>

            {/* Divider */}
            <div className="w-px h-8 bg-ink-100"></div>

            {/* Store View Button */}
            <button className="px-3 py-2 text-xs font-semibold text-ink-600 hover:text-ink-900 flex items-center gap-1.5">
              <Icon name="swap-horizontal" />
              Vue magasin
            </button>
          </div>
        </header>

        {/* Content */}
        <div className="flex-1 overflow-auto">
          <div className="p-8">
            {/* KPIs */}
            <div className="grid grid-cols-4 gap-4 mb-8">
              {kpis.map((kpi) => (
                <div key={kpi.label} className="bg-white rounded-2xl p-5 shadow-soft border border-ink-100">
                  <div className="flex items-center justify-between mb-3">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                      kpi.icon === 'bus' ? 'bg-brand-500/10 text-brand-600' :
                      kpi.icon === 'cube' ? 'bg-flame-500/10 text-flame-600' :
                      kpi.icon === 'trending-up' ? 'bg-emerald-500/10 text-emerald-600' :
                      'bg-red-500/10 text-red-600'
                    }`}>
                      <Icon name={kpi.icon} />
                    </div>
                    <span className={`chip ${kpi.chipClass}`}>{kpi.chip}</span>
                  </div>
                  <div className="text-3xl font-extrabold">{kpi.value}</div>
                  <div className="text-sm text-ink-500">{kpi.label}</div>
                </div>
              ))}
            </div>

            {/* Deliveries Section */}
            <div className="grid grid-cols-[1.4fr_1fr] gap-6">
              <div>
                {/* Header */}
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h2 className="text-xl font-bold">Livraisons en cours</h2>
                    <p className="text-sm text-ink-500">Chargement · Départ · Arrivée — suivi temps immédiat</p>
                  </div>
                  <div className="flex items-center gap-2">
                    {/* Tabs */}
                    <div className="flex bg-white border border-ink-100 rounded-xl p-1 text-xs font-medium">
                      <button
                        onClick={() => setActiveTab('all')}
                        className={`px-3 py-1.5 rounded-lg transition ${
                          activeTab === 'all' ? 'bg-ink-900 text-white' : 'text-ink-600 hover:text-ink-900'
                        }`}
                      >
                        Toutes
                      </button>
                      <button
                        onClick={() => setActiveTab('ongoing')}
                        className={`px-3 py-1.5 rounded-lg transition ${
                          activeTab === 'ongoing' ? 'bg-ink-900 text-white' : 'text-ink-600 hover:text-ink-900'
                        }`}
                      >
                        En cours
                      </button>
                      <button
                        onClick={() => setActiveTab('completed')}
                        className={`px-3 py-1.5 rounded-lg transition ${
                          activeTab === 'completed' ? 'bg-ink-900 text-white' : 'text-ink-600 hover:text-ink-900'
                        }`}
                      >
                        Terminées
                      </button>
                    </div>

                    {/* New Delivery Button */}
                    <button className="bg-brand-500 hover:bg-brand-600 text-white text-xs font-semibold px-4 py-2 rounded-xl flex items-center gap-1.5 transition shadow-brand-glow">
                      <Icon name="add" />
                      Nouvelle livraison
                    </button>
                  </div>
                </div>

                {/* Delivery Cards */}
                {error && (
                  <div className="bg-red-50 border border-red-200 rounded-2xl p-4 text-sm text-red-700 mb-4">
                    {error}
                  </div>
                )}

                {loading ? (
                  <div className="bg-white rounded-2xl p-8 text-center text-ink-500">
                    Chargement des livraisons...
                  </div>
                ) : filteredDeliveries.length === 0 ? (
                  <div className="bg-white rounded-2xl p-8 text-center text-ink-500">
                    Aucune livraison dans cette catégorie
                  </div>
                ) : (
                  <div className="space-y-3">
                    {filteredDeliveries.map((delivery) => (
                      <div key={delivery.id} className="bg-white rounded-2xl p-4 border border-ink-100 hover:border-ink-200 transition">
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <div className="font-bold text-sm">Commande #{delivery.orderId}</div>
                            <div className="text-xs text-ink-500">ID: {delivery.id}</div>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className={`text-xs font-semibold px-3 py-1 rounded-lg border ${getStatusColor(delivery.status)}`}>
                              {getStatusLabel(delivery.status)}
                            </span>
                            {delivery.status !== 'COMPLETED' && delivery.status !== 'CANCELED' && (
                              <div className="flex gap-1.5">
                                <button
                                  onClick={() => handleOpenEdit(delivery.id)}
                                  className="text-xs font-semibold px-3 py-1.5 text-ink-600 hover:text-ink-900 hover:bg-ink-50 rounded-lg transition"
                                >
                                  Modifier
                                </button>
                                <button
                                  onClick={() => {
                                    setSelectedDeliveryId(delivery.id)
                                    setShowCancelModal(true)
                                  }}
                                  className="text-xs font-semibold px-3 py-1.5 text-red-600 hover:text-red-900 hover:bg-red-50 rounded-lg transition"
                                >
                                  Annuler
                                </button>
                              </div>
                            )}
                          </div>
                        </div>

                        <div className="grid grid-cols-3 gap-3 text-xs">
                          <div>
                            <div className="text-ink-500 mb-1">Départ planifié</div>
                            <div className="font-mono font-semibold text-ink-900">
                              {new Date(delivery.plannedDeparture).toLocaleString('fr-FR', {
                                day: '2-digit',
                                month: '2-digit',
                                hour: '2-digit',
                                minute: '2-digit',
                              })}
                            </div>
                          </div>
                          <div>
                            <div className="text-ink-500 mb-1">Arrivée estimée</div>
                            <div className="font-mono font-semibold text-ink-900">
                              {new Date(delivery.estimatedArrival).toLocaleString('fr-FR', {
                                day: '2-digit',
                                month: '2-digit',
                                hour: '2-digit',
                                minute: '2-digit',
                              })}
                            </div>
                          </div>
                          <div>
                            <div className="text-ink-500 mb-1">Camion</div>
                            <div className="font-mono font-semibold text-ink-900">#{delivery.truckId}</div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Right Column - Map/Stats Placeholder */}
              <div className="bg-white rounded-2xl p-8 shadow-soft border border-ink-100">
                <div className="text-center text-ink-500">
                  Carte ou statistiques détaillées
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Edit Delivery Modal */}
      {showEditModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-lg max-w-md w-full p-6">
            <h3 className="text-xl font-bold mb-4">Modifier la livraison</h3>

            {editError && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-3 text-sm text-red-700 mb-4">
                {editError}
              </div>
            )}

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-ink-700 mb-2 uppercase tracking-wider">
                  Statut
                </label>
                <select
                  value={editForm.status}
                  onChange={(e) => setEditForm(prev => ({ ...prev, status: e.target.value }))}
                  className="w-full px-4 py-2.5 border border-ink-200 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-brand-500/20"
                >
                  <option value="PLANNED">Planifiée</option>
                  <option value="IN_PROGRESS">En cours</option>
                  <option value="COMPLETED">Terminée</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-ink-700 mb-2 uppercase tracking-wider">
                  Départ planifié
                </label>
                <input
                  type="datetime-local"
                  value={editForm.plannedDeparture}
                  onChange={(e) => setEditForm(prev => ({ ...prev, plannedDeparture: e.target.value }))}
                  className="w-full px-4 py-2.5 border border-ink-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500/20 font-mono text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-ink-700 mb-2 uppercase tracking-wider">
                  Arrivée estimée
                </label>
                <input
                  type="datetime-local"
                  value={editForm.estimatedArrival}
                  onChange={(e) => setEditForm(prev => ({ ...prev, estimatedArrival: e.target.value }))}
                  className="w-full px-4 py-2.5 border border-ink-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500/20 font-mono text-sm"
                />
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setShowEditModal(false)}
                disabled={editLoading}
                className="flex-1 text-sm font-semibold px-4 py-2.5 border border-ink-200 text-ink-900 rounded-xl hover:bg-ink-50 transition disabled:opacity-50"
              >
                Annuler
              </button>
              <button
                onClick={handleSaveEdit}
                disabled={editLoading}
                className="flex-1 text-sm font-semibold px-4 py-2.5 bg-brand-600 hover:bg-brand-700 text-white rounded-xl transition disabled:opacity-50"
              >
                {editLoading ? 'Enregistrement...' : 'Enregistrer'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Cancel Delivery Modal */}
      {showCancelModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-lg max-w-md w-full p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-xl bg-red-50 text-red-600 flex items-center justify-center">
                <Icon name="alert-circle" className="text-xl" />
              </div>
              <h3 className="text-xl font-bold">Annuler la livraison</h3>
            </div>

            <p className="text-ink-600 text-sm mb-6">
              Êtes-vous sûr de vouloir annuler cette livraison ? Cette action ne peut pas être annulée.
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
                onClick={handleCancelDelivery}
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

interface NavLinkProps {
  icon: string
  label: string
  badge?: string
  badgeClass?: string
  active?: boolean
}

const NavLink: React.FC<NavLinkProps> = ({ icon, label, badge, badgeClass = 'chip-blue', active = false }) => (
  <a
    className={`nav-link flex items-center gap-3 px-3 py-2.5 rounded-lg relative transition ${
      active
        ? 'bg-white text-ink-900'
        : 'text-ink-600 hover:bg-ink-50 hover:text-ink-900'
    }`}
  >
    <span className={`nav-indicator absolute left-0 top-2 bottom-2 w-1 bg-brand-600 rounded-r ${active ? 'opacity-100' : 'opacity-0'}`}></span>
    <Icon name={icon} className="text-lg" />
    {label}
    {badge && <span className={`ml-auto chip ${badgeClass}`}>{badge}</span>}
  </a>
)

export default WarehouseDashboard
