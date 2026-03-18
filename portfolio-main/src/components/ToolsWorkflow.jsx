import { motion } from 'framer-motion'
import SectionHeading from './SectionHeading'
import GlowCard from './GlowCard'
import { siteData } from '../data/portfolioData'

const ToolsWorkflow = () => {
  return (
    <section className="section-shell py-20 sm:py-28">
      <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <SectionHeading
            label="Tools & Workflow"
            title="Advanced tools used across image, motion, and concept generation."
            description="A premium showcase of the stack behind the visual work — positioned to communicate range, capability, and creative depth."
          />
          <div className="flex flex-wrap gap-3">
            {siteData.tools.map((tool, index) => (
              <motion.div
                key={tool}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: index * 0.04 }}
                className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-slate-200 shadow-glow"
              >
                {tool}
              </motion.div>
            ))}
          </div>
        </div>

        <GlowCard>
          <div className="p-6 sm:p-8">
            <p className="text-xs uppercase tracking-[0.35em] text-blue-300/80">Positioning</p>
            <h3 className="mt-4 text-2xl font-semibold text-white sm:text-3xl">
              Image generation, motion experimentation, and cinematic composition handled as one connected system.
            </h3>
            <p className="mt-5 text-sm leading-7 text-slate-400">
              This portfolio is structured to feel less like a gallery dump and more like a serious creative practice. The language, sections, and visual hierarchy support applications for AI artist, AI filmmaking, and high-end visual concept roles.
            </p>
          </div>
        </GlowCard>
      </div>
    </section>
  )
}

export default ToolsWorkflow
