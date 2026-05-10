import { motion } from 'framer-motion'
import { FiGithub, FiExternalLink, FiArrowUpRight } from 'react-icons/fi'
import { useScrollReveal } from '../hooks/useAnimations'
import { projects } from '../data'
import { SectionTitle } from './About'

function ProjectCard({ project, index, visible }) {
  const { title, description, highlights, tech, github, live, accentColor, featured } = project

  return (
    <motion.article
      initial={{ opacity: 0, y: 50 }}
      animate={visible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.15, ease: [0.25, 0.1, 0.25, 1] }}
      className={`project-card glass-card rounded-2xl border border-white/5 overflow-hidden
        ${featured ? 'lg:col-span-1' : ''}`}
    >
      {/* Card header bar */}
      <div
        className="h-1 w-full"
        style={{ background: `linear-gradient(90deg, ${accentColor}, ${accentColor}40)` }}
      />

      <div className="p-6 sm:p-7">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 mb-4">
          <div className="flex-1">
            {featured && (
              <span className="font-mono text-xs tracking-widest uppercase text-subtle/60 mb-2 block">
                Featured Project
              </span>
            )}
            <h3 className="font-display font-bold text-white text-xl leading-tight">{title}</h3>
          </div>
          <div className="flex gap-2 flex-shrink-0">
            <a
              href={github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub repository"
              className="p-2 rounded-lg border border-white/8 text-subtle hover:text-white hover:border-white/20 transition-all duration-300"
            >
              <FiGithub size={16} />
            </a>
            {live && (
              <a
                href={live}
                target="_blank"
                rel="noreferrer"
                aria-label="Live demo"
                className="p-2 rounded-lg border border-white/8 text-subtle hover:text-accent hover:border-accent/30 transition-all duration-300"
              >
                <FiExternalLink size={16} />
              </a>
            )}
          </div>
        </div>

        {/* Description */}
        <p className="text-subtle text-sm leading-relaxed mb-5">{description}</p>

        {/* Highlights */}
        <ul className="space-y-2 mb-6">
          {highlights.map((h, i) => (
            <li key={i} className="flex items-start gap-2 text-xs text-subtle/80">
              <span
                className="mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0"
                style={{ background: accentColor }}
              />
              {h}
            </li>
          ))}
        </ul>

        {/* Tech stack */}
        <div className="flex flex-wrap gap-2 pt-4 border-t border-white/5">
          {tech.map((t) => (
            <span
              key={t}
              className="font-mono text-xs px-2.5 py-1 rounded-md border"
              style={{
                color: `${accentColor}cc`,
                borderColor: `${accentColor}20`,
                background: `${accentColor}08`,
              }}
            >
              {t}
            </span>
          ))}
        </div>

        {/* GitHub link */}
        <a
          href={github}
          target="_blank"
          rel="noreferrer"
          className="mt-4 flex items-center gap-2 font-mono text-xs text-subtle hover:text-white transition-colors group"
        >
          <FiGithub size={13} />
          <span>View on GitHub</span>
          <FiArrowUpRight size={13} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </a>
      </div>
    </motion.article>
  )
}

export default function Projects() {
  const [ref, visible] = useScrollReveal({ threshold: 0.08 })

  return (
    <section id="projects" className="section-padding bg-surface relative">
      <div className="absolute inset-0 dot-grid opacity-20 pointer-events-none" />
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[500px] h-[300px] bg-violet-500/4 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <SectionTitle
          label="03 / Projects"
          title="What I've Built"
          subtitle="Production-grade applications that simulate real-world scale — from inventory systems to distributed infrastructure."
        />

        {/* Project grid with staggered scroll animation */}
        <div
          ref={ref}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {projects.map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={i}
              visible={visible}
            />
          ))}
        </div>

        {/* GitHub CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-12 text-center"
        >
          <p className="text-subtle text-sm mb-4">More projects on GitHub</p>
          <a
            href="https://github.com/kolliarchana156"
            target="_blank"
            rel="noreferrer"
            className="btn-secondary inline-flex"
          >
            <FiGithub size={16} />
            github.com/kolliarchana156
          </a>
        </motion.div>
      </div>
    </section>
  )
}
