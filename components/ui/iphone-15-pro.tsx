import React, { HTMLAttributes } from "react"
import { cn } from "@/lib/utils"

export interface Iphone15ProProps extends HTMLAttributes<HTMLDivElement> {
  src?: string
  width?: number | string
  height?: number | string
  className?: string
  children?: React.ReactNode
}

export function Iphone15Pro({
  src,
  width,
  height,
  className,
  children,
  ...props
}: Iphone15ProProps) {
  return (
    <div
      className={cn(
        "relative mx-auto flex w-full max-w-[280px] flex-col items-center justify-center font-sans shadow-2xl",
        className
      )}
      style={{ width, height }}
      {...props}
    >
      {/* Outer Titanium Frame */}
      <div className="relative w-full aspect-[9/19.5] rounded-[48px] border-[6px] border-[#2c2c2e] bg-black p-2 shadow-2xl overflow-hidden ring-1 ring-white/20">
        {/* Dynamic Island Notch */}
        <div className="absolute top-3 left-1/2 -translate-x-1/2 w-[90px] h-[26px] bg-black rounded-full z-30 flex items-center justify-between px-2.5">
          <div className="w-3.5 h-3.5 rounded-full bg-[#111115] border border-[#222225]" />
          <div className="w-2.5 h-2.5 rounded-full bg-[#0d121c] border border-[#1a2333]" />
        </div>

        {/* Screen Content Container */}
        <div className="relative w-full h-full rounded-[40px] overflow-hidden bg-neutral-950 flex flex-col justify-between">
          {src ? (
            <img src={src} alt="iPhone Screen" className="w-full h-full object-cover" />
          ) : (
            children
          )}
        </div>

        {/* Home Indicator Bar */}
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-32 h-1 bg-white/40 rounded-full z-30 pointer-events-none" />
      </div>
    </div>
  )
}

export default Iphone15Pro
