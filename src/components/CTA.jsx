import React from 'react'
import Section from './Section'
import Button from './Button'
import { Message01Icon, Mail01Icon, CallIcon } from '@hugeicons/core-free-icons'

const CTA = () => {
  return (
    <Section id="cta" className="py-20">
      <div className="bg-dark-surface border border-dark-border rounded-2xl p-8 sm:p-12 lg:p-16 text-center animate-fade-in">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-100 mb-6 text-balance">
          Let's build something that actually works.
        </h2>
        <p className="text-lg text-gray-400 mb-10 max-w-2xl mx-auto text-balance">
          Whether it's a fintech app, marketplace, or custom web application, I'm open to freelance, contract, and full-time opportunities.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button
            href="https://wa.me/2349069063200"
            variant="primary"
            icon={Message01Icon}
            className="w-full sm:w-auto"
          >
            Chat on WhatsApp
          </Button>
          <Button
            href="mailto:mujaideentaiwo01@gmail.com"
            variant="secondary"
            icon={Mail01Icon}
            className="w-full sm:w-auto"
          >
            Send Email
          </Button>
          <Button
            href="#"
            variant="outline"
            icon={CallIcon}
            className="w-full sm:w-auto"
          >
            Book a Call
          </Button>
        </div>
      </div>
    </Section>
  )
}

export default CTA



