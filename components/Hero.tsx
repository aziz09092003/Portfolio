'use client'

import { motion } from 'framer-motion'
import { Github, Linkedin, Mail, Download, ArrowRight, Sparkles } from 'lucide-react'

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Radial Gradient Background */}
      <div className="absolute inset-0 bg-radial-gradient" />
      
      {/* Animated Orbs */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute top-20 left-10 w-96 h-96 bg-neon-cyan rounded-full filter blur-[120px]"
      />
      <motion.div
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute bottom-20 right-10 w-96 h-96 bg-neon-violet rounded-full filter blur-[120px]"
      />
      
      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Profile Photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="mb-8 flex justify-center"
          >
            <div className="relative">
              <motion.div
                animate={{
                  boxShadow: [
                    '0 0 20px rgba(0, 242, 254, 0.3)',
                    '0 0 40px rgba(168, 85, 247, 0.5)',
                    '0 0 20px rgba(0, 242, 254, 0.3)'
                  ]
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="w-40 h-40 md:w-48 md:h-48 rounded-full overflow-hidden border-4 border-neon-cyan"
              >
                <img
                  src="/profile.jpeg"
                  alt="Abdul Aziz"
                  className="w-full h-full object-cover"
                />
              </motion.div>
            </div>
          </motion.div>

          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 glassmorphic rounded-full mb-6"
          >
            <Sparkles className="w-4 h-4 text-neon-cyan" />
            <span className="text-sm">Available for Web3 Projects</span>
          </motion.div>
          
          {/* Main Heading with Mesh Gradient */}
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold mb-6 mesh-gradient-text">
            Abdul Aziz
          </h1>
          
          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-2xl md:text-4xl text-gray-300 mb-4 font-semibold"
          >
            Blockchain Developer & Smart Contract Engineer
          </motion.p>
          
          {/* Description */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-base md:text-lg text-gray-400 max-w-3xl mx-auto mb-12 leading-relaxed"
          >
            Highly aspiring Blockchain Developer with strong foundation in Web3, smart contracts, and decentralized applications. 
            Experienced in Solidity, Hardhat, React.js, and building full-stack DApps on Ethereum and Algorand blockchains.
          </motion.p>
          
          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="flex flex-wrap items-center justify-center gap-4 mb-12"
          >
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-gradient-to-r from-neon-cyan to-neon-violet rounded-lg font-semibold text-black animate-float hover:shadow-2xl transition-all duration-300 flex items-center gap-2"
            >
              Get In Touch
              <ArrowRight className="w-5 h-5" />
            </motion.a>
            
            <motion.button
              onClick={async () => {
                // Try to get the CV from localStorage first
                const personalInfo = localStorage.getItem('personalInfo')
                if (personalInfo) {
                  const info = JSON.parse(personalInfo)
                  if (info.cvFile) {
                    // If CV is stored in localStorage, download it
                    const link = document.createElement('a')
                    link.href = info.cvFile
                    link.download = 'Abdul_Aziz_CV.pdf'
                    document.body.appendChild(link)
                    link.click()
                    document.body.removeChild(link)
                    return
                  }
                }
                
                // Check if CV file exists in public folder
                try {
                  const response = await fetch('/Abdul_Aziz_CV.pdf', { method: 'HEAD' })
                  if (response.ok) {
                    // File exists, download it
                    const link = document.createElement('a')
                    link.href = '/Abdul_Aziz_CV.pdf'
                    link.download = 'Abdul_Aziz_CV.pdf'
                    document.body.appendChild(link)
                    link.click()
                    document.body.removeChild(link)
                  } else {
                    // File doesn't exist
                    alert('CV not available. Please upload your CV through the Admin Panel first.')
                  }
                } catch (error) {
                  alert('CV not available. Please upload your CV through the Admin Panel first.')
                }
              }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-gradient-to-r from-neon-cyan to-neon-violet rounded-lg font-semibold text-black animate-float hover:shadow-2xl transition-all duration-300 flex items-center gap-2"
            >
              <Download className="w-5 h-5" />
              Download CV
            </motion.button>
          </motion.div>
          
          
          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="flex justify-center gap-6"
          >
            <motion.a
              href="https://github.com/aziz09092003"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1, y: -5 }}
              className="p-4 glassmorphic rounded-full hover:neon-glow-cyan transition-all duration-300"
            >
              <Github className="w-6 h-6" />
            </motion.a>
            <motion.a
              href="https://www.linkedin.com/in/abdul-aziz-657509287"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1, y: -5 }}
              className="p-4 glassmorphic rounded-full hover:neon-glow-cyan transition-all duration-300"
            >
              <Linkedin className="w-6 h-6" />
            </motion.a>
            <motion.a
              href="mailto:aziz09092003@gmail.com"
              whileHover={{ scale: 1.1, y: -5 }}
              className="p-4 glassmorphic rounded-full hover:neon-glow-cyan transition-all duration-300"
            >
              <Mail className="w-6 h-6" />
            </motion.a>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.0, duration: 0.8 }}
            className="grid grid-cols-3 gap-8 mt-16 mb-20 max-w-3xl mx-auto"
          >
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold mesh-gradient-text">8+</div>
              <div className="text-sm text-gray-400 mt-2">Projects</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold mesh-gradient-text">3</div>
              <div className="text-sm text-gray-400 mt-2">Internships</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold mesh-gradient-text">5+</div>
              <div className="text-sm text-gray-400 mt-2">Certifications</div>
            </div>
          </motion.div>
        </motion.div>
      </div>
      
      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20"
      >
        <motion.a
          href="#about"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="w-6 h-10 border-2 border-neon-cyan rounded-full flex justify-center cursor-pointer hover:border-neon-violet transition-colors"
        >
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-1.5 h-1.5 bg-neon-cyan rounded-full mt-2"
          />
        </motion.a>
      </motion.div>
    </section>
  )
}
