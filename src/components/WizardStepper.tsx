import React from 'react'
import Icon from './Icon'

interface Step {
  number: number
  label: string
  sublabel: string
}

interface WizardStepperProps {
  steps: Step[]
  currentStep: number
}

const WizardStepper: React.FC<WizardStepperProps> = ({ steps, currentStep }) => {
  return (
    <div className="grid grid-cols-4 gap-0 items-start mb-8">
      {steps.map((step) => (
        <div key={step.number} className="flex flex-col items-start">
          <div className="flex items-center w-full">
            <div
              className={`step-icon w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold transition ${
                step.number < currentStep
                  ? 'step-done bg-brand-500 text-white'
                  : step.number === currentStep
                    ? 'step-current bg-flame-500 text-white shadow-lg'
                    : 'step-pending bg-ink-200 text-ink-600'
              }`}
            >
              {step.number < currentStep ? <Icon name="checkmark" className="text-xs" /> : step.number}
            </div>
            {step.number < 4 && (
              <div
                className={`step-bar flex-1 h-1 ml-2 mr-2 rounded-full transition ${
                  step.number < currentStep ? 'bg-brand-500' : 'bg-ink-200'
                }`}
              />
            )}
          </div>
          <div className="mt-3">
            <div className="text-sm font-bold text-ink-900">{step.label}</div>
            <div className="text-xs text-ink-500">{step.sublabel}</div>
          </div>
        </div>
      ))}
    </div>
  )
}

export default WizardStepper
