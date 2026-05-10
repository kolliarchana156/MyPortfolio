import { useState } from 'react'
import { motion } from 'framer-motion'
import { FiMail, FiGithub, FiLinkedin, FiSend, FiMapPin } from 'react-icons/fi'
import { SiLeetcode } from 'react-icons/si'
import { useScrollReveal } from '../hooks/useAnimations'
import { personal } from '../data'
import { SectionTitle } from './About'

const contactLinks = [
  {
    label: 'Email',
    value: personal.email,
    href: `mailto:${personal.email}`,
    icon: FiMail,
    color: '#6ee7f7',
    description: 'Best way to reach me — I respond within 24 hours.',
  },
  {
    label: 'GitHub',
    value: 'kolliarchana156',
    href: personal.github,
    icon: FiGithub,
    color: '#ffffff',
    description: 'Check out my open-source work and projects.',
  },
  {
    label: 'LinkedIn',
    value: 'Archana Kolli',
    href: personal.linkedin,
    icon: FiLinkedin,
    color: '#0A66C2',
    description: 'Connect with me professionally.',
  },
  {
    label: 'LeetCode',
    value: 'Archanakolli',
    href: personal.leetcode,
    icon: SiLeetcode,
    color: '#FFA116',
    description: '400+ problems solved across all difficulty levels.',
  },
]

export default function Contact() {
  const [ref1, vis1] = useScrollReveal()
  const [ref2, vis2] = useScrollReveal()
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('idle') // idle | sending | sent | error

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    // Simulate send delay — integrate EmailJS or your backend here
    await new Promise((r) => setTimeout(r, 1200))
    setStatus('sent')
    setForm({ name: '', email: '', message: '' })
    setTimeout(() => setStatus('idle'), 5000)
  }

  return (
    <section id="contact" className="section-padding bg-surface relative">
      <div className="absolute inset-0 dot-grid opacity-20 pointer-events-none" />
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-cyan-400/3 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <SectionTitle
          label="05 / Contact"
          title="Let's Connect"
          subtitle="I'm actively seeking Software Engineering internship opportunities for 2025. Open to collaborations, mentorship, and exciting challenges."
        />

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left: Contact links */}
          <motion.div
            ref={ref1}
            initial={{ opacity: 0, x: -40 }}
            animate={vis1 ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="space-y-4"
          >
            <p className="text-subtle leading-relaxed mb-8">
              Whether you're a recruiter, a fellow developer, or someone with an interesting project,
              I'd love to hear from you. Drop a message through the form or reach out directly.
            </p>

            {contactLinks.map(({ label, value, href, icon: Icon, color, description }, i) => (
              <motion.a
                key={label}
                href={href}
                target={label !== 'Email' ? '_blank' : undefined}
                rel="noreferrer"
                initial={{ opacity: 0, y: 16 }}
                animate={vis1 ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="flex items-center gap-4 glass-card rounded-xl p-4 border border-white/5 group
                  hover:border-white/12 transition-all duration-300 hover:-translate-y-1"
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-300"
                  style={{ background: `${color}15`, border: `1px solid ${color}20` }}
                >
                  <Icon size={18} style={{ color }} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-display font-semibold text-white text-sm">{label}</p>
                  <p className="font-mono text-xs text-subtle truncate">{value}</p>
                </div>
                <p className="text-subtle/60 text-xs hidden sm:block max-w-[180px] text-right leading-snug">
                  {description}
                </p>
              </motion.a>
            ))}

            {/* Location */}
            <div className="flex items-center gap-3 pt-2 text-subtle text-sm">
              <FiMapPin size={14} className="text-accent" />
              <span>{personal.location}</span>
              <span className="text-subtle/40">·</span>
              <span className="font-mono text-xs">{personal.phone}</span>
            </div>
          </motion.div>

          {/* Right: Contact form */}
          <motion.div
            ref={ref2}
            initial={{ opacity: 0, x: 40 }}
            animate={vis2 ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <form onSubmit={handleSubmit} className="glass-card rounded-2xl border border-white/5 p-6 sm:p-8 space-y-5">
              <h3 className="font-display font-bold text-white text-xl mb-2">Send a Message</h3>

              <div>
                <label className="font-mono text-xs text-subtle mb-2 block">Your Name</label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  placeholder="Jane Smith"
                  className="w-full bg-white/4 border border-white/8 rounded-lg px-4 py-3 text-white text-sm
                    font-body placeholder:text-subtle/40 focus:outline-none focus:border-accent/40
                    focus:bg-white/6 transition-all duration-200"
                />
              </div>

              <div>
                <label className="font-mono text-xs text-subtle mb-2 block">Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  placeholder="jane@company.com"
                  className="w-full bg-white/4 border border-white/8 rounded-lg px-4 py-3 text-white text-sm
                    font-body placeholder:text-subtle/40 focus:outline-none focus:border-accent/40
                    focus:bg-white/6 transition-all duration-200"
                />
              </div>

              <div>
                <label className="font-mono text-xs text-subtle mb-2 block">Message</label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  placeholder="Hi Archana, I'd love to discuss..."
                  className="w-full bg-white/4 border border-white/8 rounded-lg px-4 py-3 text-white text-sm
                    font-body placeholder:text-subtle/40 focus:outline-none focus:border-accent/40
                    focus:bg-white/6 transition-all duration-200 resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={status === 'sending' || status === 'sent'}
                className="btn-primary w-full justify-center disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {status === 'idle' && <><FiSend size={14} /> Send Message</>}
                {status === 'sending' && <><span className="animate-spin w-4 h-4 border-2 border-accent border-t-transparent rounded-full" /> Sending…</>}
                {status === 'sent' && <>✓ Message Sent!</>}
                {status === 'error' && <>Failed — Try Again</>}
              </button>

              {status === 'sent' && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center font-mono text-xs text-accent"
                >
                  Thanks! I'll reply within 24 hours.
                </motion.p>
              )}

              <p className="text-subtle/40 text-xs text-center font-mono">
                * Integrate EmailJS or a backend endpoint to enable actual email sending.
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
