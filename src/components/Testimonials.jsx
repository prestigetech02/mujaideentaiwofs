import React from 'react'
import Section from './Section'
import Card from './Card'

const Testimonials = () => {
  const testimonials = [
    {
      quote: 'Clear communication and fast delivery. Taiwo understood our requirements and delivered exactly what we needed.',
      author: 'Client Name',
      role: 'Business Owner',
    },
    {
      quote: 'Professional, reliable, and performance-focused. Our website loads faster and converts better than ever.',
      author: 'Client Name',
      role: 'Marketing Director',
    },
    {
      quote: 'Working with Taiwo was seamless. The technical expertise combined with business understanding made all the difference.',
      author: 'Client Name',
      role: 'Startup Founder',
    },
  ]

  return (
    <Section id="testimonials" className="py-20">
      <div className="text-center mb-16">
        <h2 className="text-3xl sm:text-4xl font-bold text-gray-100 mb-4">
          Testimonials
        </h2>
        <p className="text-gray-400 max-w-2xl mx-auto">
          What clients say about working with me
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {testimonials.map((testimonial, index) => (
          <Card
            key={index}
            hover
            className="animate-scale-in"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <p className="text-gray-300 mb-6 leading-relaxed italic">
              "{testimonial.quote}"
            </p>
            <div className="border-t border-dark-border pt-4">
              <p className="text-gray-100 font-medium">{testimonial.author}</p>
              <p className="text-gray-500 text-sm">{testimonial.role}</p>
            </div>
          </Card>
        ))}
      </div>
    </Section>
  )
}

export default Testimonials



