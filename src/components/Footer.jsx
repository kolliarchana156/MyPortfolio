import { FiGithub, FiLinkedin, FiMail, FiHeart } from 'react-icons/fi'
import { SiLeetcode } from 'react-icons/si'
import { personal } from '../data'

const socials = [
  { icon: FiGithub, href: personal.github, label: 'GitHub' },
  { icon: FiLinkedin, href: personal.linkedin, label: 'LinkedIn' },
  { icon: SiLeetcode, href: personal.leetcode, label: 'LeetCode' },
  { icon: FiMail, href: `mailto:${personal.email}`, label: 'Email' },
]

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-bg border-t border-white/5 py-12 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Top row */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-8">
          {/* Logo */}
          <div className="text-center md:text-left">
            <p className="font-display font-extrabold text-2xl">
              <span className="gradient-text-cyan">AK</span>
              <span className="text-subtle">_dev</span>
            </p>
            <p className="font-mono text-xs text-subtle/60 mt-1">
              {personal.name} · CS Undergraduate · Kakinada, AP
            </p>
          </div>

          {/* Nav links */}
          <nav className="flex flex-wrap justify-center gap-6">
            {navLinks.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                onClick={(e) => {
                  e.preventDefault()
                  document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
                }}
                className="font-mono text-xs text-subtle hover:text-white transition-colors tracking-wider uppercase"
              >
                {label}
              </a>
            ))}
          </nav>

          {/* Socials */}
          <div className="flex items-center gap-4">
            {socials.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="w-9 h-9 rounded-lg border border-white/8 flex items-center justify-center
                  text-subtle hover:text-white hover:border-white/20 transition-all duration-300 hover:-translate-y-0.5"
              >
                <Icon size={15} />
              </a>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-border to-transparent mb-8" />

        {/* Bottom row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-center">
          <p className="font-mono text-xs text-subtle/50">
            © {year} {personal.name}. All rights reserved.
          </p>
          <p className="font-mono text-xs text-subtle/50 flex items-center gap-1.5">
            Built with React + Vite + Tailwind + Framer Motion
            <FiHeart size={11} className="text-pink-500" />
          </p>
          <p className="font-mono text-xs text-subtle/50">
            <a href={personal.github} target="_blank" rel="noreferrer" className="hover:text-subtle transition-colors">
              View Source on GitHub ↗
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
