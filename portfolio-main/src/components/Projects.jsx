import { motion } from 'framer-motion'
import { siteData } from '../data/portfolioData'

const Projects = () => {
  return (
    <section id="projects" className="py-20 sm:py-32 bg-[#0a0c10]">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className="grid gap-4 lg:grid-cols-[1.6fr_0.9fr]">
          {/* Left Column */}
          <div className="grid gap-4">
            {/* Top Large Card: Formula 1 Featured */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative aspect-[16/9] overflow-hidden rounded-lg bg-[#15181e] border border-white/5"
            >
              <img
                src="/assets/images/project-1.jpg"
                alt="Battlefield Warrior"
                className="h-full w-full object-cover opacity-60"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              
              <div className="absolute top-6 left-8 flex items-center gap-4">
                <div className="flex items-center gap-2">
                   <div className="h-4 w-4 bg-white/20 rounded-sm flex items-center justify-center">
                      <div className="h-2 w-2 bg-red-500 rounded-full" />
                   </div>
                   <span className="text-[10px] uppercase tracking-[0.3em] text-white/60">WARRIOR BATTLEFIELD</span>
                   <span className="text-[10px] text-white/60">INTENSE • CHAOTIC • CINEMATIC</span>
                </div>
              </div>

              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center w-full px-12">
                <h2 className="text-4xl sm:text-6xl font-bold text-white tracking-tighter drop-shadow-2xl uppercase">
                  Cinematic Warrior
                </h2>
                <p className="mt-4 text-xs sm:text-sm text-white/60 max-w-2xl mx-auto line-clamp-2">
                  A warrior standing in a battlefield filled with smoke and fire. Dust, embers flying, broken structures in background.
                </p>
              </div>

              <div className="absolute bottom-6 left-8">
                 <div className="h-8 w-8 rounded-full bg-white/10 flex items-center justify-center border border-white/20 backdrop-blur-md">
                    <span className="text-white text-[10px]">🔥</span>
                 </div>
              </div>

              <div className="absolute bottom-6 right-8 flex gap-3">
                 <button className="px-5 py-2 rounded-md bg-white/5 border border-white/10 text-white/80 text-xs font-medium hover:bg-white/10 transition-colors">
                    WAR MOVIE SCENE
                 </button>
                 <button className="px-5 py-2 rounded-md bg-white/5 border border-white/10 text-white/80 text-xs font-medium hover:bg-white/10 transition-colors">
                    ULTRA DETAILED
                 </button>
              </div>
            </motion.div>

            {/* Bottom Two Driver Cards */}
            <div className="grid grid-cols-2 gap-4">
              {/* Dark Hallway */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative aspect-[4/5] overflow-hidden rounded-lg bg-[#0a0a0a] border border-white/10"
              >
                <img
                  src="/assets/images/project-2.jpg"
                  alt="Dark Hallway"
                  className="absolute inset-0 h-full w-full object-cover opacity-60"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#000] via-transparent to-transparent" />
                
                <div className="absolute bottom-6 left-6 right-6">
                  <p className="text-[10px] uppercase tracking-widest text-white/60 mb-1">PSYCHOLOGICAL FEAR ▲</p>
                  <h3 className="text-2xl font-bold text-white tracking-tighter mb-2">
                    DARK HALLWAY
                  </h3>
                  <p className="text-[10px] text-white/40 mb-4 line-clamp-2">
                    Person standing in a dark hallway, barely visible. Dim light at the end of the corridor.
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="h-6 w-6 rounded-sm bg-white/20 flex items-center justify-center text-[10px]">�</div>
                    <span className="text-xs font-medium text-white/90">Eerie Atmosphere</span>
                  </div>
                </div>
              </motion.div>

              {/* Divine Presence */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative aspect-[4/5] overflow-hidden rounded-lg bg-[#1a140a] border border-white/10"
              >
                <img
                  src="/assets/images/project-3.jpg"
                  alt="Divine Presence"
                  className="absolute inset-0 h-full w-full object-cover opacity-70"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1a140a] via-transparent to-transparent" />
                
                <div className="absolute bottom-6 left-6 right-6">
                  <p className="text-[10px] uppercase tracking-widest text-yellow-500/80 mb-1">TRANSCENDENT ▲</p>
                  <h3 className="text-2xl font-bold text-white tracking-tighter mb-2">
                    SACRED REALM
                  </h3>
                  <p className="text-[10px] text-white/40 mb-4 line-clamp-2">
                    A divine presence emerging in a sacred environment with powerful volumetric god rays.
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="h-6 w-6 rounded-sm bg-yellow-500/20 flex items-center justify-center text-[10px]">✨</div>
                    <span className="text-xs font-medium text-white/90">Mystical Aura</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Right Column: Tall Telemetry Card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative h-full overflow-hidden rounded-lg bg-[#050505] border border-white/5 flex flex-col p-8"
          >
            <div className="flex items-center justify-between mb-12">
               <div className="flex items-center gap-3">
                  <div className="h-6 w-6 rounded-full bg-yellow-500/20 flex items-center justify-center border border-yellow-500/30">
                     <span className="text-[10px]">🕉️</span>
                  </div>
                  <span className="text-xs uppercase tracking-widest text-white/60">DIVINE REALISM</span>
               </div>
               <div className="flex gap-6">
                  <div className="flex items-center gap-2">
                     <div className="h-2 w-2 rounded-full bg-white/40" />
                     <span className="text-[10px] text-white/60 font-medium tracking-widest">ARRI ALEXA</span>
                  </div>
                  <div className="flex items-center gap-2">
                     <div className="h-2 w-2 rounded-full bg-yellow-400" />
                     <span className="text-[10px] text-yellow-400 font-bold tracking-widest">8K DETAIL</span>
                  </div>
               </div>
            </div>

            <div className="flex-1 relative flex flex-col items-center justify-center py-12">
               <img
                 src="/assets/images/project-4.jpg"
                 alt="Cosmic Being"
                 className="h-[400px] w-auto object-contain drop-shadow-[0_0_30px_rgba(255,215,0,0.2)]"
               />
               <div className="absolute left-0 bottom-1/4">
                  <h2 className="text-[80px] font-black text-white leading-none tracking-tighter opacity-100">DIVINE</h2>
                  <h2 className="text-[80px] font-black text-white/20 leading-none tracking-tighter -mt-6">REALISM</h2>
               </div>
            </div>

            <div className="mt-auto flex items-center justify-between pt-8 border-t border-white/5">
               <div className="flex items-center gap-3">
                  <div className="h-2 w-2 bg-yellow-400 transform rotate-45" />
                  <span className="text-[10px] uppercase tracking-widest text-white/60">Powerful volumetric god rays breaking through darkness</span>
               </div>
               <span className="text-xs font-bold text-yellow-400">85MM</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Projects
