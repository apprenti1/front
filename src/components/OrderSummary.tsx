import React from 'react'
import Icon from './Icon'
import type { Article, Priority } from '../types'

interface OrderSummaryProps {
  name: string
  articles: Article[]
  totalPalettes: number
  totalWeight: number
  totalVolume: number
  frequencyType: string
  daysOfWeek: string[]
  slotStart: string
  slotEnd: string
  priority: Priority
  stackable: boolean
}

const OrderSummary: React.FC<OrderSummaryProps> = ({
  name,
  articles,
  totalPalettes,
  totalWeight,
  totalVolume,
  frequencyType,
  daysOfWeek,
  slotStart,
  slotEnd,
  priority,
  stackable,
}) => {
  const days = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche']
  const dayLabels = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim']

  const getChipColor = (color?: string) => {
    if (color === 'amber') return 'chip-amber'
    if (color === 'blue') return 'chip-blue'
    if (color === 'emerald') return 'chip-green'
    return 'chip-blue'
  }

  return (
    <div className="bg-gradient-to-br from-ink-900 to-ink-950 text-white rounded-2xl p-6">
      <div className="flex items-center gap-2 mb-5">
        <Icon name="document-text" className="text-brand-400 text-xl" />
        <div className="font-bold text-lg">Récapitulatif</div>
      </div>
      <div className="grid grid-cols-2 gap-x-8 gap-y-4 text-sm">
        <div>
          <div className="text-xs uppercase tracking-wider text-ink-400 font-semibold mb-1">Nom</div>
          <div className="font-bold">{name}</div>
        </div>
        <div>
          <div className="text-xs uppercase tracking-wider text-ink-400 font-semibold mb-1">Magasin</div>
          <div className="font-bold">Carrefour Ivry · INDUSTRIAL</div>
        </div>
        <div className="col-span-2">
          <div className="text-xs uppercase tracking-wider text-ink-400 font-semibold mb-1.5">Articles</div>
          <div className="flex flex-wrap gap-1.5">
            {articles.map((article) => (
              <span key={article.id} className={`chip ${getChipColor(article.color)}`}>
                {article.quantity}× {article.name.split(' ')[0]}
              </span>
            ))}
            <span className="text-xs text-ink-400 ml-1">{totalPalettes} palettes · {totalWeight} kg · {totalVolume.toFixed(1)} m³</span>
          </div>
        </div>
        <div>
          <div className="text-xs uppercase tracking-wider text-ink-400 font-semibold mb-1">Récurrence</div>
          <div className="font-bold capitalize">{frequencyType} · {daysOfWeek.map(d => dayLabels[days.indexOf(d)]).join(' · ')}</div>
        </div>
        <div>
          <div className="text-xs uppercase tracking-wider text-ink-400 font-semibold mb-1">Créneau</div>
          <div className="font-bold font-mono">{slotStart} — {slotEnd}</div>
        </div>
        <div>
          <div className="text-xs uppercase tracking-wider text-ink-400 font-semibold mb-1">Priorité</div>
          <div className="font-bold flex items-center gap-1">
            <Icon name={priority === 'best_delay' ? 'flash' : 'cash'} className="text-xs" />
            {priority === 'best_delay' ? 'BEST_DELAY' : 'BEST_PRICE'}{stackable ? ' + stackable' : ''}
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 mt-5 pt-5 flex items-center justify-between">
        <div className="flex items-center gap-2 text-xs text-ink-300">
          <Icon name="information-circle" className="text-brand-400" />
          Première exécution : <b className="text-white">vendredi 24 avril — 06:00</b>
        </div>
        <div className="text-right">
          <div className="text-xs text-ink-400">Coût estimé / exécution</div>
          <div className="font-extrabold text-xl">~310 €</div>
        </div>
      </div>
    </div>
  )
}

export default OrderSummary
