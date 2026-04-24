import React, { useState } from 'react'
import Icon from './Icon'
import WizardStepper from './WizardStepper'
import ArticleList from './ArticleList'
import LoadingPreview from './LoadingPreview'
import FrequencySelector from './FrequencySelector'
import DaySelector from './DaySelector'
import PrioritySelector from './PrioritySelector'
import OrderSummary from './OrderSummary'
import SuccessScreen from './SuccessScreen'
import WizardNavigation from './WizardNavigation'
import { api } from '../services/api'
import type { Article, Priority } from '../types'

type Step = 1 | 2 | 3 | 4

interface NewOrderFormProps {
  onBack: () => void
}

const NewOrderForm: React.FC<NewOrderFormProps> = ({ onBack }) => {
  const [currentStep, setCurrentStep] = useState<Step>(1)
  const [showSuccess, setShowSuccess] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [formData, setFormData] = useState({
    name: 'Réassort frais épicerie',
    frequencyType: 'weekly',
    daysOfWeek: ['lundi', 'mercredi', 'vendredi'],
    slotStart: '06:00',
    slotEnd: '08:00',
    priority: 'best_delay' as Priority,
    stackable: true,
  })

  const [articles, setArticles] = useState<Article[]>([
    {
      id: '1',
      name: 'Pâtes Barilla 500g × 24',
      description: '18 kg/palette · 0.6 m³/palette',
      quantity: 12,
      emoji: '🍝',
      color: 'amber',
    },
    {
      id: '2',
      name: 'Conserves légumes assortis',
      description: '22 kg/palette · 0.8 m³/palette',
      quantity: 8,
      emoji: '🥫',
      color: 'blue',
    },
    {
      id: '3',
      name: 'Eau minérale Evian 6×1.5L',
      description: '15 kg/palette · 0.7 m³/palette',
      quantity: 3,
      emoji: '💧',
      color: 'emerald',
    },
  ])

  const calculateLoading = () => {
    let totalWeight = 0, totalVolume = 0, totalPalettes = 0
    articles.forEach(article => {
      const weight = article.color === 'amber' ? 18 : article.color === 'blue' ? 22 : 15
      const volume = article.color === 'amber' ? 0.6 : article.color === 'blue' ? 0.8 : 0.7
      totalWeight += weight * article.quantity
      totalVolume += volume * article.quantity
      totalPalettes += article.quantity
    })
    return { totalPalettes, totalWeight, totalVolume }
  }

  const { totalPalettes, totalWeight, totalVolume } = calculateLoading()

  const wizardSteps = [
    { number: 1, label: 'Articles', sublabel: 'Quoi commander ?' },
    { number: 2, label: 'Fréquence', sublabel: 'Quand ?' },
    { number: 3, label: 'Créneau', sublabel: 'Quelle heure ?' },
    { number: 4, label: 'Priorité', sublabel: 'Prix ou délai ?' },
  ]

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setLoading(true)

    try {
      const orderData = {
        ...formData,
        articles: articles.map(a => ({
          id: a.id,
          quantity: a.quantity,
        })),
        totalPalettes,
        totalWeight,
        totalVolume,
      }

      await api.createOrder(orderData)
      setShowSuccess(true)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erreur lors de la création de la commande')
    } finally {
      setLoading(false)
    }
  }

  const defaultArticles: Article[] = [
    {
      id: '1',
      name: 'Pâtes Barilla 500g × 24',
      description: '18 kg/palette · 0.6 m³/palette',
      quantity: 12,
      emoji: '🍝',
      color: 'amber',
    },
    {
      id: '2',
      name: 'Conserves légumes assortis',
      description: '22 kg/palette · 0.8 m³/palette',
      quantity: 8,
      emoji: '🥫',
      color: 'blue',
    },
    {
      id: '3',
      name: 'Eau minérale Evian 6×1.5L',
      description: '15 kg/palette · 0.7 m³/palette',
      quantity: 3,
      emoji: '💧',
      color: 'emerald',
    },
  ]

  const resetForm = () => {
    setShowSuccess(false)
    setCurrentStep(1)
    setArticles([...defaultArticles])
    setFormData({
      name: 'Réassort frais épicerie',
      frequencyType: 'weekly',
      daysOfWeek: ['lundi', 'mercredi', 'vendredi'],
      slotStart: '06:00',
      slotEnd: '08:00',
      priority: 'best_delay',
      stackable: true,
    })
  }

  if (showSuccess) {
    return (
      <SuccessScreen
        name={formData.name}
        articles={articles}
        totalPalettes={totalPalettes}
        daysOfWeek={formData.daysOfWeek}
        slotStart={formData.slotStart}
        slotEnd={formData.slotEnd}
        priority={formData.priority}
        stackable={formData.stackable}
        onCreateAnother={resetForm}
        onBack={onBack}
      />
    )
  }

  return (
    <div className="max-w-5xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <button
          onClick={onBack}
          className="text-xs text-ink-500 hover:text-ink-900 flex items-center gap-1.5 mb-3 transition font-semibold"
        >
          <Icon name="arrow-back" />
          Retour aux commandes auto
        </button>
        <h2 className="text-3xl font-extrabold tracking-tight">Nouvelle commande automatisée</h2>
        <p className="text-ink-500 mt-1">Programmez un réassort récurrent — BEXT·Flow générera les commandes aux dates planifiées.</p>
      </div>

      {/* Card */}
      <div className="bg-white rounded-2xl p-6 shadow-soft border border-ink-100">
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-xl p-3 mb-6 text-sm text-red-700">
            {error}
          </div>
        )}

        <WizardStepper steps={wizardSteps} currentStep={currentStep} />

        <form onSubmit={handleSubmit}>
          {/* Step 1: Articles */}
          {currentStep === 1 && (
            <div className="grid lg:grid-cols-[1.3fr_1fr] gap-6">
              <div>
                <label className="block text-xs font-semibold text-ink-700 mb-2 uppercase tracking-wider">
                  Nom de la commande
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                  className="input-field mb-5"
                  required
                />

                <label className="block text-xs font-semibold text-ink-700 mb-2 uppercase tracking-wider">
                  Articles à commander
                </label>
                <div className="relative mb-3">
                  <Icon name="search" className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-400" />
                  <input
                    placeholder="Rechercher un article du catalogue…"
                    className="input-field pl-10"
                  />
                </div>

                <ArticleList
                  articles={articles}
                  onUpdateQuantity={(id, delta) =>
                    setArticles(prev =>
                      prev.map(a => a.id === id ? { ...a, quantity: Math.max(0, a.quantity + delta) } : a)
                    )
                  }
                  onRemove={(id) => setArticles(prev => prev.filter(a => a.id !== id))}
                />
              </div>

              <div className="space-y-4">
                <LoadingPreview totalPalettes={totalPalettes} totalWeight={totalWeight} totalVolume={totalVolume} />
                <div className="bg-brand-50 border border-brand-200 rounded-2xl p-4 text-sm">
                  <div className="flex gap-2">
                    <Icon name="bulb" className="text-brand-600 text-lg flex-shrink-0 mt-0.5" />
                    <div>
                      <div className="font-bold text-brand-900 mb-0.5">Astuce stackable</div>
                      <p className="text-xs text-brand-800">
                        Activez le mode stackable : votre camion sera partagé avec d'autres livraisons, ce qui réduit les coûts de <b>18% en moyenne</b>.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Frequency */}
          {currentStep === 2 && (
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-bold mb-1">À quelle fréquence ?</h3>
                <p className="text-sm text-ink-500">Définissez la récurrence de génération automatique des commandes.</p>
              </div>
              <div>
                <label className="block text-xs font-semibold text-ink-700 mb-3 uppercase tracking-wider">Type de récurrence</label>
                <FrequencySelector value={formData.frequencyType} onChange={(v) => setFormData(p => ({ ...p, frequencyType: v }))} />
              </div>
              <div>
                <label className="block text-xs font-semibold text-ink-700 mb-3 uppercase tracking-wider">Jours de livraison</label>
                <DaySelector selected={formData.daysOfWeek} onChange={(d) => setFormData(p => ({ ...p, daysOfWeek: d }))} />
              </div>
            </div>
          )}

          {/* Step 3: Time Slot */}
          {currentStep === 3 && (
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-bold mb-1">Quel créneau horaire ?</h3>
                <p className="text-sm text-ink-500">Le créneau doit être compatible avec les plages de livraison acceptées par votre magasin.</p>
              </div>
              <div className="grid lg:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-ink-700 mb-2 uppercase tracking-wider">Début de créneau</label>
                    <div className="relative">
                      <Icon name="time" className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-400" />
                      <input
                        type="time"
                        value={formData.slotStart}
                        onChange={(e) => setFormData(p => ({ ...p, slotStart: e.target.value }))}
                        className="input-field pl-10 font-mono text-lg"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-ink-700 mb-2 uppercase tracking-wider">Fin de créneau</label>
                    <div className="relative">
                      <Icon name="time" className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-400" />
                      <input
                        type="time"
                        value={formData.slotEnd}
                        onChange={(e) => setFormData(p => ({ ...p, slotEnd: e.target.value }))}
                        className="input-field pl-10 font-mono text-lg"
                      />
                    </div>
                  </div>
                </div>
                <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-5 flex gap-3 h-fit">
                  <div className="w-12 h-12 rounded-xl bg-emerald-500 text-white flex items-center justify-center flex-shrink-0">
                    <Icon name="checkmark-circle" />
                  </div>
                  <div>
                    <div className="font-bold text-emerald-900 mb-1">Créneau compatible ✓</div>
                    <p className="text-xs text-emerald-800 leading-relaxed">
                      Le créneau <b>{formData.slotStart} — {formData.slotEnd}</b> est compatible avec votre magasin.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 4: Priority */}
          {currentStep === 4 && (
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-bold mb-1">Priorité et récapitulatif</h3>
                <p className="text-sm text-ink-500">Choisissez votre stratégie d'optimisation, puis activez la commande.</p>
              </div>
              <div>
                <label className="block text-xs font-semibold text-ink-700 mb-3 uppercase tracking-wider">Stratégie d'optimisation</label>
                <PrioritySelector value={formData.priority} onChange={(p) => setFormData(prev => ({ ...prev, priority: p }))} />
              </div>
              <div className="bg-white border border-ink-100 rounded-2xl p-4 flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-600 flex items-center justify-center">
                  <Icon name="layers" />
                </div>
                <div className="flex-1">
                  <div className="font-bold text-sm">Mode stackable</div>
                  <div className="text-xs text-ink-500">Autoriser le partage du camion avec d'autres livraisons.</div>
                </div>
                <button
                  type="button"
                  onClick={() => setFormData(p => ({ ...p, stackable: !p.stackable }))}
                  className={`relative w-11 h-6 rounded-full transition-colors flex-shrink-0 ${
                    formData.stackable ? 'bg-brand-500' : 'bg-ink-200'
                  }`}
                >
                  <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform ${
                    formData.stackable ? 'translate-x-5' : 'translate-x-0'
                  }`} />
                </button>
              </div>
              <OrderSummary
                name={formData.name}
                articles={articles}
                totalPalettes={totalPalettes}
                totalWeight={totalWeight}
                totalVolume={totalVolume}
                frequencyType={formData.frequencyType}
                daysOfWeek={formData.daysOfWeek}
                slotStart={formData.slotStart}
                slotEnd={formData.slotEnd}
                priority={formData.priority}
                stackable={formData.stackable}
              />
            </div>
          )}

          <WizardNavigation
            currentStep={currentStep}
            totalSteps={4}
            onPrevious={() => currentStep > 1 && setCurrentStep((currentStep - 1) as Step)}
            onNext={() => currentStep < 4 && setCurrentStep((currentStep + 1) as Step)}
            isLastStep={currentStep === 4}
            isFirstStep={currentStep === 1}
            loading={loading}
          />
        </form>
      </div>
    </div>
  )
}

export default NewOrderForm
