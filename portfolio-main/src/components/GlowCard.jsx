import { motion } from 'framer-motion'

const GlowCard = ({ children, className = '' }) => {
  return (
    <motion.div
      whileHover={{ y: -6, scale: 1.01 }}
      transition={{ duration: 0.3 }}
      className={`group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] shadow-glow ${className}`}
    >
      <div className="absolute inset-x-10 top-0 h-px glow-line opacity-60" />
      <div className="absolute -left-16 top-0 h-32 w-32 rounded-full bg-blue-500/10 blur-3xl transition duration-500 group-hover:bg-blue-500/20" />
      <div className="absolute -right-12 bottom-0 h-32 w-32 rounded-full bg-purple-500/10 blur-3xl transition duration-500 group-hover:bg-purple-500/20" />
      <div className="relative z-10">{children}</div>
    </motion.div>
  )
}

export default GlowCard
