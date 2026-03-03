import React from 'react'
import Icon from './Icon'
import { UserCircleIcon, ServiceIcon, Calendar01Icon, LayoutGridIcon, Message01Icon, Mail01Icon, Github01Icon } from '@hugeicons/core-free-icons'

const Footer = () => {
  const navLinks = [
    { label: 'About', href: '#about', icon: UserCircleIcon },
    { label: 'Services', href: '#services', icon: ServiceIcon },
    { label: 'Process', href: '#process', icon: Calendar01Icon },
    { label: 'Portfolio', href: '#portfolio', icon: LayoutGridIcon },
    { label: 'Testimonials', href: '#testimonials', icon: Message01Icon },
  ]

  return (
    <footer className="border-t border-dark-border bg-dark-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-semibold text-gray-100 mb-2">Mujaideen Taiwo Hammed</h3>
            <p className="text-gray-400 text-sm">
              Full-Stack Developer · Lagos, Nigeria
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-gray-100 mb-4 uppercase tracking-wider">
              Navigation
            </h4>
            <nav className="flex flex-col space-y-2">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="flex items-center gap-2 text-gray-400 hover:text-gray-100 text-sm transition-colors"
                >
                  <Icon icon={link.icon} size={16} className="flex-shrink-0" />
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-gray-100 mb-4 uppercase tracking-wider">
              Contact
            </h4>
            <div className="flex flex-col space-y-2">
              <a
                href="https://wa.me/2349069063200"
                className="flex items-center gap-2 text-gray-400 hover:text-gray-100 text-sm transition-colors"
              >
                <Icon icon={Message01Icon} size={16} className="flex-shrink-0" />
                WhatsApp
              </a>
              <a
                href="mailto:mujaideentaiwo01@gmail.com"
                className="flex items-center gap-2 text-gray-400 hover:text-gray-100 text-sm transition-colors"
              >
                <Icon icon={Mail01Icon} size={16} className="flex-shrink-0" />
                Email
              </a>
              <a
                href="https://github.com/prestigetech02"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-gray-400 hover:text-gray-100 text-sm transition-colors"
              >
                <Icon icon={Github01Icon} size={16} className="flex-shrink-0" />
                GitHub
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-dark-border pt-8 text-center">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} Mujaideen Taiwo Hammed. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer



