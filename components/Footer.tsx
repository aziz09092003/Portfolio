'use client'

import { motion } from 'framer-motion'

export default function Footer() {
  return (
    <footer className="py-8 px-4 border-t border-white/10">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="text-gray-400 text-sm">
            © 2026 Abdul Aziz. All rights reserved.
          </p>
          <p className="text-gray-500 text-xs mt-2">
            Powered by Web3 & Blockchain Technology
          </p>
        </motion.div>
      </div>
    </footer>
  )
}
