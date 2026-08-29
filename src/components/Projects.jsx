import { motion } from "framer-motion"
import { projects } from "@/data"
import ProjectCard from "@/components/ProjectCard"

export default function Projects() {
  return (
    <section id="projects" className="bg-white">
      <div className="max-w-7xl mx-auto px-6 pt-16 pb-4 text-center">
        <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} className="font-black uppercase text-5xl tracking-tighter">
          Selected <span className="bg-brand-yellow px-3 border-3 border-black rounded-xl">Projects</span>
        </motion.h2>
        <p className="font-medium mt-3">Each project fills 100% view — scroll one by one. Inner cards use per-project accent.</p>
      </div>

      <div className="relative">
        {projects.map((p, i) => (
          <div key={p.id} className="min-h-[100svh] h-screen sticky top-0 flex items-center bg-white border-t-4 border-black overflow-hidden" style={{ zIndex: i + 1 }}>
            <motion.div
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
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
