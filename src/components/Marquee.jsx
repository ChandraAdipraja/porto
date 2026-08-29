export default function Marquee({ text = "ABOUT", repeat = 8, className = "", bg = "bg-brand-yellow", color = "text-black" }) {
  return (
    <div className={`w-full overflow-hidden border-y-4 border-black py-3 ${bg} ${className}`}>
      <div className="flex w-[200%] marquee-track">
        {Array.from({ length: repeat * 2 }).map((_, i) => (
          <span key={i} className={`mx-6 flex items-center gap-6 whitespace-nowrap font-black uppercase ${className.includes("text-2xl") || className.includes("text-3xl") ? "" : "text-xl"} ${color}`}>
            {text} <span className={`h-3 w-3 rounded-full ${color === "text-black" ? "bg-black" : "bg-brand-yellow"}`} />
          </span>
        ))}
      </div>
    </div>
  )
}
