'use client'

import { motion } from 'framer-motion'
import { Github, Linkedin, Mail, Download, ArrowRight, Sparkles } from 'lucide-react'

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16 sm:pt-20 px-4">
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
        className="absolute top-20 left-10 w-48 h-48 sm:w-64 sm:h-64 md:w-96 md:h-96 bg-neon-cyan rounded-full filter blur-[80px] sm:blur-[100px] md:blur-[120px]"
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
        className="absolute bottom-20 right-10 w-48 h-48 sm:w-64 sm:h-64 md:w-96 md:h-96 bg-neon-violet rounded-full filter blur-[80px] sm:blur-[100px] md:blur-[120px]"
      />
      
      {/* Content */}
      <div className="relative z-10 text-center max-w-6xl mx-auto w-full">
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
            className="mb-6 sm:mb-8 flex justify-center"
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
                className="w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48 rounded-full overflow-hidden border-4 border-neon-cyan"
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
            className="inline-flex items-center gap-2 px-3 py-2 sm:px-4 sm:py-2 glassmorphic rounded-full mb-4 sm:mb-6"
          >
            <Sparkles className="w-3 h-3 sm:w-4 sm:h-4 text-neon-cyan" />
            <span className="text-xs sm:text-sm">Available for Web3 Projects</span>
          </motion.div>
          
          {/* Main Heading with Mesh Gradient */}
          <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl xl:text-9xl font-bold mb-4 sm:mb-6 mesh-gradient-text px-2">
            Abdul Aziz
          </h1>
          
          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-lg sm:text-xl md:text-3xl lg:text-4xl text-gray-300 mb-3 sm:mb-4 font-semibold px-2"
          >
            Blockchain Developer & Smart Contract Engineer
          </motion.p>
          
          {/* Description */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-sm sm:text-base md:text-lg text-gray-400 max-w-3xl mx-auto mb-8 sm:mb-12 leading-relaxed px-4"
          >
            Highly aspiring Blockchain Developer with strong foundation in Web3, smart contracts, and decentralized applications. 
            Experienced in Solidity, Hardhat, React.js, and building full-stack DApps on Ethereum and Algorand blockchains.
          </motion.p>
          
          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8 sm:mb-12 px-4"
          >
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-neon-cyan to-neon-violet rounded-lg font-semibold text-black animate-float hover:shadow-2xl transition-all duration-300 flex items-center justify-center gap-2 text-sm sm:text-base"
            >
              Get In Touch
              <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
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
              className="w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-neon-cyan to-neon-violet rounded-lg font-semibold text-black animate-float hover:shadow-2xl transition-all duration-300 flex items-center justify-center gap-2 text-sm sm:text-base"
            >
              <Download className="w-4 h-4 sm:w-5 sm:h-5" />
              Download CV
            </motion.button>
          </motion.div>
          
          
          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="flex justify-center gap-4 sm:gap-6 px-4"
          >
            <motion.a
              href="https://github.com/aziz09092003"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1, y: -5 }}
              className="p-3 sm:p-4 glassmorphic rounded-full hover:neon-glow-cyan transition-all duration-300"
            >
              <Github className="w-5 h-5 sm:w-6 sm:h-6" />
            </motion.a>
            <motion.a
              href="https://www.linkedin.com/in/abdul-aziz-657509287"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1, y: -5 }}
              className="p-3 sm:p-4 glassmorphic rounded-full hover:neon-glow-cyan transition-all duration-300"
            >
              <Linkedin className="w-5 h-5 sm:w-6 sm:h-6" />
            </motion.a>
            <motion.a
              href="mailto:aziz09092003@gmail.com"
              whileHover={{ scale: 1.1, y: -5 }}
              className="p-3 sm:p-4 glassmorphic rounded-full hover:neon-glow-cyan transition-all duration-300"
            >
              <Mail className="w-5 h-5 sm:w-6 sm:h-6" />
            </motion.a>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.0, duration: 0.8 }}
            className="grid grid-cols-3 gap-4 sm:gap-8 mt-12 sm:mt-16 mb-16 sm:mb-20 max-w-3xl mx-auto px-4"
          >
            <div className="text-center">
              <div className="text-2xl sm:text-3xl md:text-4xl font-bold mesh-gradient-text">8+</div>
              <div className="text-xs sm:text-sm text-gray-400 mt-1 sm:mt-2">Projects</div>
            </div>
            <div className="text-center">
              <div className="text-2xl sm:text-3xl md:text-4xl font-bold mesh-gradient-text">3</div>
              <div className="text-xs sm:text-sm text-gray-400 mt-1 sm:mt-2">Internships</div>
            </div>
            <div className="text-center">
              <div className="text-2xl sm:text-3xl md:text-4xl font-bold mesh-gradient-text">5+</div>
              <div className="text-xs sm:text-sm text-gray-400 mt-1 sm:mt-2">Certifications</div>
            </div>
          </motion.div>
        </motion.div>
      </div>
      
      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-6 sm:bottom-8 left-1/2 transform -translate-x-1/2 z-20"
      >
        <motion.a
          href="#about"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="w-5 h-8 sm:w-6 sm:h-10 border-2 border-neon-cyan rounded-full flex justify-center cursor-pointer hover:border-neon-violet transition-colors"
        >
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-1 h-1 sm:w-1.5 sm:h-1.5 bg-neon-cyan rounded-full mt-2"
          />
        </motion.a>
      </motion.div>
    </section>
  )
}
