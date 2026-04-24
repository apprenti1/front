import React from 'react'
import { useNavigate } from 'react-router-dom'
import Icon from './Icon'
import { useIonicons } from '../hooks/useIonicons'
import { useAuth } from '../context/AuthContext'
import NewOrderForm from './NewOrderForm'

const NewOrderPage: React.FC = () => {
  const navigate = useNavigate()
  const { user } = useAuth()
  useIonicons()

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
          <NavLink icon="repeat" label="Commandes auto" badge="5" badgeClass="chip-blue" onClick={() => navigate('/dashboard/store')} />
          <NavLink icon="add-circle" label="Nouvelle cmd auto" active={true} />
          <NavLink icon="navigate" label="Mes livraisons" />

          {/* Magasin Section */}
          <div className="text-[10px] text-ink-400 uppercase tracking-widest px-3 py-2 mt-4">Magasin</div>
          <NavLink icon="time" label="Créneaux livraison" />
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
            <NewOrderForm onBack={() => navigate('/dashboard/store')} />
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

export default NewOrderPage
