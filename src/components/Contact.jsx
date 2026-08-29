import { motion } from "framer-motion"
import { contact } from "@/data"

const sitemap = [
  { label: "Home", href: "#" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
]

const socials5 = [
  { name: "GitHub", url: "https://github.com", bg: "#FFDE59" },
  { name: "LinkedIn", url: "https://linkedin.com", bg: "#6EC1FF" },
  { name: "Instagram", url: "https://instagram.com", bg: "#FF82AC" },
  { name: "Dribbble", url: "#", bg: "#B8A9FF" },
  { name: "Email", url: "mailto:hello@example.com", bg: "#7BF1A8" },
]

export default function Contact() {
  return (
    <section id="contact" className="relative bg-white overflow-hidden border-t-4 border-black">
      <div className="absolute inset-0 grid-bg opacity-15" aria-hidden />
      <div className="relative max-w-7xl mx-auto px-6 py-16 md:py-20">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-10">
          <h2 className="font-black uppercase text-5xl tracking-tighter">Let&apos;s <span className="bg-brand-yellow border-4 border-black px-3 shadow-brutal rotate-1 inline-block">Connect</span></h2>
          <p className="font-medium mt-3 max-w-2xl mx-auto">{contact.sub}</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-10 max-w-5xl mx-auto">
          {/* Left: Sitemap — 5 neobrutalism white cards no rounded, no icons */}
          <div>
            <h3 className="font-black uppercase text-xl mb-5 bg-white border-4 border-black px-5 py-2 inline-block shadow-brutal rotate-[-1.5deg]">Sitemap</h3>
            <div className="grid gap-3">
              {sitemap.map((s, i) => (
                <motion.a
                  key={s.label}
                  href={s.href}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className="bg-white border-4 border-black p-4 flex items-center justify-between shadow-brutal hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-brutal-lg transition-all"
                >
                  <span className="font-black uppercase text-lg rotate-[-0.8deg] inline-block">{s.label}</span>
                  <span className="font-black text-xl">↗</span>
                </motion.a>
              ))}
            </div>
          </div>

          {/* Right: Socials — 5 cards different colors no rounded, no icons */}
          <div>
            <h3 className="font-black uppercase text-xl mb-5 bg-black text-white border-4 border-black px-5 py-2 inline-block shadow-brutal rotate-[1.5deg]">Socials</h3>
            <div className="grid gap-3">
              {socials5.map((s, i) => (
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
                  className="border-4 border-black p-4 flex items-center justify-between shadow-brutal hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-brutal-lg transition-all"
                >
                  <span className="font-black uppercase text-lg rotate-[0.8deg] inline-block">{s.name}</span>
                  <span className="bg-white border-3 border-black px-3 py-1 text-xs font-black">↗</span>
                </motion.a>
              ))}
            </div>
            <p className="text-sm font-black mt-6 text-center border-4 border-black p-3 shadow-brutal bg-cream inline-block w-full">Email: {contact.email}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
