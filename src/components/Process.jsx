import React from 'react'
import Section from './Section'
import Card from './Card'
import Icon from './Icon'
import { Search01Icon, Calendar01Icon, CodeIcon, Tick01Icon, Rocket01Icon, HeadphonesIcon } from '@hugeicons/core-free-icons'

const Process = () => {
  const steps = [
    { number: '01', title: 'Discovery', description: 'Understanding your business goals, target audience, and technical requirements.', icon: Search01Icon },
    { number: '02', title: 'Planning', description: 'Creating a detailed roadmap, timeline, and technical architecture for your project.', icon: Calendar01Icon },
    { number: '03', title: 'Development', description: 'Building your solution with clean code, best practices, and performance in mind.', icon: CodeIcon },
    { number: '04', title: 'Review', description: 'Collaborative review process with regular updates and feedback integration.', icon: Tick01Icon },
    { number: '05', title: 'Launch', description: 'Deployment, testing, and ensuring everything works perfectly before going live.', icon: Rocket01Icon },
    { number: '06', title: 'Support', description: 'Ongoing maintenance, updates, and support to keep your solution running smoothly.', icon: HeadphonesIcon },
  ]

  return (
    <Section id="process" className="py-20">
      <div className="text-center mb-16">
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-dark-surface border border-dark-border text-accent-green mb-6">
          <Icon icon={Calendar01Icon} size={28} />
        </div>
        <h2 className="text-3xl sm:text-4xl font-bold text-gray-100 mb-4">
          My Process
        </h2>
        <p className="text-gray-400 max-w-2xl mx-auto mb-2">
          A structured approach to delivering quality results
        </p>
        <p className="text-sm text-gray-500 italic">
          Most standard projects are delivered within one week, depending on scope.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {steps.map((step, index) => (
          <Card
            key={index}
            hover
            className="animate-scale-in"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-dark-bg border border-dark-border flex items-center justify-center text-accent-green">
                <Icon icon={step.icon} size={24} />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-100 mb-2">
                  {step.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </Section>
  )
}

export default Process



