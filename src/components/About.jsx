import { motion } from 'framer-motion'
import { FiMapPin, FiMail } from 'react-icons/fi'
import { useScrollReveal } from '../hooks/useAnimations'
import { personal, bio, education, achievements } from '../data'

// Section title component (reusable)
export function SectionTitle({ label, title, subtitle }) {
  return (
    <div className="mb-16">
      <p className="font-mono text-xs text-accent tracking-[0.3em] uppercase mb-4">{label}</p>
      <h2 className="font-display font-bold text-4xl sm:text-5xl text-white leading-tight mb-4">
        {title}
      </h2>
      {subtitle && <p className="text-subtle max-w-xl leading-relaxed">{subtitle}</p>}
    </div>
  )
}

// Avatar placeholder (since we don't have an actual image)
function AvatarBox() {
  return (
    <div className="relative w-full max-w-xs mx-auto lg:mx-0">
      {/* Decorative frame */}
      <div className="absolute -inset-3 rounded-2xl border border-accent/10" />
      <div className="absolute -inset-6 rounded-3xl border border-accent/5" />

      {/* Avatar box */}
      <div className="relative rounded-2xl overflow-hidden aspect-square glass-card border border-white/6 flex items-center justify-center">
        {/* Abstract geometric avatar */}
        <svg viewBox="0 0 200 200" className="w-full h-full opacity-90" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="avatarGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#6ee7f7" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#a78bfa" stopOpacity="0.4" />
            </linearGradient>
            <linearGradient id="avatarGrad2" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#a78bfa" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#f472b6" stopOpacity="0.3" />
            </linearGradient>
          </defs>
          <rect width="200" height="200" fill="#0d1117" />
          {/* Background circles */}
          <circle cx="100" cy="100" r="80" fill="url(#avatarGrad1)" opacity="0.15" />
          <circle cx="100" cy="80" r="35" fill="url(#avatarGrad1)" opacity="0.8" />
          <ellipse cx="100" cy="145" rx="55" ry="35" fill="url(#avatarGrad2)" opacity="0.7" />
          {/* Initials */}
          <text x="100" y="88" textAnchor="middle" dominantBaseline="middle"
            fontFamily="Syne, sans-serif" fontSize="28" fontWeight="800" fill="#6ee7f7" opacity="0.95">
            AK
          </text>
          {/* Decorative elements */}
          <circle cx="30" cy="30" r="4" fill="#6ee7f7" opacity="0.4" />
          <circle cx="170" cy="30" r="4" fill="#a78bfa" opacity="0.4" />
          <circle cx="30" cy="170" r="4" fill="#a78bfa" opacity="0.4" />
          <circle cx="170" cy="170" r="4" fill="#6ee7f7" opacity="0.4" />
          <line x1="30" y1="30" x2="170" y2="30" stroke="#6ee7f7" strokeWidth="0.5" opacity="0.1" />
          <line x1="30" y1="170" x2="170" y2="170" stroke="#a78bfa" strokeWidth="0.5" opacity="0.1" />
          <line x1="30" y1="30" x2="30" y2="170" stroke="#6ee7f7" strokeWidth="0.5" opacity="0.1" />
          <line x1="170" y1="30" x2="170" y2="170" stroke="#a78bfa" strokeWidth="0.5" opacity="0.1" />
        </svg>

        {/* Overlay badge */}
        <div className="absolute bottom-4 left-4 right-4">
          <div className="glass rounded-lg px-3 py-2 flex items-center gap-2">
            <span className="flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-2 w-2 rounded-full bg-cyan-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400" />
            </span>
            <span className="font-mono text-xs text-subtle">Seeking 2025 internships</span>
          </div>
        </div>
      </div>

      {/* Quick info pills */}
      <div className="mt-4 flex flex-wrap gap-2">
        <div className="flex items-center gap-1.5 text-subtle text-xs font-mono">
          <FiMapPin size={12} className="text-accent" />
          {personal.location}
        </div>
        <div className="flex items-center gap-1.5 text-subtle text-xs font-mono">
          <FiMail size={12} className="text-accent" />
          {personal.email}
        </div>
      </div>
    </div>
  )
}

export default function About() {
  const [ref1, vis1] = useScrollReveal()
  const [ref2, vis2] = useScrollReveal()
  const [ref3, vis3] = useScrollReveal()

  return (
    <section id="about" className="section-padding bg-surface relative">
      {/* Background decoration */}
      <div className="absolute inset-0 dot-grid opacity-30 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <SectionTitle
          label="01 / About"
          title="Who I Am"
          subtitle="CS undergraduate building systems, solving problems, and relentlessly chasing engineering excellence."
        />

        {/* ── Layout: Avatar | Bio ── */}
        <div className="grid lg:grid-cols-2 gap-16 items-start mb-20">
          {/* Avatar side */}
          <motion.div
            ref={ref1}
            initial={{ opacity: 0, x: -40 }}
            animate={vis1 ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease: 'easeOut' }}
          >
            <AvatarBox />
          </motion.div>

          {/* Bio side */}
          <motion.div
            ref={ref2}
            initial={{ opacity: 0, x: 40 }}
            animate={vis2 ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease: 'easeOut', delay: 0.1 }}
            className="space-y-5"
          >
            {bio.map((para, i) => (
              <p key={i} className="text-subtle leading-relaxed text-base">
                {para}
              </p>
            ))}

            {/* Education timeline */}
            <div className="mt-8">
              <h3 className="font-display font-bold text-white text-lg mb-5">Education</h3>
              <div className="space-y-4">
                {education.map((edu, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className="w-2 h-2 rounded-full bg-accent mt-1.5 flex-shrink-0" />
                      {i < education.length - 1 && (
                        <div className="w-px flex-1 bg-border mt-1" />
                      )}
                    </div>
                    <div className="pb-4">
                      <p className="font-display font-semibold text-white text-sm">{edu.degree}</p>
                      <p className="text-subtle text-sm mt-0.5">{edu.institution}</p>
                      <div className="flex gap-3 mt-1.5">
                        <span className="font-mono text-xs text-subtle/60">{edu.period}</span>
                        <span className="font-mono text-xs text-accent">{edu.grade}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* ── Achievement stats ── */}
        <motion.div
          ref={ref3}
          initial={{ opacity: 0, y: 40 }}
          animate={vis3 ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {achievements.map((a, i) => (
            <motion.div
              key={a.label}
              initial={{ opacity: 0, y: 20 }}
              animate={vis3 ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="glass-card rounded-2xl p-5 border border-white/5 group hover:border-accent/20 transition-all duration-300"
            >
              <p className="font-display font-extrabold text-3xl gradient-text mb-1">{a.value}</p>
              <p className="font-display font-semibold text-white text-sm mb-1">{a.label}</p>
              <p className="text-subtle text-xs leading-snug">{a.detail}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
