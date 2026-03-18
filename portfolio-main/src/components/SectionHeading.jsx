import { motion } from 'framer-motion'

const SectionHeading = ({ label, title, description, centered = false }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6 }}
      className={`mb-10 max-w-3xl ${centered ? 'mx-auto text-center' : ''}`}
    >
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.35em] text-blue-300/80">
        {label}
      </p>
      <h2 className="heading-gradient text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {description && (
        <p className={`mt-4 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base ${centered ? 'mx-auto' : ''}`}>
          {description}
        </p>
      )}
    </motion.div>
  )
}

export default SectionHeading
