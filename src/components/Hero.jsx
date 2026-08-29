import { motion } from "framer-motion"
import { ArrowRight, Download, CodeXml, Briefcase, Camera, Mail, Share2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { hero } from "@/data"

const iconMap = { github: CodeXml, linkedin: Briefcase, instagram: Camera, mail: Mail }

export default function Hero() {
  const handleCvClick = async (e) => {
    try {
      const res = await fetch(hero.cv, { method: "HEAD" })
      if (!res.ok) {
        e.preventDefault()
        alert("CV coming soon — add file to public/cv.pdf")
      }
    } catch { /* ignore, let download attempt */ }
  }

  return (
    <section className="bg-white">
      <div className="max-w-7xl mx-auto px-6 py-16 md:py-20 grid md:grid-cols-2 gap-10 items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ staggerChildren: 0.1, delayChildren: 0.1 }}
          className="space-y-6"
        >
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false }} transition={{ delay: 0.1 }}>
            <Badge variant="white" size="lg" className="mb-4">Available for work ●</Badge>
            <h1 className="font-black uppercase tracking-tighter leading-[0.9] text-5xl md:text-6xl lg:text-7xl">
              {hero.headline} <span className="inline-block bg-black text-white px-3 py-1 rounded-xl rotate-1">{hero.name}</span>
            </h1>
            <p className="mt-2 font-black text-xl md:text-2xl uppercase text-black/70">{hero.role}</p>
          </motion.div>

          <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: false }} transition={{ delay: 0.2 }} className="font-medium text-lg max-w-xl text-black/80 leading-relaxed">
            {hero.sub}
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false }} transition={{ delay: 0.3 }} className="flex flex-wrap gap-3 pt-2">
            <a href={hero.cv} download onClick={handleCvClick}>
              <Button variant="coral" size="lg" className="gap-2">
                <Download size={18} /> Download CV
              </Button>
            </a>
            <a href="#projects">
              <Button variant="white" size="lg" className="gap-2">
                View Projects <ArrowRight size={18} />
              </Button>
            </a>
          </motion.div>

          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: false }} transition={{ delay: 0.4 }} className="flex gap-3 pt-2">
            {hero.socials.map((s) => {
              const Icon = iconMap[s.icon] || Share2
              return (
                <a key={s.name} href={s.url} target="_blank" rel="noreferrer" aria-label={s.name} className="h-11 w-11 flex items-center justify-center bg-white border-3 border-black rounded-xl shadow-brutal-sm hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-brutal transition-all">
                  <Icon size={18} />
                </a>
              )
            })}
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95, rotate: 0 }}
          whileInView={{ opacity: 1, scale: 1, rotate: 2 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ type: "spring", stiffness: 120, damping: 15 }}
          className="relative"
        >
          <div className="relative bg-white border-4 border-black rounded-[2rem] shadow-brutal-lg overflow-hidden aspect-[4/5] md:aspect-[4/4.5]">
            <img
              src={hero.image}
              alt={hero.name}
              onError={(e) => { e.currentTarget.src = "/placeholder.jpg"; e.currentTarget.style.background = "#FFE4E6" }}
              className="h-full w-full object-cover"
            />
            <div className="absolute bottom-4 left-4 right-4 bg-brand-mint border-4 border-black rounded-2xl p-4 shadow-brutal flex items-center justify-between">
              <div>
                <p className="font-black uppercase leading-none">Jakarta, ID</p>
                <p className="text-sm font-medium">Open to freelance</p>
              </div>
              <span className="h-3 w-3 bg-green-500 rounded-full border-2 border-black animate-pulse" />
            </div>
          </div>

          {/* Decorative */}
          <div className="absolute -top-4 -right-2 bg-brand-coral border-4 border-black rounded-2xl px-4 py-2 font-black uppercase rotate-3 shadow-brutal-sm hidden md:block">
            ★ 4.9/5
          </div>
          <div className="absolute -bottom-2 -left-2 bg-brand-purple border-4 border-black rounded-2xl px-3 py-2 font-black text-sm uppercase -rotate-2 shadow-brutal-sm hidden md:block">
            28+ Projects
          </div>
          <div className="absolute top-1/2 -left-6 h-10 w-10 bg-brand-pink border-3 border-black rounded-full hidden lg:block" />
        </motion.div>
      </div>
    </section>
  )
}
