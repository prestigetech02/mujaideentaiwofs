import React, { useState, useEffect } from 'react'
import Button from './Button'
import { Message01Icon } from '@hugeicons/core-free-icons'

const Header = () => {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Process', href: '#process' },
    { label: 'Portfolio', href: '#portfolio' },
    { label: 'Testimonials', href: '#testimonials' },
  ]

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-dark-bg/95 backdrop-blur-sm border-b border-dark-border' : 'bg-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <a href="#hero" className="text-xl font-semibold text-gray-100 hover:text-white transition-colors">
            Taiwo
          </a>
          
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-gray-400 hover:text-gray-100 transition-colors text-sm font-medium"
              >
                {link.label}
              </a>
            ))}
          </div>

          <Button
            href="https://wa.me/2349069063200"
            variant="primary"
            icon={Message01Icon}
            className="text-sm"
          >
            Chat on WhatsApp
          </Button>
        </div>
      </nav>
    </header>
  )
}

export default Header



