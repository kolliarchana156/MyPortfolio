import { motion } from 'framer-motion'
import { FiBriefcase, FiCalendar, FiMapPin } from 'react-icons/fi'
import { useScrollReveal } from '../hooks/useAnimations'
import { experience, certifications } from '../data'
import { SectionTitle } from './About'

export default function Experience() {
  const [ref1, vis1] = useScrollReveal()
  const [ref2, vis2] = useScrollReveal()

  return (
    <section id="experience" className="section-padding bg-bg relative">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-0 w-[400px] h-[300px] bg-cyan-400/4 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <SectionTitle
          label="04 / Experience"
          title="Where I've Worked"
        />

        {/* Experience timeline — on-scroll animation */}
        <div ref={ref1} className="grid lg:grid-cols-2 gap-12 mb-20">
          {experience.map((exp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -40 }}
              animate={vis1 ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.15 }}
              className="glass-card rounded-2xl border border-white/5 p-6 sm:p-8"
            >
              {/* Header */}
              <div className="flex items-start gap-4 mb-6">
                <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center flex-shrink-0">
                  <FiBriefcase size={18} className="text-accent" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-white text-lg">{exp.title}</h3>
                  <p className="text-accent text-sm font-medium mt-0.5">{exp.company}</p>
                  <div className="flex flex-wrap gap-3 mt-2">
                    <span className="flex items-center gap-1.5 font-mono text-xs text-subtle">
                      <FiCalendar size={11} />
                      {exp.period}
                    </span>
                    <span className="flex items-center gap-1.5 font-mono text-xs text-subtle">
                      <FiMapPin size={11} />
                      {exp.type}
                    </span>
                  </div>
                </div>
              </div>

              {/* Bullets */}
              <ul className="space-y-3">
                {exp.bullets.map((bullet, bi) => (
                  <li key={bi} className="flex items-start gap-3 text-subtle text-sm leading-relaxed">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" />
                    {bullet}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}

          {/* Future placeholder */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={vis1 ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="glass-card rounded-2xl border border-dashed border-accent/15 p-6 sm:p-8 flex flex-col items-center justify-center text-center min-h-[280px]"
          >
            <div className="w-10 h-10 rounded-xl bg-accent/5 border border-accent/15 flex items-center justify-center mb-4">
              <span className="text-accent text-xl font-display font-bold">?</span>
            </div>
            <h3 className="font-display font-bold text-white text-lg mb-2">Your Company?</h3>
            <p className="text-subtle text-sm leading-relaxed mb-6 max-w-xs">
              I'm actively seeking a Software Engineering Internship for 2025. Let's build something amazing together.
            </p>
            <a
              href="mailto:kolliarchana5@gmail.com"
              className="btn-primary text-xs py-2 px-5"
            >
              Get in Touch
            </a>
          </motion.div>
        </div>

        {/* Certifications */}
        <motion.div
          ref={ref2}
          initial={{ opacity: 0, y: 30 }}
          animate={vis2 ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h3 className="font-display font-bold text-white text-xl mb-6 flex items-center gap-3">
            <span className="w-8 h-px bg-accent2" />
            Certifications
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {certifications.map(({ name, issuer }, i) => (
              <motion.div
                key={name}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={vis2 ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.4, delay: i * 0.07 }}
                className="glass-card rounded-xl p-4 border border-white/5 flex items-center gap-3"
              >
                <div className="w-8 h-8 rounded-lg bg-accent2/10 border border-accent2/20 flex items-center justify-center flex-shrink-0">
                  <span className="font-display font-bold text-accent2 text-xs">✓</span>
                </div>
                <div>
                  <p className="font-display font-semibold text-white text-sm leading-tight">{name}</p>
                  <p className="text-subtle text-xs mt-0.5">{issuer}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
