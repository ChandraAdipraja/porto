export default function Marquee({ text = "ABOUT", repeat = 8 }) {
  return (
    <div className="w-full overflow-hidden border-y-4 border-black bg-brand-yellow py-3">
      <div className="flex w-[200%] marquee-track">
        {Array.from({ length: repeat * 2 }).map((_, i) => (
          <span key={i} className="mx-6 flex items-center gap-6 whitespace-nowrap font-black uppercase text-xl">
            {text} <span className="h-3 w-3 rounded-full bg-black" />
          </span>
        ))}
      </div>
    </div>
  )
}
