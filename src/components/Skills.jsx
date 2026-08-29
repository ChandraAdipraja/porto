import { motion } from "framer-motion"
import { Badge } from "@/components/ui/badge"
import { skillGroups } from "@/data"
import * as Icons from "lucide-react"

import Marquee from "@/components/Marquee"

export default function Skills() {
  return (
    <section id="skills" className="bg-black border-t-4 border-black text-white relative overflow-hidden">
      {/* marquee dropped directly into black — top border black explicit, clipped to prevent horizontal scroll */}
      <div className="relative z-10 rotate-[-1.2deg] origin-center scale-[1.02] -mx-1 border-t-4 border-black overflow-hidden">
        <Marquee text="TOOLS & TECH — TOOLS & TECH — TOOLS & TECH — TOOLS & TECH —" repeat={6} bg="bg-brand-yellow" color="text-black" className="border-y-4 border-black shadow-brutal py-5 text-2xl md:text-3xl" />
      </div>
      {/* grid bg subtle on black */}
      <div className="absolute inset-0 grid-bg-white opacity-[0.06]" aria-hidden />
      <div className="relative max-w-7xl mx-auto px-6 py-16 md:py-20 pt-20">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="text-center mb-10">
          <h2 className="font-black uppercase text-5xl tracking-tighter">
            Skills <span className="bg-brand-yellow text-black px-3 border-3 border-white rounded-xl rotate-1 inline-block">Stack</span>
          </h2>
          <p className="font-medium mt-3 text-white/80">Frontend • Backend • Tools — colorful cards on black</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {skillGroups.map((group, gi) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: gi * 0.12, duration: 0.5 }}
              className="border-4 border-black rounded-3xl p-6 shadow-brutal"
              style={{ background: group.bg }}
            >
              <h3 className="font-black uppercase text-xl mb-4 bg-white text-black border-3 border-black rounded-xl px-4 py-2 inline-block shadow-brutal-sm">{group.title}</h3>
              <div className="grid grid-cols-1 gap-3">
                {group.items.map((s, i) => {
                  const Icon = Icons[s.icon] || Icons.Code2
                  return (
                    <motion.div
                      key={s.name}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: gi * 0.1 + i * 0.05 }}
                      className="bg-white border-3 border-black rounded-xl p-3 flex items-center gap-3 shadow-brutal-sm"
                    >
                      <span className="h-10 w-10 rounded-lg border-2 border-black flex items-center justify-center text-black" style={{ background: s.bg }}><Icon size={18} /></span>
                      <span className="font-black uppercase text-sm text-black">{s.name}</span>
                      <Badge variant="white" size="sm" className="ml-auto text-black">Pro</Badge>
                    </motion.div>
                  )
                })}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
