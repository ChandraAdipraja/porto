import { motion } from "framer-motion"
import { ExternalLink, CodeXml } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

export default function ProjectCard({ project, index, splitV3 = false, split = false }) {
  // V3: 100vh split, no outer card, inner cards per element with per-project accent
  if (splitV3) {
    const rotations = ["-rotate-1", "rotate-1", "-rotate-2", "rotate-2"]
    const rot = rotations[index % 4]
    const emojis = [["🎨", "⚡", "🚀"], ["💻", "🔥", "✨"], ["📊", "🎯", "💡"], ["🛒", "📱", "🌈"]][index % 4]
    return (
      <div className="relative max-w-6xl mx-auto px-6 py-6 md:py-8 flex flex-col md:flex-row gap-8 items-center w-full">
        {/* floating emojis background */}
        <motion.span animate={{ y: [-5, 5, -5], rotate: [-4, 4, -4] }} transition={{ duration: 3, repeat: Infinity }} className="absolute hidden lg:flex -top-2 left-[18%] bg-white border-3 border-black rounded-2xl h-12 w-12 items-center justify-center text-2xl shadow-brutal-sm">{emojis[0]}</motion.span>
        <motion.span animate={{ y: [5, -5, 5], rotate: [4, -4, 4] }} transition={{ duration: 3.5, repeat: Infinity, delay: 0.5 }} className="absolute hidden lg:flex top-[12%] right-[22%] bg-brand-pink border-3 border-black rounded-2xl h-10 w-10 items-center justify-center text-xl shadow-brutal-sm">{emojis[1]}</motion.span>
        <motion.span animate={{ y: [-4, 6, -4] }} transition={{ duration: 4, repeat: Infinity, delay: 1 }} className="absolute hidden lg:flex bottom-[10%] right-[18%] bg-brand-mint border-3 border-black rounded-xl h-9 w-9 items-center justify-center text-lg shadow-brutal-sm">{emojis[2]}</motion.span>

        {/* Left stack — 4 inner cards */}
        <div className="md:w-1/2 flex flex-col gap-4 relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.05 }} className={`border-4 border-black rounded-2xl p-6 shadow-brutal ${rot}`} style={{ background: project.accent }}>
            <span className="bg-white border-2 border-black rounded-full px-3 py-1 text-xs font-black">0{index + 1}</span>
            <h3 className="font-black uppercase tracking-tight text-4xl md:text-[2.6rem] mt-3 leading-[0.9]">{project.title}</h3>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.12 }} className="bg-cream border-4 border-black rounded-2xl p-6 shadow-brutal">
            <p className="font-medium text-lg leading-relaxed">{project.description}</p>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.18 }} className="bg-white border-4 border-black rounded-2xl p-4 shadow-brutal flex flex-wrap gap-2">
            {project.tags.map((t) => <Badge key={t} variant="white" size="sm" className="border-2">{t}</Badge>)}
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.24 }} className="flex gap-3">
            <a href={project.links.demo} target="_blank" rel="noreferrer"><Button variant="coral" size="lg" className="gap-2 shadow-brutal text-base px-8"><ExternalLink size={18} /> View Site</Button></a>
            <a href={project.links.github} target="_blank" rel="noreferrer"><Button variant="white" size="lg" className="gap-2 text-base"><CodeXml size={18} /> Code</Button></a>
          </motion.div>
        </div>

        {/* Right image — rotated colorful */}
        <motion.div initial={{ opacity: 0, scale: 0.96 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.2, duration: 0.5 }} className="md:w-1/2 w-full relative z-10">
          <div className={`border-4 border-black rounded-3xl shadow-brutal-lg overflow-hidden bg-white aspect-[16/10] md:aspect-[4/3.2] ${rot === "-rotate-1" ? "rotate-1" : "-rotate-1"} hover:rotate-0 transition-transform duration-300`}>
            <img src={project.image} alt={project.title} onError={(e) => { e.currentTarget.style.display = "none"; e.currentTarget.nextSibling.style.display = "flex" }} className="h-full w-full object-cover scale-[1.02]" loading="lazy" />
            <div style={{ display: "none" }} className="h-full w-full items-center justify-center font-black uppercase text-xl bg-cream p-6 text-center">{project.title} Preview</div>
          </div>
          {/* colorful dot accent */}
          <div className="absolute -bottom-3 -right-3 h-6 w-6 bg-brand-yellow border-3 border-black rounded-full hidden md:block" />
          <div className="absolute -top-3 -left-3 h-5 w-5 bg-brand-coral border-3 border-black rounded-full hidden md:block" />
        </motion.div>
      </div>
    )
  }

  if (split) {
    return (
      <div className="border-4 border-black rounded-3xl shadow-brutal-lg overflow-hidden flex flex-col md:flex-row" style={{ background: project.accent }}>
        <div className="md:w-1/2 p-8 flex flex-col gap-4">
          <span className="self-start bg-white border-3 border-black rounded-full px-3 py-1 text-xs font-black">0{index + 1}</span>
          <h3 className="font-black uppercase text-3xl leading-none">{project.title}</h3>
          <p className="font-medium">{project.description}</p>
          <div className="flex flex-wrap gap-2">{project.tags.map((t) => <Badge key={t} variant="white" size="sm">{t}</Badge>)}</div>
          <div className="flex gap-3 pt-2"><a href={project.links.demo} target="_blank" rel="noreferrer"><Button variant="coral">View Site</Button></a><a href={project.links.github} target="_blank" rel="noreferrer"><Button variant="white">Code</Button></a></div>
        </div>
        <div className="md:w-1/2 bg-white border-t-4 md:border-t-0 md:border-l-4 border-black min-h-[280px]"><img src={project.image} alt={project.title} className="h-full w-full object-cover" /></div>
      </div>
    )
  }

  // fallback
  return (
    <div className="border-4 border-black rounded-2xl p-5 shadow-brutal bg-white">
      <h3 className="font-black text-xl">{project.title}</h3>
      <p className="font-medium">{project.description}</p>
    </div>
  )
}
