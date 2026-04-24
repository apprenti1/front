import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Icon from './Icon'
import { useIonicons } from '../hooks/useIonicons'
import { useAuth } from '../context/AuthContext'
import { api, clearTokens } from '../services/api'
import type { Delivery } from '../types'
import TrucksView from './warehouse/TrucksView'
import StoresView from './warehouse/StoresView'
import ArticlesView from './warehouse/ArticlesView'
import RecurringOrdersView from './warehouse/RecurringOrdersView'

type ActiveView = 'deliveries' | 'trucks' | 'stores' | 'articles' | 'orders'

const WarehouseDashboard: React.FC = () => {
  const [activeView, setActiveView] = useState<ActiveView>('deliveries')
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
    scheduledDeparture: '',
    estimatedArrival: '',
  })
  const [showUserMenu, setShowUserMenu] = useState(false)
  const [showProfileModal, setShowProfileModal] = useState(false)
  const [profileForm, setProfileForm] = useState({ name: '', email: '' })
  const [profileSaving, setProfileSaving] = useState(false)
  const [profileError, setProfileError] = useState<string | null>(null)
  const navigate = useNavigate()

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
        scheduledDeparture: delivery.scheduledDeparture ? delivery.scheduledDeparture.slice(0, 16) : '',
        estimatedArrival: delivery.estimatedArrival ? delivery.estimatedArrival.slice(0, 16) : '',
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
      await api.updateDelivery(selectedDeliveryId, {
        status: editForm.status,
        scheduledDeparture: new Date(editForm.scheduledDeparture).toISOString(),
        estimatedArrival: new Date(editForm.estimatedArrival).toISOString(),
      })
      setDeliveries(prev =>
        prev.map(d =>
          d.id === selectedDeliveryId
            ? {
                ...d,
                status: editForm.status as any,
                scheduledDeparture: new Date(editForm.scheduledDeparture).toISOString(),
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

  const handleRehabilitate = async (deliveryId: string) => {
    try {
      await api.updateDeliveryStatus(deliveryId, 'PLANNED')
      setDeliveries(prev =>
        prev.map(d => d.id === deliveryId ? { ...d, status: 'PLANNED' } : d)
      )
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erreur lors de la réhabilitation')
    }
  }

  const handleLogout = async () => {
    try {
      await api.logout()
    } catch {}
    clearTokens()
    navigate('/login')
  }

  const handleSaveProfile = async () => {
    if (!user) return
    try {
      setProfileSaving(true)
      setProfileError(null)
      await api.updateUser(user.id, {
        name: profileForm.name,
        email: profileForm.email,
      })
      setShowProfileModal(false)
      setShowUserMenu(false)
    } catch (err) {
      setProfileError(err instanceof Error ? err.message : 'Erreur lors de la mise à jour')
    } finally {
      setProfileSaving(false)
    }
  }

  const isPast = (date: string) => new Date(date) < new Date()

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
          <NavLink icon="navigate" label="Livraisons en cours" badge="4" badgeClass="chip-flame" active={activeView === 'deliveries'} onClick={() => setActiveView('deliveries')} />
          <NavLink icon="repeat" label="Commandes récurrentes" active={activeView === 'orders'} onClick={() => setActiveView('orders')} />

          {/* Ressources Section */}
          <div className="text-[10px] text-ink-400 uppercase tracking-widest px-3 py-2 mt-4">Ressources</div>
          <NavLink icon="bus" label="Camions" badge="12" active={activeView === 'trucks'} onClick={() => setActiveView('trucks')} />
          <NavLink icon="storefront" label="Magasins desservis" active={activeView === 'stores'} onClick={() => setActiveView('stores')} />
          <NavLink icon="cube" label="Catalogue articles" active={activeView === 'articles'} onClick={() => setActiveView('articles')} />

          {/* Analyses Section */}
          <div className="text-[10px] text-ink-400 uppercase tracking-widest px-3 py-2 mt-4">Analyses</div>
          <NavLink icon="stats-chart" label="Indicateurs" />
          <NavLink icon="settings" label="Paramètres" />
        </nav>

        {/* User Card */}
        <div className="p-3 border-t border-ink-100 relative">
          <div
            className="flex items-center gap-3 p-2 rounded-lg hover:bg-ink-50 cursor-pointer transition"
            onClick={() => setShowUserMenu(!showUserMenu)}
          >
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-brand-500 to-brand-800 text-white flex items-center justify-center font-bold text-sm">
              {user?.name?.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2) || 'U'}
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-semibold truncate">{user?.name || 'Utilisateur'}</div>
              <div className="text-[11px] text-ink-500 truncate">{user?.role || 'WAREHOUSE_MANAGER'}</div>
            </div>
            <Icon name="ellipsis-horizontal" className="text-ink-400" />
          </div>

          {/* Dropdown menu */}
          {showUserMenu && (
            <div className="absolute bottom-14 left-3 right-3 bg-white rounded-xl border border-ink-100 shadow-raised z-10">
              <button
                onClick={() => {
                  setProfileForm({ name: user?.name || '', email: user?.email || '' })
                  setShowProfileModal(true)
                  setShowUserMenu(false)
                }}
                className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-ink-700 hover:bg-ink-50 rounded-t-xl transition"
              >
                <Icon name="person" /> Mon profil
              </button>
              <div className="border-t border-ink-100" />
              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 rounded-b-xl transition"
              >
                <Icon name="log-out" /> Se déconnecter
              </button>
            </div>
          )}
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
          {activeView === 'deliveries' && <div className="p-8">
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
                            <div className="font-bold text-sm">Livraison #{delivery.id.slice(0, 8)}</div>
                            <div className="text-xs text-ink-500">Date: {new Date(delivery.date).toLocaleDateString('fr-FR')}</div>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className={`text-xs font-semibold px-3 py-1 rounded-lg border ${getStatusColor(delivery.status)}`}>
                              {getStatusLabel(delivery.status)}
                            </span>
                            <div className="flex gap-1.5">
                              {delivery.status !== 'COMPLETED' && delivery.status !== 'CANCELED' && (
                                <>
                                  <button
                                    disabled={isPast(delivery.scheduledDeparture)}
                                    onClick={() => handleOpenEdit(delivery.id)}
                                    className={`text-xs font-semibold px-3 py-1.5 rounded-lg transition ${isPast(delivery.scheduledDeparture) ? 'text-ink-400 cursor-not-allowed opacity-50' : 'text-ink-600 hover:text-ink-900 hover:bg-ink-50'}`}
                                  >
                                    Modifier
                                  </button>
                                  <button
                                    disabled={isPast(delivery.scheduledDeparture)}
                                    onClick={() => {
                                      setSelectedDeliveryId(delivery.id)
                                      setShowCancelModal(true)
                                    }}
                                    className={`text-xs font-semibold px-3 py-1.5 rounded-lg transition ${isPast(delivery.scheduledDeparture) ? 'text-red-400 cursor-not-allowed opacity-50' : 'text-red-600 hover:text-red-900 hover:bg-red-50'}`}
                                  >
                                    Annuler
                                  </button>
                                </>
                              )}
                              {delivery.status === 'CANCELED' && (
                                <button
                                  disabled={isPast(delivery.scheduledDeparture)}
                                  onClick={() => handleRehabilitate(delivery.id)}
                                  className={`text-xs font-semibold px-3 py-1.5 rounded-lg transition ${isPast(delivery.scheduledDeparture) ? 'text-emerald-400 cursor-not-allowed opacity-50' : 'text-emerald-600 hover:text-emerald-900 hover:bg-emerald-50'}`}
                                >
                                  Réhabiliter
                                </button>
                              )}
                            </div>
                          </div>
                        </div>

                        <div className="grid grid-cols-3 gap-3 text-xs">
                          <div>
                            <div className="text-ink-500 mb-1">Départ planifié</div>
                            <div className="font-mono font-semibold text-ink-900">
                              {new Date(delivery.scheduledDeparture).toLocaleString('fr-FR', {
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
                            <div className="font-mono font-semibold text-ink-900">#{delivery.truck?.plateNumber || delivery.truckId}</div>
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
          }
          {activeView === 'orders' && <RecurringOrdersView />}
          {activeView === 'trucks' && <TrucksView />}
          {activeView === 'stores' && <StoresView />}
          {activeView === 'articles' && <ArticlesView />}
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
                  value={editForm.scheduledDeparture}
                  onChange={(e) => setEditForm(prev => ({ ...prev, scheduledDeparture: e.target.value }))}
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

      {/* Profile Modal */}
      {showProfileModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-lg max-w-md w-full p-6">
            <h3 className="text-xl font-bold mb-4">Mon profil</h3>

            {profileError && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-3 text-sm text-red-700 mb-4">
                {profileError}
              </div>
            )}

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-ink-700 mb-2">Nom</label>
                <input
                  type="text"
                  value={profileForm.name}
                  onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                  className="w-full px-4 py-2.5 border border-ink-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500/20"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-ink-700 mb-2">Email</label>
                <input
                  type="email"
                  value={profileForm.email}
                  onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })}
                  className="w-full px-4 py-2.5 border border-ink-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500/20"
                />
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setShowProfileModal(false)}
                disabled={profileSaving}
                className="flex-1 text-sm font-semibold px-4 py-2.5 border border-ink-200 text-ink-900 rounded-xl hover:bg-ink-50 transition disabled:opacity-50"
              >
                Annuler
              </button>
              <button
                onClick={handleSaveProfile}
                disabled={profileSaving}
                className="flex-1 text-sm font-semibold px-4 py-2.5 bg-brand-600 hover:bg-brand-700 text-white rounded-xl transition disabled:opacity-50"
              >
                {profileSaving ? 'Enregistrement...' : 'Enregistrer'}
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
  onClick?: () => void
}

const NavLink: React.FC<NavLinkProps> = ({ icon, label, badge, badgeClass = 'chip-blue', active = false, onClick }) => (
  <button
    onClick={onClick}
    className={`nav-link w-full flex items-center gap-3 px-3 py-2.5 rounded-lg relative transition cursor-pointer ${
      active
        ? 'bg-white text-ink-900'
        : 'text-ink-600 hover:bg-ink-50 hover:text-ink-900'
    }`}
  >
    <span className={`nav-indicator absolute left-0 top-2 bottom-2 w-1 bg-brand-600 rounded-r ${active ? 'opacity-100' : 'opacity-0'}`}></span>
    <Icon name={icon} className="text-lg" />
    {label}
    {badge && <span className={`ml-auto chip ${badgeClass}`}>{badge}</span>}
  </button>
)

export default WarehouseDashboard
