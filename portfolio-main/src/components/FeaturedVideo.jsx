import { motion } from 'framer-motion'
import SectionHeading from './SectionHeading'
import { siteData } from '../data/portfolioData'

const FeaturedVideo = () => {
  const { featured } = siteData

  return (
    <section className="section-shell py-20 sm:py-28">
      <SectionHeading
        label="Featured Project"
        title="A flagship cinematic experience designed to define the portfolio."
        description="Your strongest video belongs here. Replace the placeholder with your best sequence, teaser, concept trailer, or signature AI filmmaking work."
      />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.6 }}
        className="grid items-center gap-8 lg:grid-cols-[1.4fr_0.8fr]"
      >
        <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.02] p-3 shadow-glowStrong">
          <div className="absolute inset-x-14 top-0 h-px glow-line" />
          <div className="relative aspect-video overflow-hidden rounded-[22px] bg-black">
            <video controls className="h-full w-full object-cover" poster="/assets/images/project-2.jpg">
              <source src={featured.video} type="video/mp4" />
            </video>
          </div>
        </div>

        <div className="rounded-[28px] border border-white/10 bg-white/[0.03] p-6 sm:p-8">
          <p className="text-xs uppercase tracking-[0.35em] text-blue-300/80">{featured.category}</p>
          <h3 className="mt-4 text-3xl font-semibold text-white">{featured.title}</h3>
          <p className="mt-5 text-sm leading-7 text-slate-300">{featured.description}</p>
          <div className="mt-8 inline-flex rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.25em] text-slate-300">
            Explore Breakdown          </div>
        </div>
      </motion.div>
    </section>
  )
}

export default FeaturedVideo
