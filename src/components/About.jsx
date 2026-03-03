import React from 'react'
import Section from './Section'
import Icon from './Icon'
import { UserCircleIcon } from '@hugeicons/core-free-icons'

const About = () => {
  const experience = [
    {
      company: 'TechyX360 Technologies Ltd',
      location: 'Lagos',
      period: '2025 – 2026',
      role: 'Full-Stack Developer (Remote)',
      highlights: [
        'Developed Billows, a fintech mobile app with Flutter (frontend) and Node.js (backend).',
        'Designed secure transaction workflows and backend API architecture.',
        'Built admin management system and financial monitoring tools.',
        'Structured MySQL database for scalable transaction handling.',
        'Managed server deployment and performance optimization on VPS.',
      ],
    },
    {
      company: 'Passpro Africa',
      location: 'Lagos',
      period: '2024 – 2025',
      role: 'Full-Stack Developer (Remote)',
      highlights: [
        'Developed event ticketing web application using React (frontend) and Node.js (backend).',
        'Designed secure ticket purchase and verification workflows.',
        'Built RESTful APIs and integrated MySQL database architecture.',
        'Developed admin dashboard for event management and user monitoring.',
        'Implemented authentication and transaction-ready infrastructure.',
      ],
    },
    {
      company: 'CribTech Afrik Ltd',
      location: 'Lagos',
      period: 'Nov 2025',
      role: 'Full-Stack Developer (Remote)',
      highlights: [
        'Designed and developed CribEasy landing page with performance-focused architecture.',
        'Implemented responsive UI and SEO optimization.',
        'Handled deployment and server configuration.',
      ],
    },
  ]

  const focusAreas = [
    'React.js, Flutter (Dart), HTML5, CSS3 — responsive & cross-platform development',
    'Node.js (Express), Laravel (PHP), RESTful APIs, JWT, payment & third-party integrations',
    'MySQL, database design & optimization',
    'Linux VPS deployment, NGINX, PM2, server configuration & maintenance',
    'AI-powered coding (Cursor & copilots), development automation, code optimization',
  ]

  const education = [
    { degree: 'Higher National Diploma (HND), Computer Science', school: 'Moshood Abiola Polytechnic, Nigeria', period: '2019 – 2022' },
    { degree: 'Ordinary National Diploma (OND), Computer Science', school: 'Moshood Abiola Polytechnic, Nigeria', period: '2016 – 2018' },
  ]

  return (
    <Section id="about" className="py-20">
      <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-start">
        <div className="animate-slide-up">
          <div className="flex items-center gap-3 mb-6">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-dark-surface border border-dark-border text-accent-green">
              <Icon icon={UserCircleIcon} size={26} />
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-100">
              About Me
            </h2>
          </div>
          <div className="space-y-4 text-gray-400 leading-relaxed">
            <p>
              Full-Stack Developer with 2+ years of experience building scalable web and mobile applications using React, Flutter, Node.js, Laravel, and MySQL. I design and deploy fintech, marketplace, and service-based platforms with secure backend architecture and optimized performance.
            </p>
            <p>
              I have strong expertise in API development, server deployment (NGINX, PM2), and cross-platform mobile development. I also leverage AI-assisted development tools—including AI code copilots and workflow automation—to accelerate development cycles, improve code quality, and enhance system architecture design.
            </p>
            <p>
              Whether building event ticketing systems, fintech apps, or marketplace platforms, I focus on performance, clean systems, and clear communication. Every project is an opportunity to deliver something that works and scales.
            </p>
          </div>
        </div>

        <div className="space-y-6 animate-slide-up">
          <div className="bg-dark-surface border border-dark-border rounded-xl p-6">
            <h3 className="text-xl font-semibold text-gray-100 mb-4">Experience</h3>
            <ul className="space-y-6">
              {experience.map((job, i) => (
                <li key={i} className="border-l-2 border-accent-green/50 pl-4">
                  <p className="text-gray-100 font-medium">{job.company}</p>
                  <p className="text-sm text-gray-500">{job.role} · {job.period}</p>
                  <ul className="mt-2 space-y-1 text-sm text-gray-400">
                    {job.highlights.slice(0, 2).map((h, j) => (
                      <li key={j}>• {h}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-dark-surface border border-dark-border rounded-xl p-6">
            <h3 className="text-xl font-semibold text-gray-100 mb-3">Technical Focus</h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              {focusAreas.map((item, i) => (
                <li key={i}>• {item}</li>
              ))}
            </ul>
          </div>

          <div className="bg-dark-surface border border-dark-border rounded-xl p-6">
            <h3 className="text-xl font-semibold text-gray-100 mb-3">Education</h3>
            <ul className="space-y-3 text-gray-400">
              {education.map((edu, i) => (
                <li key={i}>
                  <p className="text-gray-100 font-medium">{edu.degree}</p>
                  <p className="text-sm">{edu.school} · {edu.period}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Section>
  )
}

export default About
