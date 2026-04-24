import React from 'react'
import type { RecurringOrderArticle } from '../types'

interface RecurringOrderCardProps {
  id: string
  name: string
  frequency: string
  articles: RecurringOrderArticle[]
  nextDelivery: string
  color: 'brand' | 'flame' | 'emerald' | 'blue'
  status?: string
  statusClassName?: string
  isActive: boolean
  onToggle: () => void
}

const RecurringOrderCard: React.FC<RecurringOrderCardProps> = ({
  id,
  name,
  frequency,
  articles,
  nextDelivery,
  color,
  status,
  statusClassName = 'chip-slate',
  isActive,
  onToggle,
}) => {
  const getChipColor = () => {
    if (color === 'brand') return 'chip-blue'
    if (color === 'flame') return 'chip-flame'
    if (color === 'emerald') return 'bg-emerald-50 text-emerald-700'
    return 'bg-blue-50 text-blue-700'
  }

  const getBarColor = () => {
    if (color === 'brand') return 'bg-brand-500'
    if (color === 'flame') return 'bg-flame-500'
    if (color === 'emerald') return 'bg-emerald-500'
    return 'bg-blue-500'
  }

  return (
    <div className="bg-white rounded-2xl p-6 shadow-soft border border-ink-100">
      {/* Header with toggle */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="font-bold text-sm mb-1">{name}</h3>
          <p className="text-xs text-ink-500">{frequency}</p>
          {status && (
            <div className="mt-2">
              <span className={`chip ${statusClassName}`}>{status}</span>
            </div>
          )}
        </div>
        <button
          onClick={onToggle}
          className={`relative w-11 h-6 rounded-full transition-colors flex-shrink-0 ${
            isActive ? 'bg-brand-500' : 'bg-ink-200'
          }`}
        >
          <span
            className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform ${
              isActive ? 'translate-x-5' : 'translate-x-0'
            }`}
          />
        </button>
      </div>

      {/* Status bar */}
      <div className={`h-1 rounded-full mb-4 ${getBarColor()}`}></div>

      {/* Articles */}
      <div className="mb-4 space-y-2">
        {articles.map((article, idx) => (
          <div key={idx} className="flex items-center gap-2">
            <span className={`chip ${getChipColor()}`}>{article.count}</span>
            <span className="text-sm text-ink-600">{article.name}</span>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between pt-4 border-t border-ink-100">
        <div className="text-xs text-ink-500">
          {id} · Prochaine : <span className="font-semibold text-ink-900">{nextDelivery}</span>
        </div>
        <button className="text-xs font-semibold text-brand-600 hover:text-brand-700">
          Modifier
        </button>
      </div>
    </div>
  )
}

export default RecurringOrderCard
