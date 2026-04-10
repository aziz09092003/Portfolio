'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { Mail, MapPin, Phone, X, CheckCircle, AlertCircle } from 'lucide-react'
import { useState } from 'react'

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showDialog, setShowDialog] = useState(false)
  const [dialogType, setDialogType] = useState<'success' | 'error'>('success')
  const [errors, setErrors] = useState({ name: '', email: '', message: '' })

  const validateForm = () => {
    const newErrors = { name: '', email: '', message: '' }
    let isValid = true

    // Name validation
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required'
      isValid = false
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters'
      isValid = false
    }

    // Email validation
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
      isValid = false
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address'
      isValid = false
    }

    // Message validation
    if (!formData.message.trim()) {
      newErrors.message = 'Message is required'
      isValid = false
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters'
      isValid = false
    }

    setErrors(newErrors)
    return isValid
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    // Clear previous errors
    setErrors({ name: '', email: '', message: '' })

    // Validate form
    if (!validateForm()) {
      return
    }

    setIsSubmitting(true)
    
    try {
      // EmailJS configuration
      const serviceId = 'service_64jhgck'
      const templateId = 'template_3sf4h28'
      const publicKey = 'pLUmPfN_DC4XVWAaP'

      const templateParams = {
        from_name: formData.name,
        from_email: formData.email,
        message: formData.message,
        to_name: 'Abdul Aziz',
        reply_to: formData.email
      }

      const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          service_id: serviceId,
          template_id: templateId,
          user_id: publicKey,
          template_params: templateParams
        })
      })

      if (response.ok) {
        setDialogType('success')
        setShowDialog(true)
        setFormData({ name: '', email: '', message: '' })
      } else {
        setDialogType('error')
        setShowDialog(true)
      }
    } catch (error) {
      setDialogType('error')
      setShowDialog(true)
    } finally {
      setIsSubmitting(false)
    }
  }

  const closeDialog = () => {
    setShowDialog(false)
  }

  return (
    <section id="contact" className="py-16 sm:py-20 px-4 relative">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8 sm:mb-12"
        >
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-3 sm:mb-4 mesh-gradient-text">
            Get In Touch
          </h2>
          <p className="text-gray-400 text-base sm:text-lg px-4">
            Let's build the future of Web3 together
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="glassmorphic rounded-xl sm:rounded-2xl p-6 sm:p-8 md:p-12"
        >
          <div className="grid md:grid-cols-2 gap-6 sm:gap-8 mb-6 sm:mb-8">
            <div className="space-y-4 sm:space-y-6">
              <div className="flex items-center gap-3 sm:gap-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gradient-to-br from-neon-cyan to-neon-violet flex items-center justify-center flex-shrink-0">
                  <Mail className="w-5 h-5 sm:w-6 sm:h-6 text-black" />
                </div>
                <div className="min-w-0">
                  <div className="text-gray-400 text-xs sm:text-sm">Email</div>
                  <div className="font-semibold text-sm sm:text-base break-all">aziz09092003@gmail.com</div>
                </div>
              </div>
              
              <div className="flex items-center gap-3 sm:gap-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gradient-to-br from-neon-cyan to-neon-violet flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5 sm:w-6 sm:h-6 text-black" />
                </div>
                <div>
                  <div className="text-gray-400 text-xs sm:text-sm">Phone</div>
                  <div className="font-semibold text-sm sm:text-base">+92 0318-6485186</div>
                </div>
              </div>
              
              <div className="flex items-center gap-3 sm:gap-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gradient-to-br from-neon-cyan to-neon-violet flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 sm:w-6 sm:h-6 text-black" />
                </div>
                <div>
                  <div className="text-gray-400 text-xs sm:text-sm">Location</div>
                  <div className="font-semibold text-sm sm:text-base">Lahore, Pakistan</div>
                </div>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4">
              <div>
                <input
                  type="text"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={(e) => {
                    setFormData({ ...formData, name: e.target.value })
                    if (errors.name) setErrors({ ...errors, name: '' })
                  }}
                  className={`w-full px-3 py-2.5 sm:px-4 sm:py-3 text-sm sm:text-base bg-white/5 border ${errors.name ? 'border-red-500' : 'border-white/10'} rounded-lg focus:border-neon-cyan focus:outline-none transition-colors`}
                />
                {errors.name && (
                  <motion.p
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-red-400 text-xs sm:text-sm mt-1"
                  >
                    {errors.name}
                  </motion.p>
                )}
              </div>

              <div>
                <input
                  type="email"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={(e) => {
                    setFormData({ ...formData, email: e.target.value })
                    if (errors.email) setErrors({ ...errors, email: '' })
                  }}
                  className={`w-full px-3 py-2.5 sm:px-4 sm:py-3 text-sm sm:text-base bg-white/5 border ${errors.email ? 'border-red-500' : 'border-white/10'} rounded-lg focus:border-neon-cyan focus:outline-none transition-colors`}
                />
                {errors.email && (
                  <motion.p
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-red-400 text-xs sm:text-sm mt-1"
                  >
                    {errors.email}
                  </motion.p>
                )}
              </div>

              <div>
                <textarea
                  placeholder="Your Message (minimum 10 characters)"
                  rows={4}
                  value={formData.message}
                  onChange={(e) => {
                    setFormData({ ...formData, message: e.target.value })
                    if (errors.message) setErrors({ ...errors, message: '' })
                  }}
                  className={`w-full px-3 py-2.5 sm:px-4 sm:py-3 text-sm sm:text-base bg-white/5 border ${errors.message ? 'border-red-500' : 'border-white/10'} rounded-lg focus:border-neon-cyan focus:outline-none transition-colors resize-none`}
                />
                {errors.message && (
                  <motion.p
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-red-400 text-xs sm:text-sm mt-1"
                  >
                    {errors.message}
                  </motion.p>
                )}
              </div>

              <motion.button
                type="submit"
                disabled={isSubmitting}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full px-5 py-2.5 sm:px-6 sm:py-3 text-sm sm:text-base bg-gradient-to-r from-neon-cyan to-neon-violet rounded-lg font-semibold text-black hover:shadow-2xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </motion.button>
            </form>
          </div>
        </motion.div>

        {/* Success/Error Dialog */}
        <AnimatePresence>
          {showDialog && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
              onClick={closeDialog}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="glassmorphic rounded-2xl p-8 max-w-md w-full relative"
              >
                {/* Close Button */}
                <button
                  onClick={closeDialog}
                  className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>

                {/* Dialog Content */}
                <div className="text-center">
                  {dialogType === 'success' ? (
                    <>
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.2, type: "spring" }}
                        className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center"
                      >
                        <CheckCircle className="w-12 h-12 text-white" />
                      </motion.div>
                      <h3 className="text-2xl font-bold mb-4 mesh-gradient-text">
                        Thank You!
                      </h3>
                      <p className="text-gray-300 mb-6">
                        Your message has been sent successfully. I'll get back to you shortly.
                      </p>
                    </>
                  ) : (
                    <>
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.2, type: "spring" }}
                        className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-red-500 to-pink-500 flex items-center justify-center"
                      >
                        <AlertCircle className="w-12 h-12 text-white" />
                      </motion.div>
                      <h3 className="text-2xl font-bold mb-4 text-red-400">
                        Oops!
                      </h3>
                      <p className="text-gray-300 mb-6">
                        Something went wrong. Please try again later.
                      </p>
                    </>
                  )}
                  
                  <motion.button
                    onClick={closeDialog}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-8 py-3 bg-gradient-to-r from-neon-cyan to-neon-violet rounded-lg font-semibold text-black hover:shadow-2xl transition-all duration-300"
                  >
                    Close
                  </motion.button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
