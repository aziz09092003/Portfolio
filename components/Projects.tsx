'use client'

import { motion } from 'framer-motion'
import { Link, Cpu, Shield, Zap, Layers, Lock } from 'lucide-react'
import { useState } from 'react'

interface Project {
  id: number
  title: string
  description: string
  tech: string[]
  icon: any
  link: string
}

const projects: Project[] = [
  {
    id: 1,
    title: 'Donation Transparency Platform',
    description: 'A blockchain-based donation platform using Algorand ensuring secure, transparent, and traceable donation transactions with on-chain verification.',
    tech: ['Python', 'AlgoKit', 'Docker', 'Pera Wallet'],
    icon: Shield,
    link: '#'
  },
  {
    id: 2,
    title: 'Decentralized Voting App',
    description: 'Secure and transparent decentralized voting application using Solidity smart contracts deployed on Ethereum blockchain.',
    tech: ['Solidity', 'Hardhat', 'MetaMask', 'Ganache'],
    icon: Lock,
    link: 'https://github.com/aziz09092003/Voting-Dapp'
  },
  {
    id: 3,
    title: 'Weather Telling Bot',
    description: 'Real-time weather application integrating Telegram Bot API with React frontend and Node.js backend for automated weather forecasting.',
    tech: ['React', 'Node.js', 'Telegram API', 'REST API'],
    icon: Zap,
    link: '#'
  },
  {
    id: 4,
    title: 'Telegram Bot React App',
    description: 'Real-time chat application with Telegram Bot integration, enabling automated messaging and interactive bot-user communications.',
    tech: ['React', 'Node.js', 'Telegram API', 'WebSocket'],
    icon: Cpu,
    link: '#'
  },
  {
    id: 5,
    title: 'URL Encryption Web App',
    description: 'Web application for secure URL encryption and decryption using custom algorithms, focused on data protection and secure sharing.',
    tech: ['Python', 'Flask', 'Cryptography', 'HTML/CSS'],
    icon: Lock,
    link: '#'
  },
  {
    id: 6,
    title: 'Library Management System',
    description: 'Desktop application with Java Swing and MySQL for managing library inventory, book issuance/returns, and user records.',
    tech: ['Java', 'MySQL', 'Swing', 'JDBC'],
    icon: Layers,
    link: '#'
  }
]

export default function Projects() {
  const [hoveredId, setHoveredId] = useState<number | null>(null)

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5
      }
    }
  }

  return (
    <section id="projects" className="py-20 px-4 relative">
      {/* Section Title */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <h2 className="text-5xl md:text-6xl font-bold mb-4 mesh-gradient-text">
          Featured Projects
        </h2>
        <p className="text-gray-400 text-lg max-w-2xl mx-auto">
          Innovative blockchain solutions powering the future of decentralized finance
        </p>
      </motion.div>

      {/* Projects Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {projects.map((project) => {
          const IconComponent = project.icon
          const isHovered = hoveredId === project.id

          return (
            <motion.div
              key={project.id}
              variants={itemVariants}
              onHoverStart={() => setHoveredId(project.id)}
              onHoverEnd={() => setHoveredId(null)}
              whileHover={{ y: -10 }}
              className={`glassmorphic rounded-2xl p-6 cursor-pointer transition-all duration-300 border-2 ${
                isHovered ? 'neon-glow-violet border-neon-violet' : 'border-transparent'
              }`}
            >
              {/* Icon */}
              <motion.div
                animate={isHovered ? { rotate: 360 } : { rotate: 0 }}
                transition={{ duration: 0.6 }}
                className={`w-12 h-12 rounded-lg flex items-center justify-center mb-4 ${
                  isHovered ? 'bg-gradient-to-br from-neon-cyan to-neon-violet' : 'bg-white/10'
                }`}
              >
                <IconComponent className="w-6 h-6" />
              </motion.div>

              {/* Title */}
              <h3 className="text-xl font-bold mb-3">{project.title}</h3>

              {/* Description */}
              <p className="text-gray-400 text-sm mb-4 leading-relaxed">
                {project.description}
              </p>

              {/* Tech Stack */}
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tech.map((tech, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 text-xs rounded-full bg-white/5 border border-white/10 text-gray-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Link */}
              <motion.a
                href={project.link}
                whileHover={{ x: 5 }}
                className="inline-flex items-center gap-2 text-neon-cyan hover:text-neon-violet transition-colors"
              >
                <span className="text-sm font-semibold">View Project</span>
                <Link className="w-4 h-4" />
              </motion.a>
            </motion.div>
          )
        })}
      </motion.div>
    </section>
  )
}
