import React from 'react'
import Section from './Section'
import Card from './Card'
import Icon from './Icon'
import { CodeIcon, ServiceIcon, Rocket01Icon } from '@hugeicons/core-free-icons'

const Services = () => {
  const services = [
    {
      title: 'Frontend & Mobile Development',
      icon: CodeIcon,
      items: [
        'React.js web applications',
        'Flutter cross-platform mobile apps (Dart)',
        'HTML5, CSS3 responsive & cross-platform UI',
        'Admin dashboards and landing pages',
        'Performance and SEO optimization',
      ],
      tech: ['React', 'Flutter', 'HTML5', 'CSS3'],
      accent: 'blue',
    },
    {
      title: 'Backend & APIs',
      icon: ServiceIcon,
      items: [
        'RESTful API development',
        'Authentication (JWT) and secure workflows',
        'Payment & third-party API integrations',
        'Fintech and transaction-ready systems',
        'Database design and optimization',
      ],
      tech: ['Node.js', 'Express', 'Laravel', 'MySQL'],
      accent: 'purple',
    },
    {
      title: 'DevOps & Deployment',
      icon: Rocket01Icon,
      items: [
        'Linux VPS deployment',
        'NGINX configuration',
        'PM2 process management',
        'Server configuration & maintenance',
        'AI-assisted development (Cursor & copilots)',
      ],
      accent: 'teal',
    },
  ]

  const getAccentColor = (accent) => {
    const colors = {
      blue: 'border-accent-blue/30 hover:border-accent-blue/50',
      purple: 'border-accent-purple/30 hover:border-accent-purple/50',
      teal: 'border-accent-teal/30 hover:border-accent-teal/50',
    }
    return colors[accent] || ''
  }

  const getTextAccent = (accent) => {
    const colors = {
      blue: 'text-accent-blue',
      purple: 'text-accent-purple',
      teal: 'text-accent-teal',
    }
    return colors[accent] || ''
  }

  return (
    <Section id="services" className="py-20">
      <div className="text-center mb-16">
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-dark-surface border border-dark-border text-accent-blue mb-6">
          <Icon icon={ServiceIcon} size={28} />
        </div>
        <h2 className="text-3xl sm:text-4xl font-bold text-gray-100 mb-4">
          Services
        </h2>
        <p className="text-gray-400 max-w-2xl mx-auto">
          Three core pillars of expertise to support your business growth
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {services.map((service, index) => (
          <Card
            key={index}
            hover
            className={`${getAccentColor(service.accent)} animate-scale-in`}
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className={`inline-flex items-center justify-center w-12 h-12 rounded-lg bg-dark-bg border border-dark-border mb-4 ${getTextAccent(service.accent)}`}>
              <Icon icon={service.icon} size={24} />
            </div>
            <h3 className={`text-2xl font-semibold text-gray-100 mb-6 ${getTextAccent(service.accent)}`}>
              {service.title}
            </h3>
            
            <ul className="space-y-3 mb-6">
              {service.items.map((item, itemIndex) => (
                <li key={itemIndex} className="text-gray-400 flex items-start">
                  <span className="text-gray-600 mr-2">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {service.tech && (
              <div className="mt-6 pt-6 border-t border-dark-border">
                <p className="text-sm text-gray-500 mb-3">Tech Stack:</p>
                <div className="flex flex-wrap gap-2">
                  {service.tech.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-3 py-1 bg-dark-bg border border-dark-border rounded-md text-xs text-gray-400"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </Card>
        ))}
      </div>
    </Section>
  )
}

export default Services



