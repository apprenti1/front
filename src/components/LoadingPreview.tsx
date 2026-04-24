import React from 'react'
import Icon from './Icon'

interface LoadingPreviewProps {
  totalPalettes: number
  totalWeight: number
  totalVolume: number
}

const LoadingPreview: React.FC<LoadingPreviewProps> = ({ totalPalettes, totalWeight, totalVolume }) => {
  return (
    <div className="bg-gradient-to-br from-ink-900 to-ink-950 text-white rounded-2xl p-5">
      <div className="text-xs uppercase tracking-widest text-ink-300 mb-1">Aperçu chargement</div>
      <div className="text-3xl font-extrabold mb-4">{totalPalettes} palettes</div>
      <div className="space-y-3 text-sm">
        <div>
          <div className="flex justify-between text-xs mb-1">
            <span className="text-ink-300">Poids total</span>
            <span className="font-bold">{totalWeight} kg</span>
          </div>
          <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
            <div className="h-full bg-brand-400 rounded-full" style={{ width: `${Math.min(100, (totalWeight / 1000) * 100)}%` }}></div>
          </div>
          <div className="text-[10px] text-ink-400 mt-0.5">sur 1000 kg (MEDIUM)</div>
        </div>
        <div>
          <div className="flex justify-between text-xs mb-1">
            <span className="text-ink-300">Volume total</span>
            <span className="font-bold">{totalVolume.toFixed(1)} m³</span>
          </div>
          <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
            <div className="h-full bg-flame-500 rounded-full" style={{ width: `${Math.min(100, (totalVolume / 24) * 100)}%` }}></div>
          </div>
          <div className="text-[10px] text-ink-400 mt-0.5">sur 24 m³ (MEDIUM)</div>
        </div>
      </div>
      <div className="border-t border-white/10 mt-4 pt-4 text-xs text-ink-300 flex gap-1">
        <Icon name="information-circle" className="text-brand-400 flex-shrink-0" />
        <span>Tient dans <b className="text-white">1 camion MEDIUM</b> compatible zone INDUSTRIAL.</span>
      </div>
    </div>
  )
}

export default LoadingPreview
