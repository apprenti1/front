import React from 'react'
import Icon from './Icon'
import type { Article, Priority } from '../types'

interface SuccessScreenProps {
  name: string
  articles: Article[]
  totalPalettes: number
  daysOfWeek: string[]
  slotStart: string
  slotEnd: string
  priority: Priority
  stackable: boolean
  onCreateAnother: () => void
  onBack: () => void
}

const SuccessScreen: React.FC<SuccessScreenProps> = ({
  name,
  articles,
  totalPalettes,
  daysOfWeek,
  slotStart,
  slotEnd,
  priority,
  stackable,
  onCreateAnother,
  onBack,
}) => {
  const days = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche']
  const dayLabels = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim']

  return (
    <div className="max-w-5xl mx-auto">
      <div className="bg-white rounded-2xl p-12 shadow-soft border border-ink-100 text-center relative overflow-hidden">
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-emerald-500/10 to-transparent"></div>
        <div className="relative">
          <div className="w-20 h-20 rounded-full bg-emerald-500 text-white flex items-center justify-center mx-auto mb-6 shadow-lg">
            <Icon name="checkmark" className="text-4xl" />
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight mb-2">Commande récurrente activée !</h2>
          <p className="text-ink-500 max-w-md mx-auto mb-8">
            <b>{name}</b> est programmée. La prochaine livraison sera générée automatiquement.
          </p>

          <div className="flex flex-wrap gap-2 justify-center max-w-lg mx-auto mb-8">
            <span className="chip chip-blue flex items-center gap-1">
              <Icon name="cube" />
              {totalPalettes} palettes
            </span>
            <span className="chip chip-slate flex items-center gap-1">
              <Icon name="calendar" />
              {daysOfWeek.map(d => dayLabels[days.indexOf(d)]).join(' · ')}
            </span>
            <span className="chip chip-slate flex items-center gap-1">
              <Icon name="time" />
              {slotStart}–{slotEnd}
            </span>
            <span className="chip chip-flame flex items-center gap-1">
              <Icon name="flash" />
              {priority === 'best_delay' ? 'BEST_DELAY' : 'BEST_PRICE'}
            </span>
            {stackable && (
              <span className="chip chip-green flex items-center gap-1">
                <Icon name="layers" />
                Stackable
              </span>
            )}
          </div>

          <div className="inline-flex items-center gap-2 bg-ink-50 rounded-xl px-4 py-2 mb-8 font-mono text-xs text-ink-600">
            <Icon name="pricetag" className="text-brand-500" />
            Identifiant : <b className="text-ink-900">REC-2026-0148</b>
          </div>

          <div className="flex items-center justify-center gap-3">
            <button
              onClick={onCreateAnother}
              className="bg-white border border-ink-200 hover:bg-ink-50 text-ink-900 text-sm font-semibold px-5 py-3 rounded-xl flex items-center gap-1.5 transition"
            >
              <Icon name="add" />
              Créer une autre
            </button>
            <button
              onClick={onBack}
              className="bg-ink-900 hover:bg-ink-950 text-white text-sm font-semibold px-5 py-3 rounded-xl flex items-center gap-1.5 transition"
            >
              Voir mes commandes auto
              <Icon name="arrow-forward" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SuccessScreen
