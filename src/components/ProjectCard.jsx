import { ExternalLink, CodeXml } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

export default function ProjectCard({ project, index, split = false }) {
  if (split) {
    return (
      <Card className="overflow-hidden flex flex-col md:flex-row shadow-brutal-lg" style={{ background: project.accent }}>
        {/* Left content */}
        <div className="md:w-1/2 p-8 md:p-10 flex flex-col gap-4 bg-white/0">
          <span className="self-start bg-white border-3 border-black rounded-full px-3 py-1 text-xs font-black">0{index + 1} — {project.tags[0]}</span>
          <h3 className="font-black uppercase tracking-tight text-3xl leading-none">{project.title}</h3>
          <p className="font-medium text-black/80 leading-relaxed">{project.description}</p>
          <div className="flex flex-wrap gap-2">
            {project.tags.map((t) => (
              <Badge key={t} variant="white" size="sm">{t}</Badge>
            ))}
          </div>
          <div className="flex gap-3 pt-4 mt-auto">
            <a href={project.links.demo} target="_blank" rel="noreferrer"><Button variant="coral" size="default" className="gap-2"><ExternalLink size={16} /> View Site</Button></a>
            <a href={project.links.github} target="_blank" rel="noreferrer"><Button variant="white" size="default" className="gap-2"><CodeXml size={16} /> Code</Button></a>
          </div>
        </div>
        {/* Right image */}
        <div className="md:w-1/2 bg-white border-t-4 md:border-t-0 md:border-l-4 border-black relative overflow-hidden min-h-[280px]">
          <img
            src={project.image}
            alt={project.title}
            onError={(e) => { e.currentTarget.style.display = "none"; e.currentTarget.nextSibling.style.display = "flex" }}
            className="h-full w-full object-cover"
            loading="lazy"
          />
          <div style={{ display: "none", background: "#FFF" }} className="absolute inset-0 items-center justify-center font-black uppercase text-xl p-6 text-center">
            {project.title} Preview
          </div>
        </div>
      </Card>
    )
  }

  // fallback grid card
  return (
    <Card className="h-full flex flex-col hover:shadow-brutal-lg transition-all overflow-hidden">
      <div className="h-48 bg-cream border-b-4 border-black overflow-hidden relative">
        <img src={project.image} alt={project.title} onError={(e) => { e.currentTarget.style.display = "none"; e.currentTarget.nextSibling.style.display = "flex" }} className="h-full w-full object-cover" loading="lazy" />
        <div style={{ display: "none", background: project.accent }} className="h-full w-full items-center justify-center font-black uppercase text-xl">{project.title}</div>
        <span className="absolute top-3 left-3 bg-white border-2 border-black rounded-full px-3 py-1 text-xs font-black">0{index + 1}</span>
      </div>
      <div className="p-5 flex flex-col flex-1 gap-3">
        <h3 className="font-black uppercase text-lg leading-tight">{project.title}</h3>
        <p className="text-sm font-medium text-black/70 line-clamp-3">{project.description}</p>
        <div className="flex flex-wrap gap-2">{project.tags.map((t) => <Badge key={t} variant="white" size="sm">{t}</Badge>)}</div>
        <div className="flex gap-2 mt-auto pt-2">
          <a href={project.links.demo} target="_blank" rel="noreferrer" className="flex-1"><Button variant="default" size="sm" className="w-full gap-1"><ExternalLink size={14} /> Demo</Button></a>
          <a href={project.links.github} target="_blank" rel="noreferrer" className="flex-1"><Button variant="outline" size="sm" className="w-full gap-1"><CodeXml size={14} /> Code</Button></a>
        </div>
      </div>
    </Card>
  )
}
