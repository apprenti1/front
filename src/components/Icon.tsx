import React from 'react'

interface IconProps {
  name: string
  className?: string
  [key: string]: any
}

const Icon: React.FC<IconProps> = ({ name, className = '', ...props }) => {
  return (
    <ion-icon
      name={name}
      className={className}
      {...props}
    />
  )
}

export default Icon
