import React from 'react'
import { HugeiconsIcon } from '@hugeicons/react'

/**
 * Renders a Hugeicons icon with consistent defaults.
 * @param {object} icon - Icon from @hugeicons/core-free-icons
 * @param {number} size - Size in px (default 20)
 * @param {string} className - Additional classes
 */
const Icon = ({ icon: IconData, size = 20, className = '', ...props }) => {
  if (!IconData) return null
  return (
    <HugeiconsIcon
      icon={IconData}
      size={size}
      color="currentColor"
      strokeWidth={1.5}
      className={className}
      {...props}
    />
  )
}

export default Icon
