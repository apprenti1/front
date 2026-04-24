import React from 'react'

declare global {
  namespace React {
    namespace JSX {
      interface IntrinsicElements {
        'ion-icon': IonIconElement
      }

      interface IonIconElement
        extends React.DetailedHTMLProps<
          React.HTMLAttributes<HTMLElement>,
          HTMLElement
        > {
        name?: string
      }
    }
  }
}

export {}
