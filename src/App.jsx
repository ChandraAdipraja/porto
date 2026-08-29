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
        {/* bigger rotated marquee */}
        <div className="relative -my-4 z-10 rotate-[-1.4deg] origin-left scale-[1.03]">
          <Marquee text="TOOLS & TECH — TOOLS & TECH — TOOLS & TECH — TOOLS & TECH —" repeat={6} bg="bg-brand-yellow" color="text-black" className="border-4 shadow-brutal py-5 text-2xl md:text-3xl" />
        </div>
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
