"use client"

import React from "react"
import { cn } from "@/lib/utils"

export interface ProgressiveBlurProps {
  direction?: "top" | "bottom" | "left" | "right"
  position?: "top" | "bottom" | "left" | "right"
  height?: string
  width?: string
  layers?: number
  blurMax?: number
  className?: string
  style?: React.CSSProperties
  children?: React.ReactNode
}

export function ProgressiveBlur({
  direction,
  position = "bottom",
  height = "30%",
  width = "100%",
  layers = 8,
  blurMax = 12,
  className = "",
  style = {},
  children,
}: ProgressiveBlurProps) {
  const activePosition = direction || position || "bottom"

  const positionStyles: Record<string, React.CSSProperties> = {
    top: { top: 0, left: 0, right: 0, height },
    bottom: { bottom: 0, left: 0, right: 0, height },
    left: { top: 0, bottom: 0, left: 0, width },
    right: { top: 0, bottom: 0, right: 0, width },
  }

  const maskGradients: Record<string, string> = {
    bottom: "linear-gradient(to bottom, transparent 0%, black 100%)",
    top: "linear-gradient(to top, transparent 0%, black 100%)",
    left: "linear-gradient(to left, transparent 0%, black 100%)",
    right: "linear-gradient(to right, transparent 0%, black 100%)",
  }

  const currentPos = positionStyles[activePosition] || positionStyles.bottom
  const currentMask = maskGradients[activePosition] || maskGradients.bottom

  return (
    <div
      className={cn("pointer-events-none absolute z-10", className)}
      style={{ ...currentPos, ...style }}
    >
      {Array.from({ length: layers }).map((_, index) => {
        const step = index + 1
        const blurAmount = (blurMax / layers) * step

        return (
          <div
            key={index}
            className="absolute inset-0"
            style={{
              backdropFilter: `blur(${blurAmount}px)`,
              WebkitBackdropFilter: `blur(${blurAmount}px)`,
              maskImage: currentMask,
              WebkitMaskImage: currentMask,
            }}
          />
        )
      })}
      {children}
    </div>
  )
}

export default ProgressiveBlur
