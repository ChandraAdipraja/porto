import { motion } from "framer-motion"
import { Badge } from "@/components/ui/badge"
import { skills } from "@/data"
import * as Icons from "lucide-react"

export default function Skills() {
  return (
    <section id="skills" className="bg-brand-mint border-y-4 border-black">
      <div className="max-w-7xl mx-auto px-6 py-16 md:py-20">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <h2 className="font-black uppercase text-4xl md:text-5xl tracking-tighter">
            Skills <span className="bg-white px-3 border-3 border-black rounded-xl rotate-1 inline-block">& Stack</span>
          </h2>
          <p className="font-medium text-lg max-w-md">12 tools I use daily — from design tokens to deploy.</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {skills.map((s, i) => {
            const Icon = Icons[s.icon] || Icons.Code2
            return (
              <motion.div
                key={s.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05, duration: 0.3 }}
                whileHover={{ y: -4 }}
                className="bg-white border-3 border-black rounded-2xl p-5 shadow-brutal-sm hover:shadow-brutal flex flex-col gap-3"
                style={{ background: "white" }}
              >
                <div className="h-12 w-12 rounded-xl border-3 border-black flex items-center justify-center shadow-brutal-sm" style={{ background: s.bg }}>
                  <Icon size={22} />
                </div>
                <p className="font-black uppercase tracking-tight">{s.name}</p>
                <Badge variant="white" size="sm" className="self-start">Level: Pro</Badge>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
