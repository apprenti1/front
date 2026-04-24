import React from 'react'
import Icon from './Icon'

interface WizardNavigationProps {
  currentStep: number
  totalSteps: number
  onPrevious: () => void
  onNext: () => void
  isLastStep: boolean
  isFirstStep: boolean
  loading?: boolean
}

const WizardNavigation: React.FC<WizardNavigationProps> = ({
  currentStep,
  totalSteps,
  onPrevious,
  onNext,
  isLastStep,
  isFirstStep,
  loading = false,
}) => {
  return (
    <div className="flex items-center justify-between pt-6 mt-8 border-t border-ink-100">
      <button
        type="button"
        onClick={onPrevious}
        disabled={isFirstStep}
        className={`text-sm font-semibold flex items-center gap-1.5 transition ${
          isFirstStep
            ? 'text-ink-300 opacity-30 cursor-not-allowed'
            : 'text-ink-600 hover:text-ink-900'
        }`}
      >
        <Icon name="arrow-back" />
        {isFirstStep ? 'Annuler' : 'Précédent'}
      </button>

      <div className="flex items-center gap-2 text-xs text-ink-500">
        <span>Étape {currentStep} sur {totalSteps}</span>
        <div className="flex gap-1">
          {Array.from({ length: totalSteps }).map((_, idx) => (
            <span
              key={idx}
              className={`w-6 h-1 rounded-full transition ${
                idx + 1 <= currentStep ? 'bg-brand-500' : 'bg-ink-200'
              }`}
            />
          ))}
        </div>
      </div>

      {isLastStep ? (
        <button
          type="submit"
          disabled={loading}
          className="bg-brand-500 hover:bg-brand-600 disabled:bg-brand-400 text-white text-sm font-semibold px-5 py-2.5 rounded-xl flex items-center gap-1.5 transition shadow-brand-glow disabled:cursor-not-allowed"
        >
          {loading ? 'Création en cours...' : 'Créer la commande'}
          {!loading && <Icon name="checkmark" />}
        </button>
      ) : (
        <button
          type="button"
          onClick={onNext}
          className="bg-ink-900 hover:bg-ink-950 text-white text-sm font-semibold px-5 py-2.5 rounded-xl flex items-center gap-1.5 transition"
        >
          Étape suivante
          <Icon name="arrow-forward" />
        </button>
      )}
    </div>
  )
}

export default WizardNavigation
