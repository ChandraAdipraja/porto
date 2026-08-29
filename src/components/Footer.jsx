export default function Footer() {
  return (
    <footer className="bg-black text-white">
      <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="font-black uppercase tracking-tight text-sm">
          © {new Date().getFullYear()} Porto — Built with Vite + Tailwind + neobrutalism.dev + framer-motion
        </p>
        <div className="flex gap-3 text-sm font-medium">
          <a href="#about" className="hover:underline">About</a>
          <a href="#projects" className="hover:underline">Projects</a>
          <a href="#contact" className="hover:underline">Contact</a>
        </div>
      </div>
    </footer>
  )
}
