import React from 'react'
import Section from './Section'
import Button from './Button'
import Icon from './Icon'
import { ServiceIcon, LayoutGridIcon, UserCircleIcon, Message01Icon, ArrowRight01Icon } from '@hugeicons/core-free-icons'

const Hero = () => {
  const navCards = [
    { title: 'SERVICES', href: '#services', icon: ServiceIcon },
    { title: 'PROJECTS', href: '#portfolio', icon: LayoutGridIcon },
    { title: 'ABOUT', href: '#about', icon: UserCircleIcon },
  ]

  return (
    <section 
      id="hero" 
      className="relative min-h-[90vh] lg:min-h-screen flex items-center overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #0B0F12 0%, #0E1A17 100%)',
      }}
    >
      {/* Subtle radial highlight behind image */}
      <div 
        className="absolute right-0 top-1/2 -translate-y-1/2 w-[600px] h-[600px] opacity-20 blur-3xl pointer-events-none"
        style={{
          background: 'radial-gradient(circle, #22E58A 0%, transparent 70%)',
        }}
      ></div>

      {/* Subtle noise/vignette overlay */}
      <div 
        className="absolute inset-0 opacity-[0.02] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      ></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 xl:px-20 w-full py-20 lg:py-32">
        <div className="grid lg:grid-cols-[55%_45%] gap-12 lg:gap-16 items-center">
          {/* Left Column - Text and Cards */}
          <div className="animate-fade-in">
            {/* Headline */}
            <h1 className="text-[42px] sm:text-[48px] md:text-[56px] lg:text-[64px] xl:text-[72px] font-bold text-text-white mb-6 lg:mb-8 leading-[1.1]">
              <span>Hey <span className="inline-block animate-wave">👋</span>, I'm</span>
              <br />
              <span>Taiwo</span>
            </h1>
            
            {/* Subtitle */}
            <p className="text-base sm:text-lg text-text-muted mb-8 lg:mb-10 max-w-lg leading-relaxed">
            Full-Stack Developer with 2+ years of experience building scalable web and mobile applications using React, Flutter, Node.js, Laravel, and MySQL. I design and deploy fintech, marketplace, and service-based platforms with secure backends and optimized performance.
            </p>

            {/* Navigation Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 mb-8 lg:mb-10">
              {navCards.map((card, index) => (
                <a
                  key={index}
                  href={card.href}
                  className="group block"
                >
                  <div className="w-full aspect-square max-w-[140px] sm:max-w-[160px] mx-auto bg-transparent border border-dashed border-gray-700 rounded-[18px] p-3 sm:p-4 flex flex-col items-center justify-center transition-all duration-300 hover:border-accent-green/50 hover:bg-accent-green/5 hover:translate-y-[-4px] hover:shadow-lg hover:shadow-accent-green/10">
                    <div className="mb-2 sm:mb-3 flex items-center justify-center flex-1 text-gray-400 group-hover:text-accent-green transition-colors">
                      <Icon icon={card.icon} size={36} />
                    </div>
                    <h3 className="text-[10px] sm:text-xs font-semibold text-text-white uppercase tracking-wider">
                      {card.title}
                    </h3>
                  </div>
                </a>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                href="https://wa.me/2349069063200"
                variant="primary"
                icon={Message01Icon}
                className="w-full sm:w-auto"
              >
                Chat me up
              </Button>
              <Button
                href="#portfolio"
                variant="secondary"
                icon={ArrowRight01Icon}
                iconPosition="right"
                className="w-full sm:w-auto"
              >
                View My Work
              </Button>
            </div>
          </div>

          {/* Right Column - Portrait */}
          <div className="relative animate-slide-up overflow-visible">
            {/* Decorative neon green abstract curved line - behind image */}
            <div className="absolute inset-0 pointer-events-none z-0">
              <svg 
                className="w-full h-full" 
                viewBox="0 0 400 600" 
                preserveAspectRatio="none"
              >
                <path
                  d="M 50 200 Q 150 100, 250 150 T 350 200 Q 300 300, 200 400 T 100 500"
                  stroke="#22E58A"
                  strokeWidth="3"
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  opacity="0.4"
                  className="animate-pulse"
                />
                <path
                  d="M 80 180 Q 180 80, 280 130 T 380 180 Q 330 280, 230 380 T 130 480"
                  stroke="#22E58A"
                  strokeWidth="2"
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  opacity="0.2"
                />
              </svg>
            </div>

            {/* Image Container with green gradient background - reduced height */}
            <div 
              className="relative z-10 rounded-[24px] p-2 shadow-2xl mt-20"
              style={{
                background: 'linear-gradient(135deg, #0E1A17 0%, #1a2e28 100%)',
              }}
            >
              <div className="relative w-full aspect-[5/6] rounded-[20px] overflow-visible">
                {/* Image positioned to show head/shoulders above container */}
                <div className="relative -mt-24 z-20">
                  <img 
                    src="/mypics.png" 
                    alt="Mujaideen Taiwo Hammed - Full-Stack Developer"
                    className="w-full h-auto object-cover rounded-[20px] relative z-20"
                    style={{ objectPosition: 'center top' }}
                  />
                </div>
              </div>
            </div>
            
            {/* Subtle glow effect behind container */}
            <div 
              className="absolute inset-0 rounded-[24px] blur-2xl opacity-30 -z-10"
              style={{
                background: 'radial-gradient(circle, #22E58A 0%, transparent 70%)',
              }}
            ></div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero

