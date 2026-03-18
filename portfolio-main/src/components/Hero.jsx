import { motion } from 'framer-motion'
import { siteData } from '../data/portfolioData'

const Hero = () => {
  const { heading, subheading, video, ctaPrimary, ctaSecondary } = siteData.hero

  return (
    <section id="top" className="grain relative min-h-screen overflow-hidden">
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 h-full w-full object-cover"
      >
        <source src={video} type="video/mp4" />
      </video>

      <div className="absolute inset-0 bg-black/55" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(124,92,255,0.22),transparent_24%),radial-gradient(circle_at_bottom_left,rgba(77,163,255,0.18),transparent_28%)]" />

      <div className="section-shell relative z-10 flex min-h-screen items-end py-28 sm:items-center">
        <div className="max-w-4xl">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-5 text-xs font-semibold uppercase tracking-[0.45em] text-blue-200/80"
          >
            Premium AI Visual
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="max-w-4xl text-4xl font-semibold leading-[1] tracking-tight text-white sm:text-6xl lg:text-7xl"
          >
            {heading}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg"
          >
            {subheading}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-10 flex flex-wrap gap-4"
          >
            <a
              href="#gallery"
              className="rounded-full bg-white px-6 py-3 text-sm font-medium text-black transition hover:scale-[1.02] hover:bg-slate-100"
            >
              {ctaPrimary}
            </a>
            <a
              href="#contact"
              className="rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-medium text-white transition hover:border-blue-300/40 hover:bg-white/10"
            >
              {ctaSecondary}
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Hero
