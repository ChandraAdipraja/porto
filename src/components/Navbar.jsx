import { useState, useEffect } from "react"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { navLinks, hero } from "@/data"

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState("")

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id) })
      },
      { rootMargin: "-50% 0px -50% 0px", threshold: 0 }
    )
    document.querySelectorAll("section[id]").forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  return (
    <header className="sticky top-0 z-50 bg-white border-b-4 border-black">
      <div className="max-w-7xl mx-auto px-6 h-[72px] flex items-center justify-between gap-4">
        <a href="#" className="font-black text-2xl tracking-tighter uppercase">
          PORTO<span className="text-brand-coral">.</span>
        </a>

        <nav className="hidden md:flex items-center gap-2">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={`px-4 py-2 font-black uppercase text-sm border-2 rounded-xl transition-all ${active === l.href.slice(1) ? "bg-brand-yellow border-black shadow-brutal-sm" : "border-transparent hover:border-black hover:bg-cream"}`}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <a href={hero.cv} download>
            <Button variant="coral" size="default">Download CV</Button>
          </a>
        </div>

        <button onClick={() => setOpen(!open)} className="md:hidden border-4 border-black rounded-xl p-2 bg-white shadow-brutal-sm" aria-label="Menu">
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t-4 border-black bg-cream px-6 py-6 space-y-3">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="block font-black uppercase text-lg py-2 border-b-2 border-black/10">
              {l.label}
            </a>
          ))}
          <a href={hero.cv} download className="block pt-2">
            <Button variant="coral" className="w-full">Download CV</Button>
          </a>
        </div>
      )}
    </header>
  )
}
