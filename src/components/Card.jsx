import React from 'react'

const Card = ({ 
  children, 
  className = '',
  hover = false,
  ...props 
}) => {
  const baseStyles = 'bg-dark-surface border border-dark-border rounded-xl p-6 transition-all duration-200'
  const hoverStyles = hover ? 'hover:border-gray-600 hover:shadow-lg hover:shadow-black/20' : ''
  
  return (
    <div
      className={`${baseStyles} ${hoverStyles} ${className}`}
      {...props}
    >
      {children}
    </div>
  )
}

export default Card



