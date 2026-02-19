'use client'

import { motion } from 'framer-motion'
import { Calendar, Briefcase, Award } from 'lucide-react'

interface Experience {
  id: number
  title: string
  company: string
  period: string
  description: string
  achievements: string[]
  color: string
}

const experiences: Experience[] = [
  {
    id: 1,
    title: 'Fellowship Program',
    company: 'Algorand Pakistan',
    period: '3 Months',
    description: 'Completed comprehensive blockchain fellowship program focusing on Algorand blockchain development and smart contract implementation.',
    achievements: [
      'Developed donation transparency DApp using Algorand blockchain',
      'Learned PyTeal and AlgoKit for smart contract development',
      'Implemented secure and transparent on-chain transactions'
    ],
    color: 'from-cyan-500 to-blue-500'
  },
  {
    id: 2,
    title: 'Master Classes',
    company: 'Algorand Foundation',
    period: '7 Weeks',
    description: 'Intensive training program covering blockchain fundamentals to advanced Algorand development techniques.',
    achievements: [
      'Completed "From Beginner to Master Blockchain" curriculum',
      'Gained hands-on experience with Algorand SDK',
      'Built decentralized applications on Algorand testnet'
    ],
    color: 'from-purple-500 to-pink-500'
  },
  {
    id: 3,
    title: 'Frontend Development Intern',
    company: 'DeveloperHub.co',
    period: '6 Weeks',
    description: 'Worked on modern frontend development projects using React.js and contemporary web technologies.',
    achievements: [
      'Developed responsive web interfaces using React.js',
      'Collaborated with development team on client projects',
      'Gained practical experience in UI/UX implementation'
    ],
    color: 'from-violet-500 to-purple-500'
  },
  {
    id: 4,
    title: 'BS Software Engineering Student',
    company: 'University of Engineering & Technology, Lahore',
    period: '2022 - 2026',
    description: 'Pursuing undergraduate degree in Software Engineering with focus on blockchain and Web3 technologies.',
    achievements: [
      'Learning advanced programming and software development',
      'Working on blockchain and DApp development projects',
      'Building strong foundation in computer science fundamentals'
    ],
    color: 'from-emerald-500 to-teal-500'
  }
]

export default function Experience() {
  return (
    <section id="experience" className="py-16 sm:py-20 px-4 relative">
      <div className="max-w-6xl mx-auto">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-3 sm:mb-4 mesh-gradient-text">
            Experience
          </h2>
          <p className="text-gray-400 text-base sm:text-lg px-4">
            Building the decentralized future, one block at a time
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Center Line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-neon-cyan via-neon-violet to-transparent hidden md:block" />

          {experiences.map((exp, index) => {
            const isEven = index % 2 === 0
            return (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className={`relative mb-8 sm:mb-12 md:mb-16 ${
                  isEven ? 'md:pr-1/2' : 'md:pl-1/2 md:text-right'
                }`}
              >
                <div className={`md:w-1/2 ${isEven ? 'md:pr-12' : 'md:pl-12 md:ml-auto'}`}>
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="glassmorphic rounded-xl sm:rounded-2xl p-5 sm:p-6 hover:neon-glow-violet transition-all duration-300"
                  >
                    {/* Date Badge */}
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      className={`inline-flex items-center gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full bg-gradient-to-r ${exp.color} text-white text-xs sm:text-sm font-semibold mb-3 sm:mb-4`}
                    >
                      <Calendar className="w-3 h-3 sm:w-4 sm:h-4" />
                      {exp.period}
                    </motion.div>

                    {/* Title & Company */}
                    <h3 className="text-xl sm:text-2xl font-bold mb-2">{exp.title}</h3>
                    <div className="flex items-center gap-2 mb-3 sm:mb-4 text-neon-cyan">
                      <Briefcase className="w-4 h-4 sm:w-5 sm:h-5" />
                      <span className="font-semibold text-sm sm:text-base">{exp.company}</span>
                    </div>

                    {/* Description */}
                    <p className="text-gray-400 mb-3 sm:mb-4 text-sm sm:text-base">{exp.description}</p>

                    {/* Achievements */}
                    <div className="space-y-2">
                      {exp.achievements.map((achievement, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: index * 0.2 + i * 0.1 }}
                          className="flex items-start gap-2"
                        >
                          <Award className="w-3 h-3 sm:w-4 sm:h-4 text-neon-cyan mt-1 flex-shrink-0" />
                          <span className="text-xs sm:text-sm text-gray-300">{achievement}</span>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                </div>

                {/* Timeline Dot */}
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2 }}
                  className={`absolute top-8 left-1/2 transform -translate-x-1/2 w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-gradient-to-r ${exp.color} border-4 border-black hidden md:block`}
                />
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
