import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { FiGithub, FiLinkedin, FiArrowDown, FiDownload } from 'react-icons/fi'
import { SiLeetcode } from 'react-icons/si'
import { personal } from '../data'

// Floating particle component
function Particle({ style }) {
  return (
    <div
      className="absolute rounded-full pointer-events-none"
      style={style}
    />
  )
}

// Animated grid line
function GridLines() {
  return (
    <div className="absolute inset-0 overflow-hidden opacity-20 pointer-events-none">
      <div className="dot-grid w-full h-full" />
    </div>
  )
}

const staggerContainer = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.3,
    },
  },
}

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.25, 0.1, 0.25, 1] } },
}

const fadeIn = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.8 } },
}

export default function Hero() {
  const ref = useRef(null)

  // Parallax: hero blobs shift with scroll (this is the required parallax effect)
  const { scrollY } = useScroll()
  const blob1Y = useTransform(scrollY, [0, 600], [0, -120])
  const blob2Y = useTransform(scrollY, [0, 600], [0, -60])
  const blob3Y = useTransform(scrollY, [0, 600], [0, -180])
  const contentY = useTransform(scrollY, [0, 600], [0, 40])
  const contentOpacity = useTransform(scrollY, [0, 400], [1, 0])

  const socials = [
    { icon: FiGithub, href: personal.github, label: 'GitHub' },
    { icon: FiLinkedin, href: personal.linkedin, label: 'LinkedIn' },
    { icon: SiLeetcode, href: personal.leetcode, label: 'LeetCode' },
  ]

  return (
    <section
      id="hero"
      ref={ref}
      className="relative min-h-screen flex items-center overflow-hidden bg-bg"
    >
      <GridLines />

      {/* ── Parallax blobs (background layer — the parallax requirement) ── */}
      <motion.div
        style={{ y: blob1Y }}
        className="hero-glow w-[500px] h-[500px] bg-cyan-400/10 top-[-100px] left-[-100px]"
      />
      <motion.div
        style={{ y: blob2Y }}
        className="hero-glow w-[400px] h-[400px] bg-violet-500/8 bottom-[-50px] right-[-80px]"
      />
      <motion.div
        style={{ y: blob3Y }}
        className="hero-glow w-[250px] h-[250px] bg-pink-500/6 top-[40%] right-[25%]"
      />

      {/* ── Corner decorations ── */}
      <div className="absolute top-24 right-8 md:right-16 font-mono text-xs text-subtle/40 tracking-widest rotate-90 hidden lg:block">
        CS — UNDERGRADUATE — 2027
      </div>
      <div className="absolute bottom-24 left-8 md:left-16 font-mono text-xs text-subtle/40 tracking-widest hidden lg:block">
        KAKINADA · ANDHRA PRADESH
      </div>

      {/* ── Main content (with slight scroll fade) ── */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 max-w-7xl mx-auto px-6 pt-28 pb-16"
      >
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="show"
          className="max-w-3xl"
        >
          {/* Status badge */}
          <motion.div variants={fadeIn} className="mb-8 flex items-center gap-3">
            <span className="flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-2 w-2 rounded-full bg-cyan-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400" />
            </span>
            <span className="font-mono text-xs text-subtle tracking-widest uppercase">
              Open to Internships — 2025
            </span>
          </motion.div>

          {/* Name */}
          <motion.h1
            variants={fadeUp}
            className="font-display font-extrabold leading-none tracking-tight mb-4"
          >
            <span className="block text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-white">
              Archana
            </span>
            <span className="block text-5xl sm:text-6xl md:text-7xl lg:text-8xl gradient-text">
              Kolli.
            </span>
          </motion.h1>

          {/* Title */}
          <motion.div variants={fadeUp} className="mb-6">
            <p className="font-mono text-sm sm:text-base text-subtle tracking-wider">
              <span className="text-accent">&gt;</span>{' '}
              CS Undergraduate · Full-Stack Developer · Problem Solver
            </p>
          </motion.div>

          {/* Bio */}
          <motion.p
            variants={fadeUp}
            className="text-subtle text-base sm:text-lg leading-relaxed max-w-xl mb-10 font-body"
          >
            Building production-grade software with{' '}
            <span className="text-accent font-medium">400+ competitive programming problems</span>{' '}
            solved, an{' '}
            <span className="text-accent2 font-medium">8.9 CGPA</span>, and a passion for
            systems that scale. Based in Kakinada, AP.
          </motion.p>

          {/* CTAs */}
          <motion.div variants={fadeUp} className="flex flex-wrap gap-4 mb-12">
            <button
              onClick={() => document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-primary"
            >
              View My Work
              <FiArrowDown size={14} />
            </button>
            <a
              href="#"
              download
              className="btn-secondary"
            >
              <FiDownload size={14} />
              Download Resume
            </a>
          </motion.div>

          {/* Social links */}
          <motion.div variants={fadeUp} className="flex items-center gap-6">
            {socials.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="group flex items-center gap-2 text-subtle hover:text-accent transition-colors duration-300"
              >
                <Icon size={18} className="group-hover:scale-110 transition-transform duration-300" />
                <span className="font-mono text-xs hidden sm:inline">{label}</span>
              </a>
            ))}
            <div className="h-px flex-1 bg-gradient-to-r from-border to-transparent max-w-24" />
          </motion.div>
        </motion.div>

        {/* ── Right: Floating stat cards ── */}
        <div className="hidden lg:flex flex-col gap-4 absolute right-16 top-1/2 -translate-y-1/2">
          {[
            { label: 'LeetCode', value: '400+', sub: 'Problems Solved' },
            { label: 'CGPA', value: '8.9', sub: '5 Semesters' },
            { label: 'HackerRank', value: '5★', sub: 'C++ & SQL' },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8 + i * 0.15, duration: 0.6 }}
              className="glass-card rounded-xl p-4 w-44 animate-float"
              style={{ animationDelay: `${i * 1.5}s` }}
            >
              <p className="font-mono text-xs text-subtle mb-1">{stat.label}</p>
              <p className="font-display font-bold text-2xl gradient-text-cyan">{stat.value}</p>
              <p className="font-mono text-xs text-subtle/60 mt-0.5">{stat.sub}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-subtle/40"
      >
        <span className="font-mono text-xs tracking-widest">SCROLL</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <FiArrowDown size={16} />
        </motion.div>
      </motion.div>
    </section>
  )
}
