import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Icon from './Icon'
import { useIonicons } from '../hooks/useIonicons'
import { useAuth } from '../context/AuthContext'
import RecurringOrderCard from './RecurringOrderCard'

const StoreDashboard: React.FC = () => {
  const navigate = useNavigate()
  const { user } = useAuth()
  const [toggles, setToggles] = useState<Record<string, boolean>>({
    'AUTO-001': true,
    'AUTO-002': true,
    'AUTO-003': false,
    'AUTO-004': true,
  })
  useIonicons()

  const kpis = [
    { icon: 'repeat', label: 'Commandes auto', value: '5', chip: '2 actives', chipClass: 'chip-blue' },
    { icon: 'calendar', label: "Livraisons aujourd'hui", value: '2', chip: '→ 14:32', chipClass: 'chip-amber' },
    { icon: 'cube', label: 'Palettes reçues', value: '142', chip: 'ce mois', chipClass: 'chip-slate' },
    { icon: 'checkmark-circle', label: 'Livraisons à l\'heure', value: '97%', chip: '↑ 2%', chipClass: 'chip-green' },
  ]

  const recurringOrders = [
    {
      id: 'AUTO-001',
      name: 'Linge de lit hebdomadaire',
      frequency: 'Chaque lundi 07:00',
      articles: [
        { count: 24, name: 'Draps' },
        { count: 12, name: 'Couettes' },
      ],
      status: 'active',
      nextDelivery: 'Lundi 24 avr',
      color: 'brand',
    },
    {
      id: 'AUTO-002',
      name: 'Produits d\'entretien',
      frequency: 'Chaque vendredi 06:00',
      articles: [
        { count: 48, name: 'Détergents' },
        { count: 24, name: 'Sacs poubelle' },
      ],
      status: 'active',
      nextDelivery: 'Vendredi 25 avr',
      color: 'flame',
    },
    {
      id: 'AUTO-003',
      name: 'Emballages carton',
      frequency: 'Chaque jeudi 09:00',
      articles: [
        { count: 300, name: 'Boîtes L' },
        { count: 200, name: 'Boîtes M' },
      ],
      status: 'paused',
      nextDelivery: 'Jeudi 24 avr',
      color: 'emerald',
    },
    {
      id: 'AUTO-004',
      name: 'Équipements de magasin',
      frequency: 'Chaque mercredi 08:00',
      articles: [
        { count: 10, name: 'Bacs plastiques' },
        { count: 5, name: 'Étiquettes' },
      ],
      status: 'active',
      nextDelivery: 'Mercredi 23 avr',
      color: 'blue',
    },
  ]

  const handleToggle = (id: string) => {
    setToggles(prev => ({ ...prev, [id]: !prev[id] }))
  }

  return (
    <div className="flex min-h-screen bg-surface">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-ink-100 flex flex-col flex-shrink-0">
        {/* Logo */}
        <div className="p-5 border-b border-ink-100">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-flame-500 to-orange-600 flex items-center justify-center">
              <Icon name="storefront" className="text-white text-lg" />
            </div>
            <div>
              <div className="font-extrabold text-sm leading-tight">BEXT·Flow</div>
              <div className="text-[10px] text-ink-500 uppercase tracking-wider">Carrefour Ivry</div>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-3 space-y-0.5 text-sm font-medium">
          {/* Commandes Section */}
          <div className="text-[10px] text-ink-400 uppercase tracking-widest px-3 py-2">Commandes</div>
          <NavLink icon="repeat" label="Commandes auto" badge="5" badgeClass="chip-blue" active={true} />
          <NavLink icon="add-circle" label="Nouvelle cmd auto" onClick={() => navigate('/dashboard/store/new-order')} />
          <NavLink icon="navigate" label="Mes livraisons" />

          {/* Magasin Section */}
          <div className="text-[10px] text-ink-400 uppercase tracking-widest px-3 py-2 mt-4">Magasin</div>
          <NavLink icon="calendar" label="Créneaux livraison" />
          <NavLink icon="grid" label="Catalogue articles" />
          <NavLink icon="document" label="Factures" />
          <NavLink icon="settings" label="Paramètres" />
        </nav>

        {/* Help Section */}
        <div className="p-3 border-t border-ink-100 space-y-3">
          <div className="bg-gradient-to-br from-flame-50 to-orange-50 border border-flame-200 rounded-xl p-3">
            <div className="text-xs font-semibold text-flame-900 mb-1">Passer en BEST_DELAY</div>
            <p className="text-[11px] text-flame-800 mb-2 leading-snug">
              Optimisez livraisons récurrentes & réduisez coûts
            </p>
            <button className="w-full bg-flame-500 hover:bg-flame-600 text-white text-xs font-semibold py-1.5 rounded-lg transition">
              En savoir plus
            </button>
          </div>
        </div>

        {/* User Card */}
        <div className="p-3 border-t border-ink-100">
          <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-ink-50 cursor-pointer">
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-flame-500 to-orange-600 text-white flex items-center justify-center font-bold text-sm">
              {user?.name?.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2) || 'U'}
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-semibold truncate">{user?.name || 'Utilisateur'}</div>
              <div className="text-[11px] text-ink-500 truncate">{user?.role} · Carrefour</div>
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
            <div className="text-xs text-ink-500">Carrefour Ivry</div>
            <h1 className="text-xl font-bold">Bonjour {user?.name || 'Utilisateur'} 👋</h1>
          </div>
          <div className="flex items-center gap-3">
            {/* Search */}
            <div className="relative">
              <Icon name="search" className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-400" />
              <input
                placeholder="Rechercher commande, numéro…"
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

            {/* Warehouse View Button */}
            <button className="px-3 py-2 text-xs font-semibold text-ink-600 hover:text-ink-900 flex items-center gap-1.5">
              <Icon name="swap-horizontal" />
              Vue entrepôt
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
                      kpi.icon === 'repeat' ? 'bg-brand-500/10 text-brand-600' :
                      kpi.icon === 'calendar' ? 'bg-flame-500/10 text-flame-600' :
                      kpi.icon === 'checkmark-circle' ? 'bg-emerald-500/10 text-emerald-600' :
                      'bg-slate-500/10 text-slate-600'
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

            {/* Recurring Orders Section */}
            <div>
              {/* Header */}
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="text-xl font-bold">Commandes récurrentes</h2>
                  <p className="text-sm text-ink-500">Vérifiez et ajustez vos livraisons programmées</p>
                </div>
                <button
                  onClick={() => navigate('/dashboard/store/new-order')}
                  className="bg-brand-500 hover:bg-brand-600 text-white text-xs font-semibold px-4 py-2 rounded-xl flex items-center gap-1.5 transition shadow-brand-glow"
                >
                  <Icon name="add" />
                  Nouvelle commande
                </button>
              </div>

              {/* Recurring Orders Grid */}
              <div className="grid grid-cols-2 gap-4">
                {recurringOrders.map((order) => (
                  <RecurringOrderCard
                    key={order.id}
                    id={order.id}
                    name={order.name}
                    frequency={order.frequency}
                    articles={order.articles}
                    nextDelivery={order.nextDelivery}
                    color={order.color}
                    isActive={toggles[order.id]}
                    onToggle={() => handleToggle(order.id)}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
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
    className={`nav-link w-full flex items-center gap-3 px-3 py-2.5 rounded-lg relative transition ${
      active
        ? 'bg-white text-ink-900'
        : 'text-ink-600 hover:bg-ink-50 hover:text-ink-900'
    }`}
  >
    <span className={`nav-indicator absolute left-0 top-2 bottom-2 w-1 bg-flame-500 rounded-r ${active ? 'opacity-100' : 'opacity-0'}`}></span>
    <Icon name={icon} className="text-lg" />
    {label}
    {badge && <span className={`ml-auto chip ${badgeClass}`}>{badge}</span>}
  </button>
)

export default StoreDashboard
