import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'

const Modal = ({ isOpen, onClose, item }) => {
  return (
    <AnimatePresence>
      {isOpen && item && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 20 }}
            transition={{ duration: 0.28 }}
            className="relative w-full max-w-5xl overflow-hidden rounded-3xl border border-white/10 bg-[#080b12]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={onClose}
              className="absolute right-4 top-4 z-10 rounded-full border border-white/10 bg-black/50 p-2 text-white transition hover:bg-white/10"
            >
              <X size={18} />
            </button>

            <div className="grid gap-0 md:grid-cols-[1.5fr_0.8fr]">
              <div className="relative aspect-[4/3] w-full bg-black">
                <img src={item.image} alt={item.title} className="h-full w-full object-cover" />
              </div>
              <div className="flex flex-col justify-center p-6 sm:p-8">
                <p className="text-xs uppercase tracking-[0.3em] text-blue-300/80">Preview</p>
                <h3 className="mt-3 text-2xl font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-sm text-slate-400">{item.category}</p>
                <p className="mt-6 text-sm leading-7 text-slate-300">
                  Replace this text with your real artwork story, visual intent, prompt direction, or creative notes.
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default Modal
