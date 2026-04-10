'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Settings, 
  Plus, 
  Trash2, 
  Edit, 
  Save,
  X,
  User,
  Briefcase,
  Code,
  Rocket,
  MessageSquare,
  FileText,
  LogOut
} from 'lucide-react'

type Section = 'skills' | 'projects' | 'services' | 'experience' | 'testimonials' | 'personal'

export default function AdminDashboard() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [password, setPassword] = useState('')
  const [activeSection, setActiveSection] = useState<Section>('personal')
  const [editMode, setEditMode] = useState(false)
  const [selectedItem, setSelectedItem] = useState<any>(null)

  // Check authentication
  useEffect(() => {
    const auth = localStorage.getItem('adminAuth')
    setIsAuthenticated(auth === 'true')
  }, [])

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    // Simple password check (in production, use proper authentication)
    if (password === 'aziz09092003') {
      localStorage.setItem('adminAuth', 'true')
      setIsAuthenticated(true)
    } else {
      alert('Invalid password!')
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('adminAuth')
    // Redirect immediately without updating state
    window.location.href = '/'
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glassmorphic rounded-2xl p-8 max-w-md w-full"
        >
          <div className="text-center mb-8">
            <Settings className="w-16 h-16 mx-auto mb-4 text-neon-cyan" />
            <h1 className="text-3xl font-bold mesh-gradient-text mb-2">Admin Panel</h1>
            <p className="text-gray-400">Enter password to access dashboard</p>
          </div>
          
          <form onSubmit={handleLogin}>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter admin password"
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:border-neon-cyan focus:outline-none mb-4"
            />
            <button
              type="submit"
              className="w-full px-6 py-3 bg-gradient-to-r from-neon-cyan to-neon-violet rounded-lg font-semibold text-black hover:shadow-2xl transition-all duration-300 mb-3"
            >
              Login
            </button>
          </form>
          
          <button
            onClick={() => window.location.href = '/'}
            className="w-full px-6 py-3 glassmorphic rounded-lg font-semibold hover:neon-glow-cyan transition-all duration-300"
          >
            Back to Home
          </button>
        </motion.div>
      </div>
    )
  }

  const sections = [
    { id: 'personal' as Section, icon: User, label: 'Personal Info' },
    { id: 'skills' as Section, icon: Code, label: 'Skills' },
    { id: 'projects' as Section, icon: Rocket, label: 'Projects' },
    { id: 'services' as Section, icon: Briefcase, label: 'Services' },
    { id: 'experience' as Section, icon: FileText, label: 'Experience' },
    { id: 'testimonials' as Section, icon: MessageSquare, label: 'Testimonials' }
  ]

  return (
    <div className="min-h-screen bg-black">
      {/* Header */}
      <div className="border-b border-white/10 bg-black/50 backdrop-blur-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Settings className="w-8 h-8 text-neon-cyan" />
            <h1 className="text-2xl font-bold mesh-gradient-text">Admin Dashboard</h1>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-4 py-2 glassmorphic rounded-lg hover:neon-glow-cyan transition-all"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </button>
        </div>
      </div>

      <div className="flex">
        {/* Sidebar */}
        <div className="w-64 border-r border-white/10 min-h-screen p-4">
          <nav className="space-y-2">
            {sections.map((section) => {
              const Icon = section.icon
              return (
                <button
                  key={section.id}
                  onClick={() => setActiveSection(section.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                    activeSection === section.id
                      ? 'bg-gradient-to-r from-neon-cyan/20 to-neon-violet/20 border border-neon-cyan/30'
                      : 'glassmorphic hover:neon-glow-cyan'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span>{section.label}</span>
                </button>
              )
            })}
          </nav>
        </div>

        {/* Main Content */}
        <div className="flex-1 p-8">
          <div className="max-w-5xl mx-auto">
            {activeSection === 'personal' && <PersonalInfoEditor />}
            {activeSection === 'skills' && <SkillsEditor />}
            {activeSection === 'projects' && <ProjectsEditor />}
            {activeSection === 'services' && <ServicesEditor />}
            {activeSection === 'experience' && <ExperienceEditor />}
            {activeSection === 'testimonials' && <TestimonialsEditor />}
          </div>
        </div>
      </div>
    </div>
  )
}

// Personal Info Editor Component
function PersonalInfoEditor() {
  const [info, setInfo] = useState({
    name: 'Abdul Aziz',
    title: 'Blockchain Developer & Smart Contract Engineer',
    description: 'Highly aspiring Blockchain Developer with strong foundation in Web3, smart contracts, and decentralized applications. Experienced in Solidity, Hardhat, React.js, and building full-stack DApps.',
    email: 'aziz09092003@gmail.com',
    phone: '+92 0318-6485186',
    location: 'Lahore, Pakistan',
    github: 'https://github.com/aziz09092003',
    linkedin: 'https://www.linkedin.com/in/abdul-aziz-657509287',
    cvFile: '',
    cvFileName: ''
  })

  useEffect(() => {
    const saved = localStorage.getItem('personalInfo')
    if (saved) {
      const parsedInfo = JSON.parse(saved)
      setInfo(parsedInfo)
    }
  }, [])

  const handleSave = () => {
    localStorage.setItem('personalInfo', JSON.stringify(info))
    alert('Personal info and CV saved successfully!')
  }

  const handleCVUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      if (file.type !== 'application/pdf') {
        alert('Please upload a PDF file only')
        return
      }
      if (file.size > 5 * 1024 * 1024) { // 5MB limit
        alert('File size should be less than 5MB')
        return
      }
      const reader = new FileReader()
      reader.onload = (e) => {
        setInfo({ 
          ...info, 
          cvFile: e.target?.result as string,
          cvFileName: file.name
        })
      }
      reader.readAsDataURL(file)
    }
  }

  const handleRemoveCV = () => {
    setInfo({ ...info, cvFile: '', cvFileName: '' })
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-3xl font-bold mesh-gradient-text">Personal Information</h2>
        <button
          onClick={handleSave}
          className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-neon-cyan to-neon-violet rounded-lg font-semibold text-black"
        >
          <Save className="w-4 h-4" />
          Save Changes
        </button>
      </div>

      <div className="glassmorphic rounded-2xl p-6 space-y-4">
        <div>
          <label className="block text-sm font-semibold mb-2">Full Name</label>
          <input
            type="text"
            value={info.name}
            onChange={(e) => setInfo({ ...info, name: e.target.value })}
            className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:border-neon-cyan focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold mb-2">Professional Title</label>
          <input
            type="text"
            value={info.title}
            onChange={(e) => setInfo({ ...info, title: e.target.value })}
            className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:border-neon-cyan focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold mb-2">Description</label>
          <textarea
            value={info.description}
            onChange={(e) => setInfo({ ...info, description: e.target.value })}
            rows={4}
            className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:border-neon-cyan focus:outline-none resize-none"
          />
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold mb-2">Email</label>
            <input
              type="email"
              value={info.email}
              onChange={(e) => setInfo({ ...info, email: e.target.value })}
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:border-neon-cyan focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">Phone</label>
            <input
              type="tel"
              value={info.phone}
              onChange={(e) => setInfo({ ...info, phone: e.target.value })}
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:border-neon-cyan focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">Location</label>
            <input
              type="text"
              value={info.location}
              onChange={(e) => setInfo({ ...info, location: e.target.value })}
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:border-neon-cyan focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">Upload CV (PDF - Max 5MB)</label>
            <input
              type="file"
              accept=".pdf"
              onChange={handleCVUpload}
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:border-neon-cyan focus:outline-none file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-neon-cyan file:text-black hover:file:bg-neon-cyan/80"
            />
            {info.cvFile && (
              <div className="mt-2 flex items-center justify-between px-4 py-2 bg-green-500/10 border border-green-500/20 rounded-lg">
                <span className="text-sm text-green-400">✓ {info.cvFileName || 'CV uploaded successfully'}</span>
                <button
                  onClick={handleRemoveCV}
                  className="text-red-400 hover:text-red-300 text-sm underline"
                >
                  Remove
                </button>
              </div>
            )}
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">GitHub URL</label>
            <input
              type="url"
              value={info.github}
              onChange={(e) => setInfo({ ...info, github: e.target.value })}
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:border-neon-cyan focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">LinkedIn URL</label>
            <input
              type="url"
              value={info.linkedin}
              onChange={(e) => setInfo({ ...info, linkedin: e.target.value })}
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:border-neon-cyan focus:outline-none"
            />
          </div>
        </div>
      </div>
    </div>
  )
}

// Skills Editor Component
function SkillsEditor() {
  const [skills, setSkills] = useState<any[]>([])
  const [showForm, setShowForm] = useState(false)
  const [editingSkill, setEditingSkill] = useState<any>(null)

  useEffect(() => {
    const saved = localStorage.getItem('skills')
    if (saved) {
      setSkills(JSON.parse(saved))
    }
  }, [])

  const handleSave = (skill: any) => {
    let updatedSkills
    if (editingSkill) {
      updatedSkills = skills.map(s => s.id === skill.id ? skill : s)
    } else {
      skill.id = Date.now()
      updatedSkills = [...skills, skill]
    }
    setSkills(updatedSkills)
    localStorage.setItem('skills', JSON.stringify(updatedSkills))
    setShowForm(false)
    setEditingSkill(null)
  }

  const handleDelete = (id: number) => {
    const updatedSkills = skills.filter(s => s.id !== id)
    setSkills(updatedSkills)
    localStorage.setItem('skills', JSON.stringify(updatedSkills))
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-3xl font-bold mesh-gradient-text">Skills Management</h2>
        <button
          onClick={() => setShowForm(true)}
          className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-neon-cyan to-neon-violet rounded-lg font-semibold text-black"
        >
          <Plus className="w-4 h-4" />
          Add Skill
        </button>
      </div>

      {/* Skills Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        {skills.map((skill) => (
          <div key={skill.id} className="glassmorphic rounded-lg p-4">
            <div className="flex items-start justify-between mb-2">
              <h3 className="font-semibold">{skill.name}</h3>
              <div className="flex gap-2">
                <button
                  onClick={() => {
                    setEditingSkill(skill)
                    setShowForm(true)
                  }}
                  className="p-1 hover:text-neon-cyan transition-colors"
                >
                  <Edit className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleDelete(skill.id)}
                  className="p-1 hover:text-red-500 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
            <p className="text-sm text-gray-400">Level: {skill.level}%</p>
          </div>
        ))}
      </div>

      {/* Add/Edit Form */}
      <AnimatePresence>
        {showForm && (
          <SkillForm
            skill={editingSkill}
            onSave={handleSave}
            onCancel={() => {
              setShowForm(false)
              setEditingSkill(null)
            }}
          />
        )}
      </AnimatePresence>
    </div>
  )
}

function SkillForm({ skill, onSave, onCancel }: any) {
  const [formData, setFormData] = useState(skill || { name: '', level: 50, icon: 'Code2' })

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50"
      onClick={onCancel}
    >
      <motion.div
        initial={{ scale: 0.9 }}
        animate={{ scale: 1 }}
        exit={{ scale: 0.9 }}
        className="glassmorphic rounded-2xl p-6 max-w-md w-full"
        onClick={(e) => e.stopPropagation()}
      >
        <h3 className="text-2xl font-bold mb-4">{skill ? 'Edit' : 'Add'} Skill</h3>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold mb-2">Skill Name</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:border-neon-cyan focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">Level (0-100)</label>
            <input
              type="number"
              min="0"
              max="100"
              value={formData.level}
              onChange={(e) => setFormData({ ...formData, level: parseInt(e.target.value) })}
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:border-neon-cyan focus:outline-none"
            />
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => onSave(formData)}
              className="flex-1 px-6 py-3 bg-gradient-to-r from-neon-cyan to-neon-violet rounded-lg font-semibold text-black"
            >
              Save
            </button>
            <button
              onClick={onCancel}
              className="px-6 py-3 glassmorphic rounded-lg"
            >
              Cancel
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

// Projects Editor Component
function ProjectsEditor() {
  const [projects, setProjects] = useState<any[]>([])
  const [showForm, setShowForm] = useState(false)
  const [editingProject, setEditingProject] = useState<any>(null)

  useEffect(() => {
    const saved = localStorage.getItem('projects')
    if (saved) setProjects(JSON.parse(saved))
  }, [])

  const handleSave = (project: any) => {
    let updatedProjects
    if (editingProject) {
      updatedProjects = projects.map(p => p.id === project.id ? project : p)
    } else {
      project.id = Date.now()
      updatedProjects = [...projects, project]
    }
    setProjects(updatedProjects)
    localStorage.setItem('projects', JSON.stringify(updatedProjects))
    setShowForm(false)
    setEditingProject(null)
  }

  const handleDelete = (id: number) => {
    const updatedProjects = projects.filter(p => p.id !== id)
    setProjects(updatedProjects)
    localStorage.setItem('projects', JSON.stringify(updatedProjects))
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-3xl font-bold mesh-gradient-text">Projects Management</h2>
        <button
          onClick={() => setShowForm(true)}
          className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-neon-cyan to-neon-violet rounded-lg font-semibold text-black"
        >
          <Plus className="w-4 h-4" />
          Add Project
        </button>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {projects.map((project) => (
          <div key={project.id} className="glassmorphic rounded-lg p-4">
            <div className="flex items-start justify-between mb-2">
              <h3 className="font-semibold">{project.title}</h3>
              <div className="flex gap-2">
                <button
                  onClick={() => { setEditingProject(project); setShowForm(true) }}
                  className="p-1 hover:text-neon-cyan transition-colors"
                >
                  <Edit className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleDelete(project.id)}
                  className="p-1 hover:text-red-500 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
            <p className="text-sm text-gray-400 mb-2">{project.description}</p>
            <div className="flex flex-wrap gap-1">
              {project.tech?.map((t: string, i: number) => (
                <span key={i} className="text-xs px-2 py-1 bg-white/10 rounded">{t}</span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <AnimatePresence>
        {showForm && (
          <ProjectForm
            project={editingProject}
            onSave={handleSave}
            onCancel={() => { setShowForm(false); setEditingProject(null) }}
          />
        )}
      </AnimatePresence>
    </div>
  )
}

function ProjectForm({ project, onSave, onCancel }: any) {
  const [formData, setFormData] = useState(project || { 
    title: '', description: '', tech: '', link: '', icon: 'Rocket' 
  })

  const handleSubmit = () => {
    const techArray = formData.tech.split(',').map((t: string) => t.trim())
    onSave({ ...formData, tech: techArray })
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50"
      onClick={onCancel}
    >
      <motion.div
        initial={{ scale: 0.9 }}
        animate={{ scale: 1 }}
        exit={{ scale: 0.9 }}
        className="glassmorphic rounded-2xl p-6 max-w-md w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <h3 className="text-2xl font-bold mb-4">{project ? 'Edit' : 'Add'} Project</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold mb-2">Project Title</label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:border-neon-cyan focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold mb-2">Description</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows={3}
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:border-neon-cyan focus:outline-none resize-none"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold mb-2">Technologies (comma-separated)</label>
            <input
              type="text"
              value={Array.isArray(formData.tech) ? formData.tech.join(', ') : formData.tech}
              onChange={(e) => setFormData({ ...formData, tech: e.target.value })}
              placeholder="Solidity, React, Web3.js"
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:border-neon-cyan focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold mb-2">Project Link</label>
            <input
              type="url"
              value={formData.link}
              onChange={(e) => setFormData({ ...formData, link: e.target.value })}
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:border-neon-cyan focus:outline-none"
            />
          </div>
          <div className="flex gap-3">
            <button
              onClick={handleSubmit}
              className="flex-1 px-6 py-3 bg-gradient-to-r from-neon-cyan to-neon-violet rounded-lg font-semibold text-black"
            >
              Save
            </button>
            <button
              onClick={onCancel}
              className="px-6 py-3 glassmorphic rounded-lg"
            >
              Cancel
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

// Services Editor
function ServicesEditor() {
  const [services, setServices] = useState<any[]>([])
  const [showForm, setShowForm] = useState(false)
  const [editingService, setEditingService] = useState<any>(null)

  useEffect(() => {
    const saved = localStorage.getItem('services')
    if (saved) setServices(JSON.parse(saved))
  }, [])

  const handleSave = (service: any) => {
    let updatedServices
    if (editingService) {
      updatedServices = services.map(s => s.id === service.id ? service : s)
    } else {
      service.id = Date.now()
      updatedServices = [...services, service]
    }
    setServices(updatedServices)
    localStorage.setItem('services', JSON.stringify(updatedServices))
    setShowForm(false)
    setEditingService(null)
  }

  const handleDelete = (id: number) => {
    const updatedServices = services.filter(s => s.id !== id)
    setServices(updatedServices)
    localStorage.setItem('services', JSON.stringify(updatedServices))
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-3xl font-bold mesh-gradient-text">Services Management</h2>
        <button
          onClick={() => setShowForm(true)}
          className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-neon-cyan to-neon-violet rounded-lg font-semibold text-black"
        >
          <Plus className="w-4 h-4" />
          Add Service
        </button>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {services.map((service) => (
          <div key={service.id} className="glassmorphic rounded-lg p-4">
            <div className="flex items-start justify-between mb-2">
              <h3 className="font-semibold">{service.title}</h3>
              <div className="flex gap-2">
                <button
                  onClick={() => { setEditingService(service); setShowForm(true) }}
                  className="p-1 hover:text-neon-cyan transition-colors"
                >
                  <Edit className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleDelete(service.id)}
                  className="p-1 hover:text-red-500 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
            <p className="text-sm text-gray-400">{service.description}</p>
          </div>
        ))}
      </div>

      <AnimatePresence>
        {showForm && (
          <ServiceForm
            service={editingService}
            onSave={handleSave}
            onCancel={() => { setShowForm(false); setEditingService(null) }}
          />
        )}
      </AnimatePresence>
    </div>
  )
}

function ServiceForm({ service, onSave, onCancel }: any) {
  const [formData, setFormData] = useState(service || { 
    title: '', description: '', features: '' 
  })

  const handleSubmit = () => {
    const featuresArray = formData.features.split(',').map((f: string) => f.trim())
    onSave({ ...formData, features: featuresArray })
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50"
      onClick={onCancel}
    >
      <motion.div
        initial={{ scale: 0.9 }}
        animate={{ scale: 1 }}
        exit={{ scale: 0.9 }}
        className="glassmorphic rounded-2xl p-6 max-w-md w-full"
        onClick={(e) => e.stopPropagation()}
      >
        <h3 className="text-2xl font-bold mb-4">{service ? 'Edit' : 'Add'} Service</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold mb-2">Service Title</label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:border-neon-cyan focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold mb-2">Description</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows={3}
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:border-neon-cyan focus:outline-none resize-none"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold mb-2">Features (comma-separated)</label>
            <textarea
              value={Array.isArray(formData.features) ? formData.features.join(', ') : formData.features}
              onChange={(e) => setFormData({ ...formData, features: e.target.value })}
              rows={3}
              placeholder="Feature 1, Feature 2, Feature 3"
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:border-neon-cyan focus:outline-none resize-none"
            />
          </div>
          <div className="flex gap-3">
            <button
              onClick={handleSubmit}
              className="flex-1 px-6 py-3 bg-gradient-to-r from-neon-cyan to-neon-violet rounded-lg font-semibold text-black"
            >
              Save
            </button>
            <button
              onClick={onCancel}
              className="px-6 py-3 glassmorphic rounded-lg"
            >
              Cancel
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

// Experience Editor
function ExperienceEditor() {
  const [experiences, setExperiences] = useState<any[]>([])
  const [showForm, setShowForm] = useState(false)
  const [editingExp, setEditingExp] = useState<any>(null)

  useEffect(() => {
    const saved = localStorage.getItem('experiences')
    if (saved) setExperiences(JSON.parse(saved))
  }, [])

  const handleSave = (exp: any) => {
    let updatedExps
    if (editingExp) {
      updatedExps = experiences.map(e => e.id === exp.id ? exp : e)
    } else {
      exp.id = Date.now()
      updatedExps = [...experiences, exp]
    }
    setExperiences(updatedExps)
    localStorage.setItem('experiences', JSON.stringify(updatedExps))
    setShowForm(false)
    setEditingExp(null)
  }

  const handleDelete = (id: number) => {
    const updatedExps = experiences.filter(e => e.id !== id)
    setExperiences(updatedExps)
    localStorage.setItem('experiences', JSON.stringify(updatedExps))
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-3xl font-bold mesh-gradient-text">Experience Management</h2>
        <button
          onClick={() => setShowForm(true)}
          className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-neon-cyan to-neon-violet rounded-lg font-semibold text-black"
        >
          <Plus className="w-4 h-4" />
          Add Experience
        </button>
      </div>

      <div className="space-y-4">
        {experiences.map((exp) => (
          <div key={exp.id} className="glassmorphic rounded-lg p-4">
            <div className="flex items-start justify-between mb-2">
              <div>
                <h3 className="font-semibold">{exp.title}</h3>
                <p className="text-sm text-neon-cyan">{exp.company}</p>
                <p className="text-xs text-gray-400">{exp.period}</p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => { setEditingExp(exp); setShowForm(true) }}
                  className="p-1 hover:text-neon-cyan transition-colors"
                >
                  <Edit className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleDelete(exp.id)}
                  className="p-1 hover:text-red-500 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
            <p className="text-sm text-gray-400">{exp.description}</p>
          </div>
        ))}
      </div>

      <AnimatePresence>
        {showForm && (
          <ExperienceForm
            experience={editingExp}
            onSave={handleSave}
            onCancel={() => { setShowForm(false); setEditingExp(null) }}
          />
        )}
      </AnimatePresence>
    </div>
  )
}

function ExperienceForm({ experience, onSave, onCancel }: any) {
  const [formData, setFormData] = useState(experience || { 
    title: '', company: '', period: '', description: '', achievements: '' 
  })

  const handleSubmit = () => {
    const achievementsArray = formData.achievements.split(',').map((a: string) => a.trim())
    onSave({ ...formData, achievements: achievementsArray })
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50"
      onClick={onCancel}
    >
      <motion.div
        initial={{ scale: 0.9 }}
        animate={{ scale: 1 }}
        exit={{ scale: 0.9 }}
        className="glassmorphic rounded-2xl p-6 max-w-md w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <h3 className="text-2xl font-bold mb-4">{experience ? 'Edit' : 'Add'} Experience</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold mb-2">Job Title</label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:border-neon-cyan focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold mb-2">Company</label>
            <input
              type="text"
              value={formData.company}
              onChange={(e) => setFormData({ ...formData, company: e.target.value })}
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:border-neon-cyan focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold mb-2">Period (e.g., 2023 - Present)</label>
            <input
              type="text"
              value={formData.period}
              onChange={(e) => setFormData({ ...formData, period: e.target.value })}
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:border-neon-cyan focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold mb-2">Description</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows={3}
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:border-neon-cyan focus:outline-none resize-none"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold mb-2">Achievements (comma-separated)</label>
            <textarea
              value={Array.isArray(formData.achievements) ? formData.achievements.join(', ') : formData.achievements}
              onChange={(e) => setFormData({ ...formData, achievements: e.target.value })}
              rows={3}
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:border-neon-cyan focus:outline-none resize-none"
            />
          </div>
          <div className="flex gap-3">
            <button
              onClick={handleSubmit}
              className="flex-1 px-6 py-3 bg-gradient-to-r from-neon-cyan to-neon-violet rounded-lg font-semibold text-black"
            >
              Save
            </button>
            <button
              onClick={onCancel}
              className="px-6 py-3 glassmorphic rounded-lg"
            >
              Cancel
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

// Testimonials Editor
function TestimonialsEditor() {
  const [testimonials, setTestimonials] = useState<any[]>([])
  const [showForm, setShowForm] = useState(false)
  const [editingTest, setEditingTest] = useState<any>(null)

  useEffect(() => {
    const saved = localStorage.getItem('testimonials')
    if (saved) setTestimonials(JSON.parse(saved))
  }, [])

  const handleSave = (test: any) => {
    let updatedTests
    if (editingTest) {
      updatedTests = testimonials.map(t => t.id === test.id ? test : t)
    } else {
      test.id = Date.now()
      updatedTests = [...testimonials, test]
    }
    setTestimonials(updatedTests)
    localStorage.setItem('testimonials', JSON.stringify(updatedTests))
    setShowForm(false)
    setEditingTest(null)
  }

  const handleDelete = (id: number) => {
    const updatedTests = testimonials.filter(t => t.id !== id)
    setTestimonials(updatedTests)
    localStorage.setItem('testimonials', JSON.stringify(updatedTests))
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-3xl font-bold mesh-gradient-text">Testimonials Management</h2>
        <button
          onClick={() => setShowForm(true)}
          className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-neon-cyan to-neon-violet rounded-lg font-semibold text-black"
        >
          <Plus className="w-4 h-4" />
          Add Testimonial
        </button>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {testimonials.map((test) => (
          <div key={test.id} className="glassmorphic rounded-lg p-4">
            <div className="flex items-start justify-between mb-2">
              <div>
                <h3 className="font-semibold">{test.name}</h3>
                <p className="text-sm text-gray-400">{test.role} at {test.company}</p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => { setEditingTest(test); setShowForm(true) }}
                  className="p-1 hover:text-neon-cyan transition-colors"
                >
                  <Edit className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleDelete(test.id)}
                  className="p-1 hover:text-red-500 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
            <p className="text-sm text-gray-400">"{test.content}"</p>
          </div>
        ))}
      </div>

      <AnimatePresence>
        {showForm && (
          <TestimonialForm
            testimonial={editingTest}
            onSave={handleSave}
            onCancel={() => { setShowForm(false); setEditingTest(null) }}
          />
        )}
      </AnimatePresence>
    </div>
  )
}

function TestimonialForm({ testimonial, onSave, onCancel }: any) {
  const [formData, setFormData] = useState(testimonial || { 
    name: '', role: '', company: '', content: '', rating: 5, image: '' 
  })

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50"
      onClick={onCancel}
    >
      <motion.div
        initial={{ scale: 0.9 }}
        animate={{ scale: 1 }}
        exit={{ scale: 0.9 }}
        className="glassmorphic rounded-2xl p-6 max-w-md w-full"
        onClick={(e) => e.stopPropagation()}
      >
        <h3 className="text-2xl font-bold mb-4">{testimonial ? 'Edit' : 'Add'} Testimonial</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold mb-2">Client Name</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:border-neon-cyan focus:outline-none"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold mb-2">Role</label>
              <input
                type="text"
                value={formData.role}
                onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:border-neon-cyan focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2">Company</label>
              <input
                type="text"
                value={formData.company}
                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:border-neon-cyan focus:outline-none"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-semibold mb-2">Initials (for avatar)</label>
            <input
              type="text"
              value={formData.image}
              onChange={(e) => setFormData({ ...formData, image: e.target.value })}
              maxLength={2}
              placeholder="JD"
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:border-neon-cyan focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold mb-2">Testimonial</label>
            <textarea
              value={formData.content}
              onChange={(e) => setFormData({ ...formData, content: e.target.value })}
              rows={4}
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:border-neon-cyan focus:outline-none resize-none"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold mb-2">Rating (1-5)</label>
            <input
              type="number"
              min="1"
              max="5"
              value={formData.rating}
              onChange={(e) => setFormData({ ...formData, rating: parseInt(e.target.value) })}
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:border-neon-cyan focus:outline-none"
            />
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => onSave(formData)}
              className="flex-1 px-6 py-3 bg-gradient-to-r from-neon-cyan to-neon-violet rounded-lg font-semibold text-black"
            >
              Save
            </button>
            <button
              onClick={onCancel}
              className="px-6 py-3 glassmorphic rounded-lg"
            >
              Cancel
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}
