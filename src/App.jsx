import { useState } from "react"
import Navbar from "@/components/Navbar"
import Hero from "@/components/Hero"
import About from "@/components/About"
import Skills from "@/components/Skills"
import Projects from "@/components/Projects"
import Contact from "@/components/Contact"
import Footer from "@/components/Footer"
import SplashScreen from "@/components/SplashScreen"

export default function App() {
  const [ready, setReady] = useState(false)
  return (
    <div className="min-h-screen flex flex-col">
      <SplashScreen onComplete={() => setReady(true)} />
      {ready && <Navbar />}
      <main>
        <Hero ready={ready} />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
