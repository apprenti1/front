import { useEffect } from 'react'

export const useIonicons = (dependency?: any) => {
  useEffect(() => {
    // Force ionicons to render icons when component updates
    const script = document.querySelector('script[src*="ionicons"]')
    if (script && (window as any).Ionicons) {
      // Trigger a re-render of ionicons by accessing the build property
      const ionicons = (window as any).Ionicons
      if (ionicons && typeof ionicons.addIcons === 'function') {
        ionicons.addIcons?.()
      }
    }
  }, [dependency])
}
