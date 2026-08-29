export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: "smooth" })
  return (
    <footer className="bg-black text-white">
      <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col md:flex-row justify-between gap-8">
        <p className="font-black uppercase tracking-tighter text-4xl md:text-6xl leading-none whitespace-nowrap justify-center md:justify-start flex items-center gap-2">
          CHANDRA ADIPRAJA
        </p>
        <div className="flex flex-col items-start md:items-end gap-3">
          <button onClick={scrollTop} className="bg-brand-yellow text-black border-4 border-white px-8 py-3 font-black uppercase text-lg shadow-brutal hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-brutal-lg transition-all">
            Back to top ↑
          </button>
          <p className="font-black uppercase text-sm md:text-base tracking-wide">
            COPYRIGHT © {new Date().getFullYear()}
          </p>
        </div>
      </div>
    </footer>
  )
}
