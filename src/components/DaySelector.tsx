import React from 'react'

interface DaySelectorProps {
  selected: string[]
  onChange: (days: string[]) => void
}

const DaySelector: React.FC<DaySelectorProps> = ({ selected, onChange }) => {
  const days = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche']
  const dayLabels = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim']

  const toggleDay = (day: string) => {
    if (selected.includes(day)) {
      onChange(selected.filter(d => d !== day))
    } else {
      onChange([...selected, day])
    }
  }

  return (
    <div className="flex gap-2">
      {days.map((day, idx) => (
        <button
          key={day}
          type="button"
          onClick={() => toggleDay(day)}
          className={`flex-1 py-3 rounded-xl font-bold text-sm transition ${
            selected.includes(day)
              ? 'bg-brand-500 text-white shadow-brand-glow'
              : idx > 4
                ? 'bg-white border border-ink-200 text-ink-400 opacity-60'
                : 'bg-white border border-ink-200 text-ink-500 hover:border-ink-400'
          }`}
        >
          {dayLabels[idx]}
        </button>
      ))}
    </div>
  )
}

export default DaySelector
