"use client"

import { useState, useRef } from "react"
import Link from "next/link"

interface TechItem {
  id: string
  name: string
  category: string
  brandColor: string
  icon: string
}

const techStack: TechItem[] = [
  // Frontend
  { id: "nextjs", name: "Next.js", category: "Frontend", brandColor: "#ffffff", icon: "N" },
  { id: "react", name: "React", category: "Frontend", brandColor: "#61dafb", icon: "⚛" },
  { id: "tailwind", name: "Tailwind", category: "Frontend", brandColor: "#38bdf8", icon: "T" },
  { id: "framer-motion", name: "Framer Motion", category: "Frontend", brandColor: "#ff0055", icon: "F" },
  // Web3
  { id: "solidity", name: "Solidity", category: "Web3", brandColor: "#363636", icon: "S" },
  { id: "pulsechain", name: "PulseChain", category: "Web3", brandColor: "#00ff00", icon: "P" },
  { id: "ethereum", name: "Ethereum", category: "Web3", brandColor: "#627eea", icon: "Ξ" },
  { id: "hardhat", name: "Hardhat", category: "Web3", brandColor: "#fff100", icon: "H" },
  // Security
  { id: "python", name: "Python", category: "Security", brandColor: "#3776ab", icon: "Py" },
  { id: "burpsuite", name: "Burp Suite", category: "Security", brandColor: "#ff6633", icon: "B" },
  { id: "rust", name: "Rust", category: "Security", brandColor: "#dea584", icon: "R" },
  // Backend
  { id: "nodejs", name: "Node.js", category: "Backend", brandColor: "#339933", icon: "Nj" },
  { id: "typescript", name: "TypeScript", category: "Backend", brandColor: "#3178c6", icon: "TS" },
  { id: "postgresql", name: "PostgreSQL", category: "Backend", brandColor: "#4169e1", icon: "PG" },
]

function TechCard({ tech, index }: { tech: TechItem; index: number }) {
  const [isHovered, setIsHovered] = useState(false)
  const cardRef = useRef<HTMLDivElement>(null)

  return (
    <Link href={`/tech/${tech.id}`}>
      <div
        ref={cardRef}
        className="group relative w-24 h-24 md:w-28 md:h-28 cursor-pointer flex-shrink-0"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        style={{
          animationDelay: `${index * 100}ms`,
        }}
      >
        {/* Hexagonal clip path */}
        <div
          className="absolute inset-0 transition-all duration-500"
          style={{
            clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
            backgroundColor: isHovered ? `${tech.brandColor}20` : "rgba(255,255,255,0.03)",
            border: `1px solid ${isHovered ? tech.brandColor : "rgba(255,255,255,0.1)"}`,
            boxShadow: isHovered ? `0 0 30px ${tech.brandColor}40, inset 0 0 20px ${tech.brandColor}20` : "none",
          }}
        />

        {/* Inner hex border */}
        <div
          className="absolute inset-2 transition-all duration-500"
          style={{
            clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
            border: `1px solid ${isHovered ? `${tech.brandColor}60` : "rgba(255,255,255,0.05)"}`,
          }}
        />

        {/* Icon */}
        <div className="absolute inset-0 flex items-center justify-center">
          <span
            className="text-2xl md:text-3xl font-mono font-bold transition-all duration-500"
            style={{
              color: isHovered ? tech.brandColor : "rgba(255,255,255,0.3)",
              textShadow: isHovered ? `0 0 20px ${tech.brandColor}` : "none",
              filter: isHovered ? "none" : "grayscale(100%)",
            }}
          >
            {tech.icon}
          </span>
        </div>

        {/* Scan line on hover */}
        {isHovered && (
          <div
            className="absolute inset-0 overflow-hidden pointer-events-none"
            style={{
              clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
            }}
          >
            <div
              className="absolute inset-0 animate-scan"
              style={{
                background: `linear-gradient(to bottom, transparent, ${tech.brandColor}30, transparent)`,
              }}
            />
          </div>
        )}

        {/* Name tooltip */}
        <div
          className={`absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap font-mono text-xs transition-all duration-300 ${
            isHovered ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"
          }`}
          style={{ color: tech.brandColor }}
        >
          {tech.name}
        </div>
      </div>
    </Link>
  )
}

function InfiniteMarquee({
  items,
  direction = "left",
  speed = 30,
}: { items: TechItem[]; direction?: "left" | "right"; speed?: number }) {
  const marqueeRef = useRef<HTMLDivElement>(null)
  const [isPaused, setIsPaused] = useState(false)

  return (
    <div
      className="relative overflow-hidden py-8"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div
        ref={marqueeRef}
        className="flex gap-6 md:gap-8"
        style={{
          animation: `marquee-${direction} ${speed}s linear infinite`,
          animationPlayState: isPaused ? "paused" : "running",
        }}
      >
        {/* Duplicate items for seamless loop */}
        {[...items, ...items, ...items].map((tech, index) => (
          <TechCard key={`${tech.id}-${index}`} tech={tech} index={index % items.length} />
        ))}
      </div>

      {/* Fade edges */}
      <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-black to-transparent pointer-events-none z-10" />
      <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-black to-transparent pointer-events-none z-10" />
    </div>
  )
}

export function TechStack() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null)
  const sectionRef = useRef<HTMLElement>(null)

  const categories = [...new Set(techStack.map((t) => t.category))]
  const categoryColors: Record<string, string> = {
    Frontend: "#00ffff",
    Web3: "#eab308",
    Security: "#ef4444",
    Backend: "#22c55e",
  }

  return (
    <section
      ref={sectionRef}
      className="min-h-screen w-full bg-black snap-start flex flex-col justify-center py-16 px-4 relative overflow-hidden"
      data-section="arsenal"
    >
      {/* Background grid */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)
            `,
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      {/* Header */}
      <div className="relative z-10 text-center mb-8">
        <div className="flex items-center justify-center gap-4 mb-4">
          <div className="h-px w-16 bg-gradient-to-r from-transparent to-purple-500" />
          <span className="font-mono text-xs text-purple-400 tracking-[0.3em]">SYSTEM.ARSENAL</span>
          <div className="h-px w-16 bg-gradient-to-l from-transparent to-purple-500" />
        </div>
        <h2 className="text-4xl md:text-5xl font-mono font-bold text-white mb-4">
          THE <span className="text-purple-400">ARSENAL</span>
        </h2>
        <p className="font-mono text-sm text-white/40 max-w-xl mx-auto">
          {">"} Technologies we deploy to build the future_
        </p>
      </div>

      {/* Category filters */}
      <div className="flex justify-center gap-2 md:gap-4 mb-8 flex-wrap">
        <button
          onClick={() => setActiveCategory(null)}
          className={`px-4 py-2 font-mono text-xs border transition-all duration-300 ${
            activeCategory === null
              ? "border-white text-white bg-white/10"
              : "border-white/20 text-white/40 hover:border-white/40"
          }`}
        >
          ALL
        </button>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-2 font-mono text-xs border transition-all duration-300 ${
              activeCategory === cat
                ? "text-black"
                : "text-white/40 hover:text-white border-white/20 hover:border-white/40"
            }`}
            style={{
              backgroundColor: activeCategory === cat ? categoryColors[cat] : "transparent",
              borderColor: activeCategory === cat ? categoryColors[cat] : undefined,
            }}
          >
            {cat.toUpperCase()}
          </button>
        ))}
      </div>

      {/* Marquee rows */}
      <div className="relative">
        <InfiniteMarquee
          items={activeCategory ? techStack.filter((t) => t.category === activeCategory) : techStack.slice(0, 7)}
          direction="left"
          speed={40}
        />
        <InfiniteMarquee
          items={activeCategory ? techStack.filter((t) => t.category === activeCategory).reverse() : techStack.slice(7)}
          direction="right"
          speed={45}
        />
      </div>

      {/* Footer decoration */}
      <div className="text-center mt-8 pointer-events-none">
        <span className="font-mono text-xs text-white/20">[ {techStack.length} TECHNOLOGIES LOADED ]</span>
      </div>

      <style jsx>{`
        @keyframes marquee-left {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-33.33%);
          }
        }
        @keyframes marquee-right {
          0% {
            transform: translateX(-33.33%);
          }
          100% {
            transform: translateX(0);
          }
        }
      `}</style>
    </section>
  )
}
