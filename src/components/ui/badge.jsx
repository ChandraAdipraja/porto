import * as React from "react"
import { cva } from "class-variance-authority"
import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex items-center border-2 border-black font-black uppercase tracking-tight rounded-lg shadow-brutal-sm",
  {
    variants: {
      variant: { default: "bg-brand-yellow", coral: "bg-brand-coral text-white", mint: "bg-brand-mint", purple: "bg-brand-purple text-white", blue: "bg-brand-blue", pink: "bg-brand-pink", orange: "bg-brand-orange", white: "bg-white" },
      size: { default: "px-3 py-1 text-xs", sm: "px-2 py-0.5 text-[10px]", lg: "px-4 py-1.5 text-sm" },
    },
    defaultVariants: { variant: "default", size: "default" },
  }
)
function Badge({ className, variant, size, ...props }) {
  return <span className={cn(badgeVariants({ variant, size, className }))} {...props} />
}
export { Badge, badgeVariants }
