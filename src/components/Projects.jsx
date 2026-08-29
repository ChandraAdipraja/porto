import { motion } from "framer-motion"
import { projects } from "@/data"
import ProjectCard from "@/components/ProjectCard"

export default function Projects() {
  return (
    <section id="projects" className="bg-white border-y-4 border-black">
      <div className="max-w-7xl mx-auto px-6 py-16 md:py-20">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.5 }} className="text-center mb-10">
          <h2 className="font-black uppercase text-5xl tracking-tighter">
            Selected <span className="bg-brand-yellow px-3 border-3 border-black rounded-xl">Projects</span>
          </h2>
          <p className="font-medium mt-3">4 builds — left info card, right preview. Scroll down keeps content.</p>
        </motion.div>

        <div className="flex flex-col gap-10 max-w-6xl mx-auto">
          {projects.map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
            >
              <ProjectCard project={p} index={i} split />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
