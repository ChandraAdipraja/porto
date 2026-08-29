import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X } from "lucide-react"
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

  useEffect(() => {
    if (!scrolled) setOpen(false)
  }, [scrolled])

  return (
    <>
      {/* Top navbar — only visible at top, no border */}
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
              {/* mobile hamburger at top bar as fallback */}
              <button onClick={() => setOpen(!open)} className="md:hidden border-3 border-black rounded-xl px-4 py-2 bg-brand-yellow font-black shadow-brutal-sm" aria-label="Menu">MENU</button>
            </div>
            {/* mobile dropdown for top state */}
            <AnimatePresence>
              {open && (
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

      {/* CA floating button — visible when scrolled */}
      <AnimatePresence>
        {scrolled && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ type: "spring", stiffness: 400, damping: 20 }}
            onClick={() => setOpen(!open)}
            className="fixed top-4 right-4 z-50 h-14 w-14 bg-brand-yellow border-4 border-black rounded-2xl font-black text-lg shadow-brutal flex items-center justify-center hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-brutal-lg transition-all"
            aria-label="Open menu"
          >
            {open ? <X size={20} /> : "CA"}
          </motion.button>
        )}
      </AnimatePresence>

      {/* Drawer from right — triggered by CA */}
      <AnimatePresence>
        {scrolled && open && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)} className="fixed inset-0 bg-black/30 backdrop-blur-sm z-40" />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="fixed top-0 right-0 h-full w-[320px] max-w-[85vw] bg-white border-l-4 border-black z-50 p-6 flex flex-col gap-6"
            >
              <div className="flex items-center justify-between">
                <span className="font-black uppercase text-xl">Menu</span>
                <button onClick={() => setOpen(false)} className="border-3 border-black rounded-xl p-2 bg-cream"><X size={18} /></button>
              </div>
              <nav className="flex flex-col gap-3">
                {navLinks.map((l, i) => (
                  <motion.a
                    key={l.href}
                    href={l.href}
                    onClick={() => setOpen(false)}
                    initial={{ x: 20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: i * 0.05 }}
                    className={`px-4 py-3 font-black uppercase border-3 rounded-xl ${active === l.href.slice(1) ? "bg-brand-yellow border-black shadow-brutal-sm" : "bg-cream border-black"}`}
                  >
                    {l.label}
                  </motion.a>
                ))}
              </nav>
              <a href={hero.cv} download className="mt-auto"><Button variant="coral" size="lg" className="w-full">Download CV</Button></a>
              <p className="text-center font-bold text-sm">CHANDRA ADIPRAJA</p>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* spacer for fixed header */}
      <div className="h-[72px]" aria-hidden />
    </>
  )
}
