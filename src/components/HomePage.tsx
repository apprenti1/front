import React from 'react'
import Icon from './Icon'

interface HomePageProps {
  onNavigate?: (page: 'login' | 'warehouse' | 'store') => void
}

const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const handleNavigate = (page: 'login' | 'warehouse' | 'store') => {
    onNavigate?.(page)
  }

  return (
    <section>
      {/* Hero Section - Dark background */}
      <div className="relative overflow-hidden bg-ink-950 text-white">
        {/* Background grid and glow */}
        <div className="absolute inset-0 bg-grid opacity-40"></div>
        <div className="absolute inset-0 bg-glow"></div>

      {/* Navigation */}
      <nav className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 py-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-400 to-brand-700 flex items-center justify-center shadow-brand-glow">
            <Icon name="infinite" className="text-white text-xl" />
          </div>
          <div>
            <div className="font-extrabold text-xl leading-none tracking-tight">
              BEXT<span className="text-brand-400">·</span>Flow
            </div>
            <div className="text-[10px] text-ink-300 uppercase tracking-[0.25em] mt-0.5">
              Supply Chain Execution
            </div>
          </div>
        </div>

        {/* Nav links - hidden on mobile */}
        <div className="hidden md:flex items-center gap-8 text-sm text-ink-200">
          <a href="#" className="hover:text-white transition">Produit</a>
          <a href="#" className="hover:text-white transition">Solutions</a>
          <a href="#" className="hover:text-white transition">Tarifs</a>
          <a href="#" className="hover:text-white transition">Contact</a>
        </div>

        {/* Auth buttons */}
        <div className="flex items-center gap-3">
          <button onClick={() => handleNavigate('login')} className="text-sm font-medium text-ink-100 hover:text-white transition">
            Se connecter
          </button>
          <button onClick={() => handleNavigate('login')} className="bg-white text-ink-900 text-sm font-semibold px-4 py-2 rounded-xl hover:bg-ink-100 transition flex items-center gap-1.5">
            Démarrer
            <Icon name="arrow-forward" />
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 pt-14 pb-28 grid lg:grid-cols-[1.15fr_1fr] gap-16 items-center">
        {/* Left: Content */}
        <div>
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 backdrop-blur rounded-full px-3 py-1.5 text-xs text-ink-100 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-400 pulse-dot"></span>
            Plateforme unifiée · entrepôt + magasin
          </div>

          {/* Heading */}
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold leading-[1.02] tracking-tight mb-6">
            L'ADN de vos <br />
            <span className="relative inline-block">
              <span className="relative z-10">livraisons.</span>
              <span className="absolute left-0 right-0 bottom-2 h-3 bg-brand-500/40 -z-0 rounded"></span>
            </span>
          </h1>

          {/* Description */}
          <p className="text-lg text-ink-200 max-w-xl mb-8 leading-relaxed">
            Pilotez vos flux de palettes entre entrepôts et magasins — des commandes récurrentes à la preuve de livraison, en passant par l'affectation camion / chauffeur / créneau.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center gap-3 mb-12">
            <button onClick={() => handleNavigate('login')} className="bg-brand-500 hover:bg-brand-600 text-white font-semibold px-6 py-3.5 rounded-xl flex items-center gap-2 shadow-brand-glow transition">
              Ouvrir la plateforme
              <Icon name="arrow-forward" />
            </button>
            <button className="bg-white/5 hover:bg-white/10 border border-white/10 text-white font-semibold px-6 py-3.5 rounded-xl flex items-center gap-2 transition">
              <Icon name="play-circle" />
              Voir la démo (2 min)
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-6 max-w-lg">
            <div>
              <div className="text-3xl font-extrabold">
                X<span className="text-brand-400">ans</span>
              </div>
              <div className="text-xs text-ink-300 uppercase tracking-wider mt-1">d'expertise SCE</div>
            </div>
            <div>
              <div className="text-3xl font-extrabold">X</div>
              <div className="text-xs text-ink-300 uppercase tracking-wider mt-1">projets menés</div>
            </div>
            <div>
              <div className="text-3xl font-extrabold">
                X<span className="text-brand-400">+</span>
              </div>
              <div className="text-xs text-ink-300 uppercase tracking-wider mt-1">secteurs couverts</div>
            </div>
          </div>
        </div>

        {/* Right: Dashboard Preview Card */}
        <div className="relative">
          <div className="absolute -inset-6 bg-gradient-to-br from-brand-500/20 via-transparent to-flame-500/10 blur-2xl rounded-3xl"></div>

          <div className="relative bg-white rounded-2xl shadow-raised overflow-hidden border border-white/10">
            {/* Fake browser bar */}
            <div className="flex items-center gap-1.5 px-4 py-3 bg-ink-50 border-b border-ink-100">
              <span className="w-2.5 h-2.5 rounded-full bg-red-400"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-yellow-400"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-green-400"></span>
              <div className="ml-4 text-xs text-ink-500 font-mono">bextflow.app/dashboard</div>
            </div>

            {/* Dashboard content */}
            <div className="p-5 bg-surface">
              {/* Header */}
              <div className="flex items-center justify-between mb-4">
                <div>
                  <div className="text-xs text-ink-500 uppercase tracking-wider">Entrepôt Rungis</div>
                  <div className="text-lg font-bold text-ink-900">Livraisons en cours</div>
                </div>
                <div className="chip chip-blue">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-500"></span> 4 actives
                </div>
              </div>

              {/* Delivery cards */}
              <div className="space-y-2">
                <DeliveryCard
                  icon="bus"
                  id="CAMION-2048"
                  status="En route"
                  statusClass="chip-amber"
                  route="3 arrêts · Carrefour Ivry → Fnac Paris 13"
                  eta="ETA"
                  time="14:32"
                  iconBg="bg-flame-500/10"
                  iconColor="text-flame-600"
                />
                <DeliveryCard
                  icon="cube"
                  id="CAMION-1821"
                  status="Chargement"
                  statusClass="chip-blue"
                  route="Quai 3 · 12 palettes · zone INDUSTRIAL"
                  eta="Départ"
                  time="13:00"
                  iconBg="bg-brand-50"
                  iconColor="text-brand-600"
                />
                <DeliveryCard
                  icon="checkmark-circle"
                  id="CAMION-0934"
                  status="Livrée"
                  statusClass="chip-green"
                  route="Darty Montreuil · preuve photo validée"
                  eta="Arrivée"
                  time="11:48"
                  iconBg="bg-emerald-50"
                  iconColor="text-emerald-600"
                />
              </div>

              {/* KPIs */}
              <div className="grid grid-cols-3 gap-2 mt-4">
                <KPICard label="Palettes" value="248" />
                <KPICard label="Taux remplissage" value="87" suffix="%" />
                <KPICard label="Retards" value="2" isAlert={true} />
              </div>
            </div>
          </div>

          {/* Floating badges */}
          <FloatingBadge
            position="left-top"
            icon="leaf"
            label="CO₂ évité"
            value="-18%"
            bgColor="bg-emerald-500"
          />
          <FloatingBadge
            position="right-bottom"
            icon="flash"
            label="Temps immédiat"
            value="GPS live"
            bgColor="bg-flame-500"
          />
        </div>
      </div>
      </div>

      {/* Features Section */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-24">
        <div className="grid lg:grid-cols-3 gap-6">
          <FeatureCard
            icon="repeat"
            title="Commandes récurrentes"
            description="Programmez vos réassorts automatiques : fréquence, articles, créneau livraison. Stackable ou exclusif, à vous de choisir."
            dark={false}
          />
          <FeatureCard
            icon="navigate"
            title={
              <>
                Suivi temps immédiat <br />
                <span className="text-xs font-semibold text-flame-500 align-middle">(bientôt disponible)</span>
              </>
            }
            description="Chargement · départ · arrivée. Statut, ETA, preuve photo + GPS capturée à chaque arrêt de livraison."
            dark={true}
          />
          <FeatureCard
            icon="options"
            title="Optimisation multi-critère"
            description="BEST_PRICE ou BEST_DELAY, zones URBAN / INDUSTRIAL / RURAL, tailles camion — l'algorithme répartit pour vous."
            dark={false}
          />
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-ink-950 text-ink-300 text-sm border-t border-ink-900">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-14 grid md:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-400 to-brand-700 flex items-center justify-center">
                <Icon name="infinite" className="text-white" />
              </div>
              <div className="font-bold text-white">BEXT·Flow</div>
            </div>
            <p className="text-xs text-ink-400 leading-relaxed">
              La convergence des WMS, WCS et TMS vers une plateforme unifiée de Supply Chain Execution.
            </p>
          </div>

          {/* Product */}
          <div>
            <div className="text-white font-semibold mb-3 text-xs uppercase tracking-wider">Produit</div>
            <ul className="space-y-2 text-xs">
              <li><a href="#" className="hover:text-white transition">Entrepôt</a></li>
              <li><a href="#" className="hover:text-white transition">Magasin</a></li>
              <li><a href="#" className="hover:text-white transition">Mobile chauffeur</a></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <div className="text-white font-semibold mb-3 text-xs uppercase tracking-wider">Ressources</div>
            <ul className="space-y-2 text-xs">
              <li><a href="#" className="hover:text-white transition">Documentation API</a></li>
              <li><a href="#" className="hover:text-white transition">Études de cas</a></li>
              <li><a href="#" className="hover:text-white transition">Support</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <div className="text-white font-semibold mb-3 text-xs uppercase tracking-wider">Contact</div>
            <div className="text-xs leading-relaxed">
              197 rue de Fontenay<br/>
              F-94300 Vincennes<br/>
              +33 1 49 57 92 00
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-ink-900 py-5 text-center text-xs text-ink-500">
          © 2026 BEXT·Flow — Maquette inspirée de la charte Infflux
        </div>
      </footer>
    </section>
  )
}

// Sub-components

interface DeliveryCardProps {
  icon: string
  id: string
  status: string
  statusClass: string
  route: string
  eta: string
  time: string
  iconBg: string
  iconColor: string
}

const DeliveryCard: React.FC<DeliveryCardProps> = ({
  icon,
  id,
  status,
  statusClass,
  route,
  eta,
  time,
  iconBg,
  iconColor,
}) => (
  <div className="bg-white rounded-xl p-3 flex items-center gap-3 shadow-soft">
    <div className={`w-9 h-9 rounded-lg ${iconBg} ${iconColor} flex items-center justify-center`}>
      <Icon name={icon} />
    </div>
    <div className="flex-1 min-w-0">
      <div className="flex items-center gap-2">
        <div className="font-semibold text-sm">{id}</div>
        <span className={`chip ${statusClass}`}>{status}</span>
      </div>
      <div className="text-xs text-ink-500 mt-0.5">{route}</div>
    </div>
    <div className="text-right">
      <div className="text-xs text-ink-500">{eta}</div>
      <div className="font-bold text-sm">{time}</div>
    </div>
  </div>
)

interface KPICardProps {
  label: string
  value: string
  suffix?: string
  isAlert?: boolean
}

const KPICard: React.FC<KPICardProps> = ({ label, value, suffix, isAlert }) => (
  <div className="bg-white rounded-lg p-3 shadow-soft">
    <div className="text-[10px] text-ink-500 uppercase tracking-wider">{label}</div>
    <div className={`font-bold text-xl ${isAlert ? 'text-flame-600' : ''}`}>
      {value}{suffix && <span className="text-sm">{suffix}</span>}
    </div>
  </div>
)

interface FloatingBadgeProps {
  position: 'left-top' | 'right-bottom'
  icon: string
  label: string
  value: string
  bgColor: string
}

const FloatingBadge: React.FC<FloatingBadgeProps> = ({
  position,
  icon,
  label,
  value,
  bgColor,
}) => {
  const positionClass = position === 'left-top' ? '-left-4 top-20' : '-right-4 bottom-20'

  return (
    <div className={`absolute ${positionClass} bg-white rounded-xl shadow-raised px-3 py-2 flex items-center gap-2 border border-ink-100`}>
      <div className={`w-8 h-8 rounded-lg ${bgColor} text-white flex items-center justify-center`}>
        <Icon name={icon} />
      </div>
      <div>
        <div className="text-[10px] text-ink-500">{label}</div>
        <div className="text-sm font-bold">{value}</div>
      </div>
    </div>
  )
}

interface FeatureCardProps {
  icon: string
  title: string | React.ReactNode
  description: string
  dark?: boolean
}

const FeatureCard: React.FC<FeatureCardProps> = ({
  icon,
  title,
  description,
  dark = false,
}) => (
  <div
    className={`rounded-2xl p-8 shadow-soft card-hover relative overflow-hidden ${
      dark
        ? 'bg-ink-900 text-white'
        : 'bg-white border border-ink-100'
    }`}
  >
    {dark && (
      <div className="absolute -right-8 -top-8 w-40 h-40 bg-brand-500/20 rounded-full blur-2xl"></div>
    )}
    <div className="relative">
      <div
        className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 ${
          dark
            ? 'bg-brand-500 text-white'
            : icon === 'repeat'
              ? 'bg-brand-500/10 text-brand-600'
              : 'bg-flame-500/10 text-flame-600'
        }`}
      >
        <Icon name={icon} className="text-2xl" />
      </div>
      <h3 className="text-xl font-bold mb-2">{title}</h3>
      <p
        className={`text-sm leading-relaxed ${
          dark ? 'text-ink-200' : 'text-ink-600'
        }`}
      >
        {description}
      </p>
    </div>
  </div>
)

export default HomePage
