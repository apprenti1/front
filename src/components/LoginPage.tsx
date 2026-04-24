import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Icon from './Icon'
import { useIonicons } from '../hooks/useIonicons'
import { useAuth } from '../context/AuthContext'
import { api, setTokens } from '../services/api'

interface LoginPageProps {
  onBackHome?: () => void
}

const LoginPage: React.FC<LoginPageProps> = ({ onBackHome }) => {
  const navigate = useNavigate()
  const { refetchUser } = useAuth()
  const [role, setRole] = useState<'warehouse' | 'store'>('warehouse')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [rememberMe, setRememberMe] = useState(true)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useIonicons(role)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setLoading(true)

    try {
      const response = await api.login(email, password)
      setTokens(response.tokens.accessToken, response.tokens.refreshToken)

      await refetchUser()

      const dashboard = role === 'warehouse' ? '/dashboard/warehouse' : '/dashboard/store'
      navigate(dashboard)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erreur de connexion')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="min-h-screen">
      <div className="min-h-screen grid lg:grid-cols-[1fr_1.1fr]">
        {/* Left: Branding Panel */}
        <div className="hidden lg:flex relative bg-ink-950 text-white flex-col justify-between p-12 overflow-hidden">
          <div className="absolute inset-0 bg-grid opacity-30"></div>
          <div className="absolute inset-0 bg-glow"></div>

          {/* Logo */}
          <div className="relative z-10 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-400 to-brand-700 flex items-center justify-center">
              <Icon name="infinite" className="text-white text-xl" />
            </div>
            <div className="font-extrabold text-xl">BEXT·Flow</div>
          </div>

          {/* Content */}
          <div className="relative z-10">
            <h2 className="text-5xl font-extrabold leading-[1.05] mb-6">
              Pilotez vos palettes,<br />
              des quais aux rayons.
            </h2>
            <p className="text-ink-200 text-lg max-w-md mb-10">
              Une plateforme unifiée pour gestionnaires d'entrepôt, magasiniers et chauffeurs.
            </p>

            {/* Live delivery illustration */}
            <div className="relative bg-white/5 backdrop-blur border border-white/10 rounded-2xl p-5">
              <div className="flex items-center justify-between text-xs text-ink-200 mb-4">
                <span className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400 pulse-dot"></span>
                  Live
                </span>
                <span className="font-mono">CAMION-2048</span>
              </div>
              <svg viewBox="0 0 400 60" className="w-full">
                <line x1="30" y1="30" x2="370" y2="30" stroke="rgba(255,255,255,0.15)" strokeWidth="2" />
                <line x1="30" y1="30" x2="240" y2="30" stroke="#3d8cff" strokeWidth="2" />
                <line x1="240" y1="30" x2="370" y2="30" stroke="rgba(255,255,255,0.3)" strokeWidth="2" className="animated-dash" />
                <circle cx="30" cy="30" r="8" fill="#0f6bff" />
                <circle cx="240" cy="30" r="10" fill="#ff6b2c" />
                <circle cx="370" cy="30" r="8" fill="rgba(255,255,255,0.3)" stroke="rgba(255,255,255,0.5)" strokeWidth="2" />
              </svg>
              <div className="flex justify-between text-[10px] text-ink-300 uppercase tracking-wider mt-1">
                <span>Chargé 12:14</span>
                <span className="text-flame-500">En route</span>
                <span>ETA 14:32</span>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="relative z-10 text-xs text-ink-400 flex items-center gap-6">
            <span>© 2026 BEXT·Flow</span>
            <a href="#" className="hover:text-white transition">Mentions légales</a>
            <a href="#" className="hover:text-white transition">Confidentialité</a>
          </div>
        </div>

        {/* Right: Form */}
        <div className="flex items-center justify-center p-6 lg:p-16 bg-white">
          <div className="w-full max-w-md">
            {/* Back button */}
            <button
              onClick={onBackHome}
              className="text-sm text-ink-500 hover:text-ink-900 flex items-center gap-1.5 mb-10 transition"
            >
              <Icon name="arrow-back" />
              Retour à l'accueil
            </button>

            {/* Header */}
            <h1 className="text-4xl font-extrabold tracking-tight mb-2">Connexion</h1>
            <p className="text-ink-500 mb-10">Accédez à votre espace BEXT·Flow</p>

            {/* Role Switcher */}
            <div className="grid grid-cols-2 gap-1.5 p-1.5 bg-ink-50 rounded-2xl mb-8 text-sm font-semibold">
              <button
                key={`warehouse-${role}`}
                onClick={() => setRole('warehouse')}
                className={`px-3 py-3 rounded-xl flex items-center justify-center gap-2 transition ${
                  role === 'warehouse'
                    ? 'bg-white shadow-soft text-ink-900'
                    : 'text-ink-500 hover:text-ink-900'
                }`}
              >
                <Icon
                  key={`icon-warehouse-${role}`}
                  name="business"
                  className={`text-lg ${role === 'warehouse' ? 'text-brand-600' : ''}`}
                />
                Entrepôt
              </button>
              <button
                key={`store-${role}`}
                onClick={() => setRole('store')}
                className={`px-3 py-3 rounded-xl flex items-center justify-center gap-2 transition ${
                  role === 'store'
                    ? 'bg-white shadow-soft text-ink-900'
                    : 'text-ink-500 hover:text-ink-900'
                }`}
              >
                <Icon
                  key={`icon-store-${role}`}
                  name="storefront"
                  className={`text-lg ${role === 'store' ? 'text-brand-600' : ''}`}
                />
                Magasin
              </button>
            </div>

            {/* Error Message */}
            {error && (
              <div className="bg-red-50 border border-red-200 rounded-xl p-3 mb-6 text-sm text-red-700">
                {error}
              </div>
            )}

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Email */}
              <div>
                <label className="block text-xs font-semibold text-ink-700 mb-1.5 uppercase tracking-wider">
                  Email professionnel
                </label>
                <div className="relative flex items-center">
                  <Icon name="mail" className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-400 text-xl pointer-events-none" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="nom@entreprise.fr"
                    className="input-field pl-[2.8rem]"
                    required
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-xs font-semibold text-ink-700 uppercase tracking-wider">
                    Mot de passe
                  </label>
                  <a href="#" className="text-xs text-brand-600 hover:underline">
                    Oublié ?
                  </a>
                </div>
                <div className="relative flex items-center">
                  <Icon name="lock-closed" className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-400 text-xl pointer-events-none" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Votre mot de passe"
                    className="input-field pl-[2.8rem] pr-[2.8rem]"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-ink-400 hover:text-ink-700 transition flex items-center"
                  >
                    <Icon name={showPassword ? 'eye' : 'eye-off'} className="text-xl" />
                  </button>
                </div>
              </div>

              {/* Remember me */}
              <label className="flex items-center gap-2 text-sm text-ink-600 cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4"
                  style={{ accentColor: '#0f6bff' }}
                />
                Rester connecté sur cet appareil
              </label>

              {/* Submit button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-ink-900 hover:bg-ink-950 disabled:bg-ink-600 text-white font-semibold py-3.5 rounded-xl flex items-center justify-center gap-2 transition disabled:cursor-not-allowed"
              >
                {loading ? 'Connexion en cours...' : 'Se connecter'}
                {!loading && <Icon name="arrow-forward" />}
              </button>
            </form>


            {/* Signup link */}
            <p className="text-center text-sm text-ink-500 mt-10">
              Pas encore de compte ? <a href="#" className="text-brand-600 font-semibold hover:underline">
                Contactez-nous
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default LoginPage
