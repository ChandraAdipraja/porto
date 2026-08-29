import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X, Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import { navLinks, hero } from "@/data"

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState("")

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id) }),
      { rootMargin: "-50% 0px -50% 0px", threshold: 0 }
    )
    document.querySelectorAll("section[id]").forEach((s) => obs.observe(s))
    return () => obs.disconnect()
  }, [])

  useEffect(() => { if (!scrolled) setOpen(false) }, [scrolled])

  return (
    <>
      {/* Top navbar — only at top, space-between, no border */}
      <AnimatePresence>
        {!scrolled && (
          <motion.header
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur"
          >
            <div className="max-w-7xl mx-auto px-6 h-[72px] flex items-center justify-between">
              <a href="#" className="font-black text-2xl tracking-tighter uppercase">CHANDRA ADIPRAJA</a>
              <nav className="hidden md:flex items-center gap-2">
                {navLinks.map((l) => (
                  <a key={l.href} href={l.href} className={`px-4 py-2 font-black uppercase text-sm border-2 rounded-xl transition-all ${active === l.href.slice(1) ? "bg-brand-yellow border-black shadow-brutal-sm" : "border-transparent hover:border-black"}`}>{l.label}</a>
                ))}
              </nav>
              <button onClick={() => setOpen(!open)} className="md:hidden border-3 border-black rounded-xl px-4 py-2 bg-brand-yellow font-black shadow-brutal-sm" aria-label="Menu">MENU</button>
            </div>
            <AnimatePresence>
              {open && !scrolled && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="md:hidden overflow-hidden bg-cream border-t-2 border-black/10">
                  <div className="px-6 py-4 space-y-2">
                    {navLinks.map((l) => <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="block font-black uppercase py-2">{l.label}</a>)}
                    <a href={hero.cv} download><Button variant="coral" className="w-full mt-2">Download CV</Button></a>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.header>
        )}
      </AnimatePresence>

      {/* CA button at top-left when scrolled — expands to right, no sidebar */}
      <AnimatePresence>
        {scrolled && (
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ type: "spring", stiffness: 400, damping: 20 }}
            className="fixed top-4 left-8 z-50 flex items-center"
          >
          <motion.div
            layout
            animate={{ width: open ? "auto" : 56 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="h-14 bg-brand-yellow border-4 border-black rounded-2xl shadow-brutal flex items-center overflow-hidden pr-2"
            style={{ width: open ? "fit-content" : 56 }}
          >
              <button onClick={() => setOpen(!open)} className="h-14 w-14 flex items-center justify-center font-black text-lg shrink-0" aria-label="Toggle menu">
                {open ? <X size={20} /> : "CA"}
              </button>
              <AnimatePresence>
                {open && (
                  <motion.nav
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    transition={{ delay: 0.1 }}
                    className="flex items-center gap-1 pr-2"
                  >
                    {navLinks.map((l, i) => (
                      <motion.a
                        key={l.href}
                        href={l.href}
                        onClick={() => setOpen(false)}
                        initial={{ opacity: 0, y: -5 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.12 + i * 0.04 }}
                        className={`px-3 py-2 font-black uppercase text-xs whitespace-nowrap border-2 rounded-xl ${active === l.href.slice(1) ? "bg-black text-white border-black" : "bg-white border-black hover:bg-cream"}`}
                      >
                        {l.label}
                      </motion.a>
                    ))}
                  </motion.nav>
                )}
              </AnimatePresence>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="h-[72px]" aria-hidden />
    </>
  )
}
