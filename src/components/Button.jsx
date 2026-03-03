import React from 'react'
import Icon from './Icon'

const Button = ({ 
  children, 
  variant = 'primary', 
  href, 
  onClick,
  icon,
  iconPosition = 'left',
  className = '',
  ...props 
}) => {
  const baseStyles = 'inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-dark-bg'
  
  const variants = {
    primary: 'bg-accent-blue text-white hover:bg-blue-600 focus:ring-accent-blue',
    secondary: 'bg-dark-surface border border-dark-border text-gray-100 hover:bg-dark-border hover:border-gray-600 focus:ring-gray-500',
    outline: 'border border-dark-border text-gray-100 hover:bg-dark-surface focus:ring-gray-500',
  }

  const classes = `${baseStyles} ${variants[variant]} ${className}`

  const content = (
    <>
      {icon && iconPosition === 'left' && <Icon icon={icon} size={20} className="flex-shrink-0" />}
      {children}
      {icon && iconPosition === 'right' && <Icon icon={icon} size={20} className="flex-shrink-0" />}
    </>
  )

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {content}
      </a>
    )
  }

  return (
    <button onClick={onClick} className={classes} {...props}>
      {content}
    </button>
  )
}

export default Button



