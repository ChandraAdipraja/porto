import { projects } from "@/data"
import ProjectCard from "@/components/ProjectCard"

export default function Projects() {
  return (
    <section id="projects" className="bg-[#FFDFEB] border-b-4 border-black">
      <div className="max-w-7xl mx-auto px-6 py-16 md:py-20">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <h2 className="font-black uppercase text-4xl md:text-5xl tracking-tighter">
            Selected <span className="bg-brand-purple px-3 border-3 border-black rounded-xl inline-block">Projects</span>
          </h2>
          <p className="font-medium max-w-md">4 real builds — replace images/links via <code className="bg-white border-2 border-black rounded px-2 py-1 text-sm font-black">src/data.js</code></p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
