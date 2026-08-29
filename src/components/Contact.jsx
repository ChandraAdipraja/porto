import { useState } from "react"
import { motion } from "framer-motion"
import { Mail, Copy, Check, CodeXml, Briefcase, Camera, Share2 } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { contact } from "@/data"

const iconMap = { Github: CodeXml, Linkedin: Briefcase, Instagram: Camera, Mail, CodeXml, Briefcase, Camera, github: CodeXml, linkedin: Briefcase, instagram: Camera, mail: Mail, Share2 }

export default function Contact() {
  const [copied, setCopied] = useState(false)
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    } catch {
      window.prompt("Copy email:", contact.email)
    }
  }

  return (
    <section id="contact" className="relative bg-brand-purple border-b-4 border-black overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-20" aria-hidden />
      <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.5 }} className="relative max-w-7xl mx-auto px-6 py-16 md:py-20">
        <Card className="max-w-4xl mx-auto shadow-brutal-lg">
          <CardContent className="p-8 md:p-10 text-center space-y-6">
            <div className="inline-flex bg-brand-yellow border-3 border-black rounded-full px-5 py-2 font-black uppercase text-sm shadow-brutal-sm">Contact ● Open for work</div>
            <h2 className="font-black uppercase text-4xl md:text-5xl tracking-tighter">{contact.headline}</h2>
            <p className="font-medium text-lg max-w-2xl mx-auto text-black/70">{contact.sub}</p>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <div className="flex items-center gap-2 bg-cream border-3 border-black rounded-xl px-4 py-3 shadow-brutal-sm">
                <Mail size={18} />
                <span className="font-black">{contact.email}</span>
                <button onClick={copyEmail} className="ml-2 bg-white border-2 border-black rounded-lg p-1.5 hover:bg-brand-yellow transition-colors" aria-label="Copy email">
                  {copied ? <Check size={16} /> : <Copy size={16} />}
                </button>
              </div>
              <a href={`mailto:${contact.email}`}>
                <Button variant="coral" size="lg">Send Email</Button>
              </a>
            </div>

            <div className="flex flex-wrap justify-center gap-3 pt-4">
              {contact.socials.map((s) => {
                const Icon = iconMap[s.icon] || Share2
                return (
                  <a key={s.name} href={s.url} target="_blank" rel="noreferrer">
                    <Button variant="white" size="default" className="gap-2">
                      <Icon size={18} /> {s.name}
                    </Button>
                  </a>
                )
              })}
            </div>

            <p className="text-sm font-medium text-black/60">Replace links & email in <code className="bg-cream border-2 border-black rounded px-2 py-0.5 font-black">src/data.js</code></p>
          </CardContent>
        </Card>

        {/* confetti dots */}
        <div className="max-w-4xl mx-auto grid grid-cols-6 gap-2 mt-6 opacity-60">
          {Array.from({ length: 12 }).map((_, i) => (
            <div key={i} className="h-3 w-3 rounded-full border-2 border-black" style={{ background: ["#FFDE59","#FF6B6B","#7BF1A8","#6EC1FF","#FF82AC","#B8A9FF"][i % 6] }} />
          ))}
        </div>
      </motion.div>
    </section>
  )
}
