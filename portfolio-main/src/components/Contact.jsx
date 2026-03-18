import { motion } from 'framer-motion'
import { Mail, Instagram, Youtube, BriefcaseBusiness } from 'lucide-react'
import SectionHeading from './SectionHeading'
import { siteData } from '../data/portfolioData'

const iconMap = {
  email: Mail,
  instagram: Instagram,
  behance: BriefcaseBusiness,
  youtube: Youtube
}

const Contact = () => {
  const links = Object.entries(siteData.contact)

  return (
    <section id="contact" className="section-shell py-20 sm:py-28">
      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <SectionHeading
            label="Contact"
            title="Let’s create cinematic visuals that stand out."
            description="Open to AI artist roles, visual concept work, motion-driven creative collaborations, and premium visual storytelling projects."
          />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="rounded-[28px] border border-white/10 bg-white/[0.03] p-6 shadow-glow sm:p-8"
        >
          <form className="grid gap-4">
            <input
              type="text"
              placeholder="Your name"
              className="rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-blue-400/40"
            />
            <input
              type="email"
              placeholder="Your email"
              className="rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-blue-400/40"
            />
            <textarea
              rows="5"
              placeholder="Tell me about the visual direction, concept, or collaboration."
              className="rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-blue-400/40"
            />
            <button
              type="button"
              className="mt-2 rounded-full bg-white px-6 py-3 text-sm font-medium text-black transition hover:scale-[1.01] hover:bg-slate-100"
            >
              Send Inquiry
            </button>
          </form>

          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {links.map(([key, value]) => {
              const Icon = iconMap[key]
              const isEmail = key === 'email'

              return (
                <a
                  key={key}
                  href={isEmail ? `mailto:${value}` : value}
                  target={isEmail ? '_self' : '_blank'}
                  rel="noreferrer"
                  className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-4 text-sm text-slate-300 transition hover:border-white/20 hover:bg-white/[0.06] hover:text-white"
                >
                  <Icon size={18} />
                  <span className="truncate">{value}</span>
                </a>
              )
            })}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Contact
