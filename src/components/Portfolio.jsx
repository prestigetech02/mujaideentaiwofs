import React from 'react'
import Section from './Section'
import Card from './Card'
import Icon from './Icon'
import { LayoutGridIcon, ArrowRight01Icon, Folder01Icon } from '@hugeicons/core-free-icons'

const Portfolio = () => {
  const projects = [
    {
      name: 'GoQuick – On-Demand Service App',
      description: 'Cross-platform mobile application for on-demand services. Real-time request and service management, complete admin dashboard and business landing page. Deployed on VPS with NGINX.',
      tech: ['Flutter', 'Laravel', 'MySQL'],
      link: '#',
    },
    {
      name: 'Billows (Fintech)',
      description: 'Fintech mobile application with secure transaction workflows, admin management system, and financial monitoring tools. Scalable MySQL backend and VPS deployment.',
      tech: ['Flutter', 'Node.js', 'MySQL'],
      link: '#',
    },
    {
      name: 'Passpro Africa – Event Ticketing',
      description: 'Event ticketing web application with secure ticket purchase and verification, admin dashboard for event management and user monitoring, and transaction-ready infrastructure.',
      tech: ['React', 'Node.js', 'MySQL'],
      link: '#',
    },
    {
      name: 'AShopper – Marketplace',
      description: 'Marketplace mobile application with product management, backend API services, admin dashboard, and scalable database architecture for products and orders.',
      tech: ['Flutter', 'Node.js', 'MySQL'],
      link: '#',
    },
    {
      name: 'CribEasy Landing Page',
      description: 'Performance-focused landing page with responsive UI and SEO optimization. Handled deployment and server configuration.',
      tech: ['React', 'Node.js', 'SEO'],
      link: '#',
    },
  ]

  return (
    <Section id="portfolio" className="py-20">
      <div className="text-center mb-16">
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-dark-surface border border-dark-border text-accent-blue mb-6">
          <Icon icon={LayoutGridIcon} size={28} />
        </div>
        <h2 className="text-3xl sm:text-4xl font-bold text-gray-100 mb-4">
          Portfolio
        </h2>
        <p className="text-gray-400 max-w-2xl mx-auto">
          A selection of projects showcasing fintech, marketplace, event ticketing, and on-demand service platforms built with React, Flutter, Node.js, and Laravel.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project, index) => (
          <Card
            key={index}
            hover
            className="animate-scale-in flex flex-col"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="inline-flex items-center justify-center w-11 h-11 rounded-lg bg-dark-bg border border-dark-border text-gray-400 mb-4">
              <Icon icon={Folder01Icon} size={22} />
            </div>
            <h3 className="text-xl font-semibold text-gray-100 mb-3">
              {project.name}
            </h3>
            <p className="text-gray-400 text-sm mb-4 flex-grow">
              {project.description}
            </p>
            <div className="flex flex-wrap gap-2 mb-4">
              {project.tech.map((tech, techIndex) => (
                <span
                  key={techIndex}
                  className="px-2 py-1 bg-dark-bg border border-dark-border rounded text-xs text-gray-500"
                >
                  {tech}
                </span>
              ))}
            </div>
            {project.link && (
              <a
                href={project.link}
                className="inline-flex items-center gap-2 text-accent-blue hover:text-blue-400 text-sm font-medium transition-colors"
              >
                View Project
                <Icon icon={ArrowRight01Icon} size={16} />
              </a>
            )}
          </Card>
        ))}
      </div>
    </Section>
  )
}

export default Portfolio



