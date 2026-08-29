import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"

const roles = ["front-end developer", "creative designer", "content creator", "chandra adipraja"]
const gifts = ["rocket.gif", "design.gif", "game.gif", "arrow.gif"]

export default function SplashScreen({ onComplete }) {
  const [index, setIndex] = useState(0)
  const [progress, setProgress] = useState(0)
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    const interval = setInterval(() => setIndex((prev) => (prev + 1) % roles.length), 3000)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) { clearInterval(interval); return 100 }
        return prev + 1
      })
    }, 110)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    if (progress === 100) {
      const t = setTimeout(() => setIsVisible(false), 500)
      return () => clearTimeout(t)
    }
  }, [progress])

  useEffect(() => {
    if (!isVisible && onComplete) {
      const t = setTimeout(() => onComplete(), 600) // after exit y:100% 0.5s + delay
      return () => clearTimeout(t)
    }
  }, [isVisible, onComplete])

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="bg-cream flex items-center justify-center fixed inset-0 w-full h-full z-[60] overflow-hidden"
          initial={{ y: 0 }}
          exit={{ y: "100%", transition: { delay: 0.3, duration: 0.6, ease: "easeInOut" } }}
        >
          {/* grid bg */}
          <div className="absolute inset-0 grid-bg opacity-30" aria-hidden />
          {/* brutal blobs */}
          <div className="absolute -top-10 -left-10 h-32 w-32 bg-brand-yellow border-4 border-black rounded-3xl rotate-6 hidden md:block" aria-hidden />
          <div className="absolute -bottom-10 -right-10 h-40 w-40 bg-brand-mint border-4 border-black rounded-full hidden md:block" aria-hidden />

          <motion.div
            className="relative flex flex-col lg:flex-row items-center gap-4 bg-white border-4 border-black rounded-3xl shadow-brutal-lg p-8 md:p-12 max-w-3xl mx-6"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <motion.span
              className="bg-black text-white px-5 py-2 rounded-xl border-3 border-black font-black text-xl lg:text-3xl tracking-tighter"
              initial={{ opacity: 0, scale: 0, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              I&apos;M
            </motion.span>

            <div className="relative flex items-center min-w-[280px] lg:min-w-[420px] h-[70px] lg:h-[80px] overflow-hidden bg-cream border-4 border-black rounded-2xl shadow-brutal-sm px-4">
              <AnimatePresence mode="wait">
                <motion.div
                  key={roles[index]}
                  initial={{ y: 40, opacity: 0 }}
                  animate={{ y: 0, opacity: 1, transition: { duration: 0.3 } }}
                  exit={{ y: -40, opacity: 0, transition: { duration: 0.3 } }}
                  className="flex items-center gap-3 absolute"
                >
                  <span className="font-black uppercase tracking-tight text-lg lg:text-2xl whitespace-nowrap">{roles[index]}</span>
                  <span className="h-12 w-12 lg:h-16 lg:w-16 bg-white border-3 border-black rounded-xl flex items-center justify-center overflow-hidden shrink-0 shadow-brutal-sm">
                    <img src={`/images/gifts/${gifts[index]}`} alt="Gift" className="w-full h-full object-contain" onError={(e) => { e.currentTarget.style.display = "none"; e.currentTarget.parentElement.textContent = ["🚀","🎨","🎮","➜"][index] }} />
                  </span>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>

          <div className="fixed bottom-0 left-0 w-full bg-white border-t-4 border-black p-4">
            <div className="max-w-3xl mx-auto">
              <motion.div
                className="flex justify-center font-black text-lg"
                initial={{ scale: 1 }}
                animate={{ scale: 1 + progress / 400 }}
              >
                {progress}%
              </motion.div>
              <div className="w-full h-4 bg-cream border-3 border-black rounded-full overflow-hidden mt-1 shadow-brutal-sm">
                <motion.div
                  className="h-full bg-brand-yellow border-r-3 border-black"
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.1 }}
                />
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
