import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import Marquee from "@/components/Marquee"
import { about } from "@/data"

export default function About() {
  return (
    <section id="about" className="bg-white">
      <Marquee text="ABOUT • ABOUT • ABOUT • ABOUT •" repeat={6} />
      <div className="max-w-7xl mx-auto px-6 py-16 md:py-20">
        <div className="grid md:grid-cols-2 gap-10 items-start">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
            <h2 className="font-black uppercase text-4xl md:text-5xl tracking-tighter leading-none mb-6">
              Who <span className="bg-brand-yellow px-2 border-3 border-black rounded-xl">I Am</span>
            </h2>
            <div className="space-y-4 font-medium text-lg leading-relaxed text-black/80">
              {about.bio.map((p, i) => <p key={i}>{p}</p>)}
            </div>
            <div className="mt-8 flex flex-wrap gap-2">
              {about.facts.map((f) => (
                <span key={f} className="bg-cream border-3 border-black rounded-full px-4 py-2 text-sm font-black">● {f}</span>
              ))}
            </div>
          </motion.div>

          <div className="grid grid-cols-1 gap-4">
            {about.stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.4 }}
              >
                <Card style={{ background: s.bg }} className="hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-brutal-lg transition-all">
                  <CardContent className="p-6 flex items-center justify-between">
                    <div>
                      <p className="font-black text-4xl leading-none">{s.value}</p>
                      <p className="font-black uppercase text-sm tracking-tight">{s.label}</p>
                    </div>
                    <span className="h-12 w-12 rounded-2xl bg-white border-3 border-black flex items-center justify-center font-black text-xl">↗</span>
                  </CardContent>
                </Card>
              </motion.div>
            ))}

            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 }}>
              <Card className="bg-black text-white border-black">
                <CardContent className="p-6">
                  <p className="font-black uppercase text-lg leading-none">Fun stack</p>
                  <p className="text-sm font-medium text-white/80 mt-2">React • Tailwind • Motion • Three.js — colorful, fast, accessible. YAGNI, but never boring.</p>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
