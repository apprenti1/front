import React from 'react'
import Icon from './Icon'

interface FrequencySelectorProps {
  value: string
  onChange: (value: string) => void
}

const FrequencySelector: React.FC<FrequencySelectorProps> = ({ value, onChange }) => {
  const options = [
    { id: 'daily', label: 'Quotidien', desc: 'Chaque jour', icon: 'sunny' },
    { id: 'weekly', label: 'Hebdomadaire', desc: 'Jours choisis', icon: 'calendar' },
    { id: 'biweekly', label: 'Bi-hebdo', desc: '1 semaine / 2', icon: 'sync' },
    { id: 'monthly', label: 'Mensuel', desc: 'Date fixe', icon: 'calendar-clear' },
  ]

  return (
    <div className="grid grid-cols-4 gap-3">
      {options.map((freq) => (
        <label key={freq.id} className="cursor-pointer">
          <input
            type="radio"
            name="freq-type"
            value={freq.id}
            checked={value === freq.id}
            onChange={(e) => onChange(e.target.value)}
            className="sr-only peer"
          />
          <div className={`rounded-xl p-4 transition border-2 ${
            value === freq.id
              ? 'border-brand-500 bg-brand-50'
              : 'border-ink-100 bg-white hover:border-ink-300'
          }`}>
            <Icon name={freq.icon} className="text-2xl mb-2 block" />
            <div className="font-bold text-sm">{freq.label}</div>
            <div className="text-xs text-ink-500">{freq.desc}</div>
          </div>
        </label>
      ))}
    </div>
  )
}

export default FrequencySelector
