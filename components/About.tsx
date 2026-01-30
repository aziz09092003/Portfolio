'use client'

import { motion } from 'framer-motion'

export default function About() {
  return (
    <section id="about" className="py-20 px-4 relative">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glassmorphic rounded-2xl p-8 md:p-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 mesh-gradient-text">
            About Me
          </h2>
          <div className="space-y-4 text-gray-300 leading-relaxed">
            <p>
              Hey! I'm <span className="text-neon-cyan font-semibold">Abdul Aziz</span>, a highly aspiring Blockchain Developer currently pursuing BS Software Engineering at UET Lahore. I have a strong foundation in Web3, smart contracts, and decentralized applications with hands-on experience in Solidity, Hardhat, and full-stack DApp development.
            </p>
            <p>
              My blockchain journey includes completing the Algorand Fellowship Program, Frontend Development Internship at DeveloperHub.co, and Algorand Foundation Master Classes. I've developed projects ranging from donation transparency platforms on Algorand to decentralized voting systems on Ethereum, showcasing my ability to build secure and transparent blockchain solutions.
            </p>
            <p>
              I'm proficient in EVM-compatible blockchains (Ethereum, Polygon) and Algorand architecture, with expertise in React.js, Node.js, Web3.js, and Ethers.js. When I'm not coding, I'm exploring new blockchain technologies, contributing to Web3 communities, and continuously expanding my knowledge in this rapidly evolving space. I'm eager to contribute to real-world blockchain projects and grow with innovative Web3 teams.
            </p>
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="flex flex-wrap gap-3 mt-8"
            >
              {['Solidity', 'Ethereum', 'Algorand', 'Smart Contracts', 'Web3.js', 'React.js'].map((tag, index) => (
                <motion.span
                  key={tag}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                  whileHover={{ scale: 1.1 }}
                  className="px-4 py-2 glassmorphic rounded-full text-sm font-semibold text-neon-cyan border border-neon-cyan/30 hover:neon-glow-cyan transition-all"
                >
                  {tag}
                </motion.span>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
