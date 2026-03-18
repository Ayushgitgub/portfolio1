import { motion, AnimatePresence } from 'framer-motion'

const Loader = ({ isLoading }) => {
  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.6 } }}
          className="fixed inset-0 z-[120] flex items-center justify-center bg-[#05070b]"
        >
          <div className="relative flex flex-col items-center gap-6">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 2.4, ease: 'linear' }}
              className="h-24 w-24 rounded-full border border-white/10 border-t-blue-400 border-r-purple-400"
            />
            <div className="text-center">
              <p className="text-xs uppercase tracking-[0.45em] text-slate-500">Loading</p>
              <h2 className="mt-2 text-lg font-medium text-white">Cinematic Portfolio</h2>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default Loader
