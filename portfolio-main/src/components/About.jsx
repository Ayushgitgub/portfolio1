import { motion } from 'framer-motion'
import SectionHeading from './SectionHeading'
import { siteData } from '../data/portfolioData'

const About = () => {
  return (
    <section id="about" className="section-shell py-20 sm:py-28">
      <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="rounded-[28px] border border-white/10 bg-white/[0.03] p-6 shadow-glow sm:p-8"
        >
          <p className="text-xs uppercase tracking-[0.35em] text-blue-300/80">Creative Identity</p>
          <h3 className="mt-4 text-3xl font-semibold leading-tight text-white sm:text-4xl">
            Building atmosphere, emotion, and visual impact through AI-native image and motion systems.
          </h3>
        </motion.div>

        <div>
          <SectionHeading label="About" title="A cinematic AI visual artist with a multi-tool creative workflow." />
          <motion.p
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl text-base leading-8 text-slate-300"
          >
            {siteData.about.text}
          </motion.p>
        </div>
      </div>
    </section>
  )
}

export default About
