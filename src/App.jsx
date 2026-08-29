import Navbar from "@/components/Navbar"
import Hero from "@/components/Hero"
import About from "@/components/About"
import Marquee from "@/components/Marquee"
import Skills from "@/components/Skills"
import Projects from "@/components/Projects"
import Contact from "@/components/Contact"
import Footer from "@/components/Footer"

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main>
        <Hero />
        <About />
        {/* rotated marquee replaces border */}
        <div className="relative -my-3 z-10 rotate-[-1.2deg] origin-left scale-[1.02]">
          <Marquee text="TOOLS & TECH — TOOLS & TECH — TOOLS & TECH —" repeat={6} bg="bg-brand-yellow" color="text-black" className="border-4 shadow-brutal" />
        </div>
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
