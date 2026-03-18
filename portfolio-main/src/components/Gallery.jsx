import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react'
import SectionHeading from './SectionHeading'
import Modal from './Modal'
import { siteData } from '../data/portfolioData'

const Gallery = () => {
  const [selectedItem, setSelectedItem] = useState(null)
  const [activeCategory, setActiveCategory] = useState('All')
  const [currentIndex, setCurrentIndex] = useState(0)
  
  const categories = ['All', ...new Set(siteData.gallery.map(item => item.category))]
  const filteredGallery = activeCategory === 'All' 
    ? siteData.gallery 
    : siteData.gallery.filter(item => item.category === activeCategory)

  // Reset index when category changes
  useEffect(() => {
    setCurrentIndex(0)
  }, [activeCategory])

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % filteredGallery.length)
  }

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + filteredGallery.length) % filteredGallery.length)
  }

  return (
    <section id="gallery" className="section-shell py-20 sm:py-28 overflow-hidden">
      <SectionHeading
        label="GALLERY"
        title="My Visual Diary"
        description="See the world through my lens: adventures in photos and videos"
        centered
      />

      {/* Categories */}
      <div className="mt-10 flex flex-wrap justify-center items-center gap-3">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={`rounded-full px-6 py-2.5 text-sm font-medium transition-all duration-300 border ${
              activeCategory === category
                ? 'bg-[#0a0c14] text-white border-white/20'
                : 'bg-transparent text-[#64748b] border-transparent hover:text-white'
            }`}
          >
            {category}
          </button>
        ))}
        <button className="flex items-center gap-2 rounded-full border border-black bg-white px-6 py-2.5 text-sm font-medium text-black transition-all hover:bg-white/90">
          View More <ArrowRight size={16} />
        </button>
      </div>

      {/* Slider */}
      <div className="relative mt-16 flex items-center justify-center h-[550px]">
        <div className="flex items-center justify-center w-full max-w-[1400px] px-4 relative overflow-visible">
          <AnimatePresence mode="popLayout" initial={false}>
            {[-2, -1, 0, 1, 2].map((offset) => {
              const index = (currentIndex + offset + filteredGallery.length) % filteredGallery.length
              const item = filteredGallery[index]
              const isActive = offset === 0
              const isAdjacent = Math.abs(offset) === 1
              const isFar = Math.abs(offset) === 2

              return (
                <motion.div
                  key={`${item.id}-${offset}`}
                  initial={{ opacity: 0, scale: 0.6, x: offset * 150 }}
                  animate={{ 
                    opacity: isActive ? 1 : isAdjacent ? 0.6 : 0.2, 
                    scale: isActive ? 1.1 : isAdjacent ? 0.85 : 0.7,
                    x: offset * 220,
                    zIndex: 10 - Math.abs(offset),
                    filter: isActive ? 'none' : 'blur(2px)'
                  }}
                  exit={{ opacity: 0, scale: 0.6, x: -offset * 150 }}
                  transition={{ duration: 0.5, ease: 'easeOut' }}
                  onClick={() => isActive && setSelectedItem(item)}
                  className={`absolute aspect-[3/4.2] w-[240px] sm:w-[340px] overflow-hidden rounded-[32px] cursor-pointer shadow-2xl transition-shadow duration-500 ${
                    isActive ? 'ring-1 ring-white/30 shadow-white/10' : ''
                  }`}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover"
                  />
                  {isActive && (
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent">
                      <div className="absolute bottom-8 left-0 w-full px-6 flex flex-col items-center">
                         <div className="h-10 w-10 rounded-full bg-white/10 backdrop-blur-xl border border-white/20 flex items-center justify-center mb-2">
                           <div className="h-4 w-4 rounded-full bg-white shadow-[0_0_12px_rgba(255,255,255,0.8)]" />
                         </div>
                         <p className="text-[10px] uppercase tracking-[0.3em] text-white/60 mb-1">{item.category}</p>
                         <h3 className="text-lg font-medium text-white">{item.title}</h3>
                      </div>
                    </div>
                  )}
                </motion.div>
              )
            })}
          </AnimatePresence>
        </div>
      </div>

      {/* Navigation */}
      <div className="mt-12 flex justify-center gap-6">
        <button
          onClick={handlePrev}
          className="group flex h-14 w-14 items-center justify-center rounded-full border border-white/10 bg-white/[0.02] text-white transition-all hover:bg-white hover:text-black"
        >
          <ChevronLeft size={24} />
        </button>
        <button
          onClick={handleNext}
          className="group flex h-14 w-14 items-center justify-center rounded-full border border-white/10 bg-white/[0.02] text-white transition-all hover:bg-white hover:text-black"
        >
          <ChevronRight size={24} />
        </button>
      </div>

      <Modal isOpen={!!selectedItem} onClose={() => setSelectedItem(null)} item={selectedItem} />
    </section>
  )
}

export default Gallery
