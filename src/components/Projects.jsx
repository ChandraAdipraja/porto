import { motion } from "framer-motion"
import { projects } from "@/data"
import ProjectCard from "@/components/ProjectCard"

export default function Projects() {
  return (
    <section id="projects" className="bg-[#FFDFEB]">
      <div className="max-w-7xl mx-auto px-6 pt-16 text-center">
        <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false }} className="font-black uppercase text-5xl tracking-tighter">
          Selected <span className="bg-brand-purple px-3 border-3 border-black rounded-xl">Projects</span>
        </motion.h2>
        <p className="font-medium mt-3">Scroll — each project fills 100% view, rises from bottom. Scroll up to hide.</p>
      </div>

      {/* Sticky stack: each project is full viewport height */}
      <div className="relative">
        {projects.map((p, i) => (
          <div key={p.id} className="h-[100vh] sticky top-0 flex items-center justify-center px-6" style={{ zIndex: i + 1, background: p.accent }}>
            <motion.div
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.4 }}
              exit={{ opacity: 0, y: 80 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="w-full max-w-5xl"
            >
              <ProjectCard project={p} index={i} full />
            </motion.div>
          </div>
        ))}
        {/* extra spacer so last project can scroll out */}
        <div className="h-[20vh]" aria-hidden />
      </div>
    </section>
  )
}
