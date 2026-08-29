import { motion } from "framer-motion"
import { ExternalLink, CodeXml } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

export default function ProjectCard({ project, index, full = false }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.3 }}
      exit={{ opacity: 0, y: 20 }}
      transition={{ delay: index * 0.05, duration: 0.4 }}
      whileHover={{ y: -4 }}
    >
      <Card className={`flex flex-col hover:shadow-brutal-lg transition-all overflow-hidden ${full ? "min-h-[60vh]" : "h-full"}`}>
        <div className={`${full ? "h-64 md:h-80" : "h-48"} bg-cream border-b-4 border-black overflow-hidden relative`}>
          <img
            src={project.image}
            alt={project.title}
            onError={(e) => {
              e.currentTarget.style.display = "none"
              e.currentTarget.nextSibling.style.display = "flex"
            }}
            className="h-full w-full object-cover"
            loading="lazy"
          />
          <div style={{ display: "none", background: project.accent }} className="h-full w-full items-center justify-center font-black uppercase text-xl">
            {project.title}
          </div>
          <span className="absolute top-3 left-3 bg-white border-2 border-black rounded-full px-3 py-1 text-xs font-black">0{index + 1}</span>
        </div>
        <CardContent className={`${full ? "p-8" : "p-5"} flex flex-col flex-1 gap-3`}>
          <h3 className={`font-black uppercase tracking-tight ${full ? "text-2xl" : "text-lg"} leading-tight`}>{project.title}</h3>
          <p className={`${full ? "text-base" : "text-sm"} font-medium text-black/70 ${full ? "" : "line-clamp-3"}`}>{project.description}</p>
          <div className="flex flex-wrap gap-2">
            {project.tags.map((t) => (
              <Badge key={t} variant="white" size="sm">{t}</Badge>
            ))}
          </div>
          <div className="flex gap-2 mt-auto pt-2">
            <a href={project.links.demo} target="_blank" rel="noreferrer" className="flex-1">
              <Button variant="default" size="sm" className="w-full gap-1"><ExternalLink size={14} /> Demo</Button>
            </a>
            <a href={project.links.github} target="_blank" rel="noreferrer" className="flex-1">
              <Button variant="outline" size="sm" className="w-full gap-1"><CodeXml size={14} /> Code</Button>
            </a>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
