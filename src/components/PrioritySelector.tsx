import React from 'react'
import Icon from './Icon'
import type { Priority } from '../types'

interface PrioritySelectorProps {
  value: Priority
  onChange: (priority: Priority) => void
}

const PrioritySelector: React.FC<PrioritySelectorProps> = ({ value, onChange }) => {
  const options = [
    {
      id: 'best_price' as Priority,
      label: 'BEST_PRICE',
      desc: 'Mutualisation maximale du camion, créneaux flexibles. Coût réduit — délai légèrement allongé.',
      icon: 'cash',
      benefit: 'Économie estimée ~18%',
    },
    {
      id: 'best_delay' as Priority,
      label: 'BEST_DELAY',
      desc: 'Créneau prioritaire, camion dédié si nécessaire. Arrivée garantie — surcoût potentiel.',
      icon: 'flash',
      benefit: 'Livraison garantie à l\'heure',
    },
  ]

  return (
    <div className="grid grid-cols-2 gap-4">
      {options.map((opt) => (
        <label key={opt.id} className="cursor-pointer">
          <input
            type="radio"
            name="priority"
            value={opt.id}
            checked={value === opt.id}
            onChange={(e) => onChange(e.target.value as Priority)}
            className="sr-only peer"
          />
          <div className={`rounded-2xl p-5 transition border-2 relative ${
            value === opt.id
              ? opt.id === 'best_delay'
                ? 'border-flame-500 bg-flame-500/5'
                : 'border-brand-500 bg-brand-50'
              : 'border-ink-100 bg-white hover:border-ink-300'
          }`}>
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${
              opt.id === 'best_delay'
                ? 'bg-flame-500/10 text-flame-600'
                : 'bg-brand-500/10 text-brand-600'
            }`}>
              <Icon name={opt.icon} />
            </div>
            <div className="font-bold mb-1">{opt.label}</div>
            <p className="text-xs text-ink-600 leading-relaxed mb-3">{opt.desc}</p>
            <div className={`flex items-center gap-2 text-xs font-semibold ${
              opt.id === 'best_delay' ? 'text-flame-600' : 'text-brand-700'
            }`}>
              <Icon name={opt.icon} className="text-xs" />
              {opt.benefit}
            </div>
            {value === opt.id && (
              <div className="absolute top-3 right-3 w-6 h-6 rounded-full bg-brand-500 text-white flex items-center justify-center">
                <Icon name="checkmark" className="text-xs" />
              </div>
            )}
          </div>
        </label>
      ))}
    </div>
  )
}

export default PrioritySelector
