import { motion } from "framer-motion"
import { Mail, CodeXml, Briefcase, Camera, Share2, Home, User, Layers, FolderKanban, Send } from "lucide-react"
import { contact, navLinks } from "@/data"

const iconMap = { Github: CodeXml, Linkedin: Briefcase, Instagram: Camera, Mail, CodeXml, Briefcase, Camera, github: CodeXml, linkedin: Briefcase, instagram: Camera, mail: Mail, Share2 }

const sitemap = [
  { label: "Home", href: "#", icon: Home },
  { label: "About", href: "#about", icon: User },
  { label: "Skills", href: "#skills", icon: Layers },
  { label: "Projects", href: "#projects", icon: FolderKanban },
  { label: "Contact", href: "#contact", icon: Send },
]

const socials5 = [
  { name: "GitHub", url: "https://github.com", icon: CodeXml, bg: "#FFDE59" },
  { name: "LinkedIn", url: "https://linkedin.com", icon: Briefcase, bg: "#6EC1FF" },
  { name: "Instagram", url: "https://instagram.com", icon: Camera, bg: "#FF82AC" },
  { name: "Dribbble", url: "#", icon: Share2, bg: "#B8A9FF" },
  { name: "Email", url: "mailto:hello@example.com", icon: Mail, bg: "#7BF1A8" },
]

export default function Contact() {
  return (
    <section id="contact" className="relative bg-brand-purple overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-20" aria-hidden />
      <div className="relative max-w-7xl mx-auto px-6 py-16 md:py-20">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-10">
          <h2 className="font-black uppercase text-5xl tracking-tighter">Let&apos;s <span className="bg-black text-white px-3 border-3 border-black rounded-xl">Connect</span></h2>
          <p className="font-medium mt-3 max-w-2xl mx-auto">{contact.sub}</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Left: Sitemap — 5 neobrutalism white cards */}
          <div>
            <h3 className="font-black uppercase text-lg mb-4 bg-white border-3 border-black rounded-xl px-4 py-2 inline-block shadow-brutal-sm">Sitemap</h3>
            <div className="grid gap-3">
              {sitemap.map((s, i) => {
                const Icon = s.icon
                return (
                  <motion.a
                    key={s.label}
                    href={s.href}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05 }}
                    className="bg-white border-4 border-black rounded-2xl p-4 flex items-center gap-3 shadow-brutal hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-brutal-lg transition-all"
                  >
                    <span className="h-10 w-10 rounded-xl bg-cream border-2 border-black flex items-center justify-center"><Icon size={18} /></span>
                    <span className="font-black uppercase">{s.label}</span>
                    <span className="ml-auto font-black">↗</span>
                  </motion.a>
                )
              })}
            </div>
          </div>

          {/* Right: Socials — 5 cards different colors */}
          <div>
            <h3 className="font-black uppercase text-lg mb-4 bg-black text-white border-3 border-black rounded-xl px-4 py-2 inline-block shadow-brutal-sm">Socials</h3>
            <div className="grid gap-3">
              {socials5.map((s, i) => {
                const Icon = iconMap[s.name] || s.icon
                return (
                  <motion.a
                    key={s.name}
                    href={s.url}
                    target="_blank"
                    rel="noreferrer"
                    initial={{ opacity: 0, x: 10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05 }}
                    style={{ background: s.bg }}
                    className="border-4 border-black rounded-2xl p-4 flex items-center gap-3 shadow-brutal hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-brutal-lg transition-all"
                  >
                    <span className="h-10 w-10 rounded-xl bg-white border-2 border-black flex items-center justify-center"><Icon size={18} /></span>
                    <span className="font-black uppercase">{s.name}</span>
                    <span className="ml-auto bg-white border-2 border-black rounded-full px-3 py-1 text-xs font-black">↗</span>
                  </motion.a>
                )
              })}
            </div>
            <p className="text-sm font-bold mt-4 text-center">Email: <span className="bg-white border-2 border-black rounded px-2 py-1">{contact.email}</span></p>
          </div>
        </div>
      </div>
    </section>
  )
}
