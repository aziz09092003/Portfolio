'use client'

import { motion } from 'framer-motion'
import { Star, Quote } from 'lucide-react'

interface Testimonial {
  id: number
  name: string
  role: string
  company: string
  image: string
  content: string
  rating: number
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'Sarah Johnson',
    role: 'CTO',
    company: 'DeFi Protocol',
    image: 'SJ',
    content: 'Alex delivered an exceptional smart contract system that exceeded our expectations. Their expertise in Web3 security and gas optimization is unmatched.',
    rating: 5
  },
  {
    id: 2,
    name: 'Michael Chen',
    role: 'Founder',
    company: 'NFT Marketplace',
    image: 'MC',
    content: 'Working with Alex was a game-changer for our project. They built a robust NFT marketplace that handles thousands of transactions seamlessly.',
    rating: 5
  },
  {
    id: 3,
    name: 'Emily Rodriguez',
    role: 'Product Manager',
    company: 'DAO Governance',
    image: 'ER',
    content: 'Alex\'s blockchain architecture transformed our governance model. Their innovative approach to DAO mechanics is truly impressive.',
    rating: 5
  },
  {
    id: 4,
    name: 'David Kim',
    role: 'CEO',
    company: 'Cross-Chain Bridge',
    image: 'DK',
    content: 'The cross-chain bridge Alex developed for us is secure, efficient, and user-friendly. Highly recommend their blockchain development services!',
    rating: 5
  }
]

export default function Testimonials() {
  return (
    <section className="py-20 px-4 relative">
      <div className="max-w-7xl mx-auto">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-4 mesh-gradient-text">
            Testimonials
          </h2>
          <p className="text-gray-400 text-lg">
            What clients say about my work
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className="glassmorphic rounded-2xl p-8 hover:neon-glow-cyan transition-all duration-300 relative"
            >
              {/* Quote Icon */}
              <div className="absolute top-6 right-6 opacity-20">
                <Quote className="w-12 h-12" />
              </div>

              {/* Content */}
              <p className="text-gray-300 mb-6 italic relative z-10">
                "{testimonial.content}"
              </p>

              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-neon-cyan to-neon-violet flex items-center justify-center font-bold text-black">
                  {testimonial.image}
                </div>
                <div>
                  <div className="font-semibold">{testimonial.name}</div>
                  <div className="text-sm text-gray-400">
                    {testimonial.role} at {testimonial.company}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
