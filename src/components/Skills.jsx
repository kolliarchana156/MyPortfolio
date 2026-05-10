import { motion } from 'framer-motion'
import {
  SiCplusplus, SiPython, SiJavascript, SiReact, SiNodedotjs,
  SiMongodb, SiFlutter, SiGit, SiLinux, SiDocker, SiRedis,
  SiHtml5, SiTailwindcss, SiGithub, SiLeetcode,
} from 'react-icons/si'
import { FaJava, FaDatabase, FaCss3Alt } from 'react-icons/fa'
import { useScrollReveal } from '../hooks/useAnimations'
import { SectionTitle } from './About'

// Tech stack with icons
const techStack = [
  { name: 'C++', Icon: SiCplusplus, color: '#00599C', category: 'Language' },
  { name: 'Java', Icon: FaJava, color: '#ed8b00', category: 'Language' },
  { name: 'Python', Icon: SiPython, color: '#3776AB', category: 'Language' },
  { name: 'JavaScript', Icon: SiJavascript, color: '#F7DF1E', category: 'Language' },
  { name: 'React', Icon: SiReact, color: '#61DAFB', category: 'Frontend' },
  { name: 'HTML5', Icon: SiHtml5, color: '#E34F26', category: 'Frontend' },
  { name: 'CSS3', Icon: FaCss3Alt, color: '#1572B6', category: 'Frontend' },
  { name: 'Tailwind', Icon: SiTailwindcss, color: '#06B6D4', category: 'Frontend' },
  { name: 'Flutter', Icon: SiFlutter, color: '#02569B', category: 'Mobile' },
  { name: 'Dart', Icon: SiFlutter, color: '#0175C2', category: 'Mobile' },
  { name: 'Node.js', Icon: SiNodedotjs, color: '#339933', category: 'Backend' },
  { name: 'MongoDB', Icon: SiMongodb, color: '#47A248', category: 'Backend' },
  { name: 'Redis', Icon: SiRedis, color: '#DC382D', category: 'Backend' },
  { name: 'Git', Icon: SiGit, color: '#F05032', category: 'DevOps' },
  { name: 'GitHub', Icon: SiGithub, color: '#ffffff', category: 'DevOps' },
  { name: 'Linux', Icon: SiLinux, color: '#FCC624', category: 'DevOps' },
  { name: 'Docker', Icon: SiDocker, color: '#2496ED', category: 'DevOps' },
  { name: 'Databases', Icon: FaDatabase, color: '#a78bfa', category: 'Backend' },
]

const competitiveStats = [
  { platform: 'LeetCode', icon: SiLeetcode, color: '#FFA116', stat: '400+ Problems', detail: 'Arrays, Trees, Graphs, DP, Sliding Window' },
  { platform: 'GeeksForGeeks', icon: FaDatabase, color: '#2F8D46', stat: '200+ Problems', detail: 'Top-performer in weekly challenges' },
  { platform: 'HackerRank', icon: FaDatabase, color: '#00EA64', stat: '5★ Rating', detail: 'C++ & SQL — Top 10% globally' },
]

// Individual tech card
function TechCard({ item, index, visible }) {
  const { name, Icon, color, category } = item
  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.95 }}
      animate={visible ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.45, delay: index * 0.04, ease: 'easeOut' }}
      className="skill-card glass-card rounded-xl p-4 border border-white/5 flex flex-col items-center gap-2 cursor-default"
    >
      <div
        className="w-10 h-10 rounded-lg flex items-center justify-center"
        style={{ background: `${color}18` }}
      >
        <Icon size={22} style={{ color }} />
      </div>
      <p className="font-display font-semibold text-white text-xs text-center">{name}</p>
      <span className="tag text-[10px]">{category}</span>
    </motion.div>
  )
}

export default function Skills() {
  const [ref1, vis1] = useScrollReveal()
  const [ref2, vis2] = useScrollReveal()
  const [ref3, vis3] = useScrollReveal()

  return (
    <section id="skills" className="section-padding bg-bg relative">
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-cyan-400/4 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <SectionTitle
          label="02 / Skills"
          title="Tech Stack"
          subtitle="A curated set of tools and technologies I use to bring ideas to life — from low-level C++ to cloud-ready Node.js services."
        />

        {/* Tech grid — on-scroll animation #1 */}
        <div ref={ref1} className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-9 gap-3 mb-16">
          {techStack.map((item, i) => (
            <TechCard key={item.name} item={item} index={i} visible={vis1} />
          ))}
        </div>

        {/* DSA / Competitive programming — on-scroll animation #2 */}
        <motion.div
          ref={ref2}
          initial={{ opacity: 0, y: 30 }}
          animate={vis2 ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h3 className="font-display font-bold text-white text-xl mb-6 flex items-center gap-3">
            <span className="w-8 h-px bg-accent" />
            Competitive Programming
          </h3>
          <div className="grid sm:grid-cols-3 gap-4">
            {competitiveStats.map(({ platform, icon: Icon, color, stat, detail }) => (
              <div key={platform} className="glass-card rounded-2xl p-5 border border-white/5 group hover:border-accent/15 transition-all duration-300">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: `${color}20` }}>
                    <Icon size={18} style={{ color }} />
                  </div>
                  <p className="font-display font-semibold text-white text-sm">{platform}</p>
                </div>
                <p className="font-display font-extrabold text-2xl gradient-text-cyan mb-1">{stat}</p>
                <p className="text-subtle text-xs">{detail}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Core CS fundamentals — on-scroll animation #3 */}
        <motion.div
          ref={ref3}
          initial={{ opacity: 0, y: 30 }}
          animate={vis3 ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h3 className="font-display font-bold text-white text-xl mb-6 flex items-center gap-3">
            <span className="w-8 h-px bg-accent2" />
            Core CS Fundamentals
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { name: 'Data Structures & Algorithms', score: '90%', color: '#6ee7f7' },
              { name: 'Object-Oriented Programming', score: '88%', color: '#a78bfa' },
              { name: 'Operating Systems', score: '80%', color: '#f472b6' },
              { name: 'Database Management', score: '80%', color: '#6ee7f7' },
              { name: 'Computer Networks', score: '78%', color: '#a78bfa' },
              { name: 'System Design', score: '72%', color: '#f472b6' },
              { name: 'RBAC / Security', score: '75%', color: '#6ee7f7' },
              { name: 'Microservices Concepts', score: '68%', color: '#a78bfa' },
            ].map(({ name, score, color }) => (
              <div key={name} className="glass-card rounded-xl p-4 border border-white/5">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-subtle text-xs font-body leading-snug flex-1">{name}</p>
                  <span className="font-mono text-xs ml-2" style={{ color }}>{score}</span>
                </div>
                <div className="h-1 rounded-full bg-white/5 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={vis3 ? { width: score } : { width: 0 }}
                    transition={{ duration: 1, delay: 0.2, ease: 'easeOut' }}
                    className="h-full rounded-full"
                    style={{ background: `linear-gradient(90deg, ${color}, ${color}80)` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}