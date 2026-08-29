import { motion } from "framer-motion"
import { about } from "@/data"

const floatEmojis = ["😎", "💻", "🎨", "🚀", "⚡", "✨", "🔥", "💡"]

export default function About() {
  return (
    <section id="about" className="relative bg-white overflow-hidden py-20 md:py-28">
      {/* Grid bg with opacity fade top low -> visible */}
      <div className="absolute inset-0 grid-bg" style={{ maskImage: "linear-gradient(to bottom, transparent 0%, black 25%, black 100%)", WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, black 25%, black 100%)" }} aria-hidden />
      {/* Huge background text */}
      <div className="relative max-w-7xl mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="font-black uppercase tracking-tighter leading-[0.8] text-[14vw] md:text-[11vw] text-center select-none"
        >
          WHO <span className="inline-block bg-brand-yellow border-4 border-black px-4 rounded-2xl rotate-1">AM I</span> ?
        </motion.h2>

        {/* Floating emojis around */}
        {floatEmojis.map((e, i) => (
          <motion.span
            key={i}
            className="absolute hidden md:flex h-12 w-12 items-center justify-center bg-white border-3 border-black rounded-2xl text-2xl shadow-brutal-sm"
            style={{
              left: `${[8, 88, 5, 90, 15, 82, 10, 85][i]}%`,
              top: `${[10, 15, 45, 50, 70, 75, 85, 5][i]}%`,
              rotate: [-6, 8, -4, 6, 10, -8, 5, -5][i],
            }}
            animate={{ y: [-6, 6, -6] }}
            transition={{ duration: 3 + i * 0.3, repeat: Infinity, ease: "easeInOut" }}
          >
            {e}
          </motion.span>
        ))}

        {/* Center description */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="relative z-10 max-w-3xl mx-auto mt-10 bg-cream border-4 border-black rounded-3xl p-8 md:p-10 shadow-brutal-lg text-center"
        >
          {about.bio.map((p, i) => (
            <p key={i} className="font-medium text-lg leading-relaxed text-black/80 mb-4 last:mb-0">{p}</p>
          ))}
          <div className="flex flex-wrap justify-center gap-2 mt-6">
            {about.facts.map((f) => (
              <span key={f} className="bg-white border-3 border-black rounded-full px-4 py-2 text-sm font-black">● {f}</span>
            ))}
          </div>
        </motion.div>

        {/* Flying cards around description */}
        <div className="relative h-[280px] md:h-[220px] mt-8 hidden md:block">
          {about.stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 30, rotate: 0 }}
              whileInView={{ opacity: 1, y: 0, rotate: [-4, 4, -4][i] || 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              animate={{ y: [-4, 4, -4] }}
              style={{ background: s.bg }}
              className="absolute border-4 border-black rounded-2xl p-5 shadow-brutal w-[200px]"
              // positions: spread around
            >
              <p className="font-black text-3xl leading-none">{s.value}</p>
              <p className="font-black uppercase text-xs tracking-tight">{s.label}</p>
            </motion.div>
          ))}
          {/* manual placements via inline style override in tailwind arbitrary doesn't work dynamic, use style */}
          <style>{`
            #about .absolute:nth-of-type(1){ left: 6%; top: 10%; }
            #about .absolute:nth-of-type(2){ right: 6%; top: 5%; }
            #about .absolute:nth-of-type(3){ left: 50%; transform: translateX(-50%); bottom: 10%; }
          `}</style>
        </div>

        {/* Mobile stacked stats */}
        <div className="grid md:hidden grid-cols-1 gap-4 mt-6">
          {about.stats.map((s, i) => (
            <motion.div
              key={s.label + "-m"}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              style={{ background: s.bg }}
              className="border-4 border-black rounded-2xl p-5 shadow-brutal flex items-center justify-between"
            >
              <div><p className="font-black text-3xl">{s.value}</p><p className="font-black uppercase text-xs">{s.label}</p></div>
              <span className="h-10 w-10 bg-white border-3 border-black rounded-xl flex items-center justify-center font-black">↗</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
