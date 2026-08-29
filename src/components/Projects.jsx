import { motion } from "framer-motion"
import { projects } from "@/data"
import ProjectCard from "@/components/ProjectCard"

export default function Projects() {
  return (
    <section id="projects" className="bg-white">
      {/* Title block — white + grid bg, scroll spacer before showcase */}
      <div className="relative bg-white overflow-hidden border-b-4 border-black">
        <div className="absolute inset-0 grid-bg opacity-40" aria-hidden />
        <div className="absolute inset-0 bg-gradient-to-b from-white/30 via-transparent to-white/80" aria-hidden />
        <div className="relative max-w-6xl mx-auto px-6 pt-24 pb-20 md:pt-36 md:pb-28 text-center">
          {/* emojis around */}
          <motion.span animate={{ y: [-6, 6, -6], rotate: [-6, 6, -6] }} transition={{ duration: 3, repeat: Infinity }} className="absolute hidden md:flex left-[4%] top-[18%] bg-white border-3 border-black rounded-2xl h-14 w-14 items-center justify-center text-3xl shadow-brutal">💥</motion.span>
          <motion.span animate={{ y: [6, -6, 6], rotate: [5, -5, 5] }} transition={{ duration: 3.5, repeat: Infinity, delay: 0.3 }} className="absolute hidden md:flex right-[6%] top-[12%] bg-brand-mint border-3 border-black rounded-2xl h-12 w-12 items-center justify-center text-2xl shadow-brutal">🚀</motion.span>
          <motion.span animate={{ y: [-4, 4, -4] }} transition={{ duration: 4, repeat: Infinity, delay: 0.6 }} className="absolute hidden md:flex left-[8%] bottom-[18%] bg-brand-purple border-3 border-black rounded-xl h-10 w-10 items-center justify-center text-xl shadow-brutal-sm">🎨</motion.span>
          <motion.span animate={{ y: [4, -4, 4] }} transition={{ duration: 3.2, repeat: Infinity, delay: 0.9 }} className="absolute hidden md:flex right-[10%] bottom-[14%] bg-brand-pink border-3 border-black rounded-xl h-11 w-11 items-center justify-center text-2xl shadow-brutal-sm">⚡</motion.span>

          <motion.h2 initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.4 }} transition={{ duration: 0.7 }} className="font-black tracking-tighter leading-[1.15] text-5xl md:text-7xl lg:text-[4.8rem]">
            <motion.span initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="block">I Build experiences</motion.span>
            <motion.span initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="block">that are <span className="inline-block bg-brand-yellow border-4 border-black px-4 py-1.5 rounded-xl rotate-1 shadow-brutal">bold,</span></motion.span>
            <motion.span initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 }} className="block"><span className="inline-block bg-brand-mint border-4 border-black px-4 py-1.5 rounded-xl -rotate-1 shadow-brutal">scalable,</span> and <span className="inline-block bg-brand-coral text-white border-4 border-black px-4 py-1.5 rounded-xl rotate-1 shadow-brutal">tailored</span></motion.span>
            <motion.span initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.4 }} className="block">to your needs.</motion.span>
          </motion.h2>
          <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.5, duration: 0.5 }} className="font-bold text-xl md:text-2xl mt-8 text-black/70">
            Here&apos;s what i&apos;ve been working on ↓
          </motion.p>

          {/* scroll spacer — more entering */}
          <div className="h-16 md:h-24" aria-hidden />
          <motion.div initial={{ opacity: 0, scale: 0 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.6, type: "spring" }} className="mx-auto h-3 w-32 bg-black rounded-full opacity-10" />
        </div>
      </div>

      {/* Showcase — scroll stacking: each 100% freezes, next stacks on top */}
      <div className="relative">
        {projects.map((p, i) => (
          <div
            key={p.id}
            className="min-h-[100svh] h-screen sticky top-0 flex items-center bg-white border-t-4 border-black overflow-hidden"
            style={{ zIndex: i + 1, top: `${i * 12}px` }}
          >
            <motion.div
              initial={{ y: 30, scale: 0.98, opacity: 0.8 }}
              whileInView={{ y: 0, scale: 1, opacity: 1 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="w-full"
            >
              <ProjectCard project={p} index={i} splitV3 />
            </motion.div>
          </div>
        ))}
        <div className="h-[5vh] bg-white" aria-hidden />
      </div>
    </section>
  )
}
