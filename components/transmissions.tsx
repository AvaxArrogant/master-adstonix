"use client"

import { useState, useEffect, useRef } from "react"
import Link from "next/link"

interface Transmission {
  id: string
  date: string
  category: string
  categoryColor: string
  title: string
  readTime: string
  status: "CLASSIFIED" | "DECRYPTED" | "PENDING"
}

const transmissions: Transmission[] = [
  {
    id: "reentrancy-attacks",
    date: "2026-01-15",
    category: "SECURITY",
    categoryColor: "#ef4444",
    title: "Smart Contract Logic: Avoiding Reentrancy Attacks",
    readTime: "8 min",
    status: "DECRYPTED",
  },
  {
    id: "pulsechain-advantage",
    date: "2026-01-12",
    category: "WEB3",
    categoryColor: "#eab308",
    title: "The PulseChain Advantage: Speed vs. Cost",
    readTime: "6 min",
    status: "DECRYPTED",
  },
  {
    id: "nextjs-seo",
    date: "2026-01-10",
    category: "DEVELOPMENT",
    categoryColor: "#22c55e",
    title: "Next.js 15: Optimizing for SEO Dominance",
    readTime: "10 min",
    status: "DECRYPTED",
  },
  {
    id: "ai-automation",
    date: "2026-01-08",
    category: "AI",
    categoryColor: "#00ffff",
    title: "Enterprise AI: Automating Business Operations",
    readTime: "12 min",
    status: "PENDING",
  },
  {
    id: "brand-identity",
    date: "2026-01-05",
    category: "BRANDING",
    categoryColor: "#ec4899",
    title: "Building Memorable Brand Identities in Web3",
    readTime: "7 min",
    status: "DECRYPTED",
  },
]

function TransmissionRow({ transmission, index }: { transmission: Transmission; index: number }) {
  const [isHovered, setIsHovered] = useState(false)
  const [decryptText, setDecryptText] = useState(transmission.title)
  const [isDecrypting, setIsDecrypting] = useState(false)

  useEffect(() => {
    if (isHovered && !isDecrypting) {
      setIsDecrypting(true)
      const chars = "!@#$%^&*()_+-=[]{}|;:,.<>?/~`"
      let iterations = 0
      const originalText = transmission.title

      const interval = setInterval(() => {
        setDecryptText(
          originalText
            .split("")
            .map((char, idx) => {
              if (idx < iterations) return char
              if (char === " ") return " "
              return chars[Math.floor(Math.random() * chars.length)]
            })
            .join(""),
        )

        iterations += 2
        if (iterations >= originalText.length) {
          clearInterval(interval)
          setDecryptText(originalText)
        }
      }, 30)

      return () => clearInterval(interval)
    } else if (!isHovered) {
      setIsDecrypting(false)
      setDecryptText(transmission.title)
    }
  }, [isHovered, transmission.title])

  return (
    <Link href={`/blog/${transmission.id}`}>
      <div
        className="group relative border-b border-white/5 transition-all duration-300 cursor-pointer"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        style={{
          animationDelay: `${index * 100}ms`,
          backgroundColor: isHovered ? `${transmission.categoryColor}08` : "transparent",
        }}
      >
        {/* Hover glow line */}
        <div
          className="absolute left-0 top-0 bottom-0 w-1 transition-all duration-300"
          style={{
            backgroundColor: isHovered ? transmission.categoryColor : "transparent",
            boxShadow: isHovered ? `0 0 20px ${transmission.categoryColor}` : "none",
          }}
        />

        <div className="flex items-center gap-4 md:gap-8 px-4 md:px-6 py-4 md:py-5">
          {/* Date */}
          <div className="hidden md:block w-28 font-mono text-xs text-white/30 shrink-0">[{transmission.date}]</div>

          {/* Category */}
          <div
            className="w-20 md:w-28 font-mono text-xs font-bold shrink-0 px-2 py-1 text-center transition-all duration-300"
            style={{
              color: transmission.categoryColor,
              backgroundColor: isHovered ? `${transmission.categoryColor}20` : "transparent",
              border: `1px solid ${isHovered ? transmission.categoryColor : `${transmission.categoryColor}30`}`,
            }}
          >
            {transmission.category}
          </div>

          {/* Title */}
          <div className="flex-1 min-w-0">
            <span
              className="font-mono text-sm md:text-base transition-colors duration-300 block truncate"
              style={{
                color: isHovered ? transmission.categoryColor : "rgba(255,255,255,0.7)",
              }}
            >
              {isHovered ? (
                <>
                  <span className="text-white/50">{">"} </span>
                  {decryptText}
                </>
              ) : (
                decryptText
              )}
            </span>
          </div>

          {/* Read time */}
          <div className="hidden md:block w-20 font-mono text-xs text-white/30 text-right shrink-0">
            {transmission.readTime}
          </div>

          {/* Status */}
          <div className="w-24 flex items-center justify-end gap-2 shrink-0">
            <div
              className="w-2 h-2 rounded-full animate-pulse"
              style={{
                backgroundColor:
                  transmission.status === "DECRYPTED"
                    ? "#22c55e"
                    : transmission.status === "PENDING"
                      ? "#eab308"
                      : "#ef4444",
                boxShadow: `0 0 8px ${transmission.status === "DECRYPTED"
                  ? "#22c55e"
                  : transmission.status === "PENDING"
                    ? "#eab308"
                    : "#ef4444"
                  }`,
              }}
            />
            <span className="font-mono text-[10px] text-white/30 hidden md:inline">
              {isHovered ? "DECRYPTING..." : transmission.status}
            </span>
          </div>
        </div>

        {/* Scan effect on hover */}
        {isHovered && (
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            <div
              className="absolute inset-0 animate-scan opacity-50"
              style={{
                background: `linear-gradient(to bottom, transparent, ${transmission.categoryColor}10, transparent)`,
              }}
            />
          </div>
        )}
      </div>
    </Link>
  )
}

export function Transmissions() {
  const [cursorVisible, setCursorVisible] = useState(true)
  const sectionRef = useRef<HTMLElement>(null)

  const [streams, setStreams] = useState<{ duration: string; content: string }[]>([])

  useEffect(() => {
    const newStreams = Array.from({ length: 20 }).map(() => ({
      duration: `${8 + Math.random() * 4}s`,
      content: Array.from({ length: 50 })
        .map(() => (Math.random() > 0.5 ? "1" : "0"))
        .join(""),
    }))
    setStreams(newStreams)
  }, [])

  useEffect(() => {
    const interval = setInterval(() => {
      setCursorVisible((v) => !v)
    }, 530)
    return () => clearInterval(interval)
  }, [])

  return (
    <section
      ref={sectionRef}
      className="min-h-screen w-full bg-black snap-start flex flex-col justify-center py-16 px-4 relative overflow-hidden"
      data-section="transmissions"
    >
      {/* Background terminal effect */}
      <div className="absolute inset-0 opacity-[0.02]">
        {streams.map((stream, i) => (
          <div
            key={i}
            className="absolute font-mono text-xs text-green-500 whitespace-nowrap animate-data-stream"
            style={{
              left: `${(i * 5) % 100}%`,
              animationDelay: `${i * 0.3}s`,
              animationDuration: stream.duration,
            }}
          >
            {stream.content}
          </div>
        ))}
      </div>

      {/* Header */}
      <div className="relative z-10 max-w-5xl mx-auto w-full mb-12">
        <div className="flex items-center gap-4 mb-6">
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-green-500/50 to-transparent" />
        </div>

        <div className="flex items-baseline gap-4">
          <span className="font-mono text-green-500 text-sm">root@adstonix:~$</span>
          <h2 className="text-3xl md:text-4xl font-mono font-bold text-white">
            INCOMING TRANSMISSIONS
            <span
              className="ml-1 inline-block w-3 h-6 bg-green-500 align-middle"
              style={{ opacity: cursorVisible ? 1 : 0 }}
            />
          </h2>
        </div>

        <p className="font-mono text-sm text-white/40 mt-4">
          {">"} Intercepted signals from the development frontier. Latest intel on Web3, Security & AI_
        </p>

        {/* Terminal header bar */}
        <div className="mt-8 border border-white/10 bg-white/[0.02]">
          <div className="flex items-center gap-4 md:gap-8 px-4 md:px-6 py-3 border-b border-white/10 bg-white/[0.02]">
            <div className="hidden md:block w-28 font-mono text-[10px] text-white/30">DATE</div>
            <div className="w-20 md:w-28 font-mono text-[10px] text-white/30">TYPE</div>
            <div className="flex-1 font-mono text-[10px] text-white/30">TRANSMISSION</div>
            <div className="hidden md:block w-20 font-mono text-[10px] text-white/30 text-right">DURATION</div>
            <div className="w-24 font-mono text-[10px] text-white/30 text-right">STATUS</div>
          </div>

          {/* Transmission rows */}
          <div>
            {transmissions.map((transmission, index) => (
              <TransmissionRow key={transmission.id} transmission={transmission} index={index} />
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="mt-6 flex items-center justify-between">
          <span className="font-mono text-xs text-white/20">[ {transmissions.length} TRANSMISSIONS INTERCEPTED ]</span>
          <Link
            href="/blog"
            className="font-mono text-xs text-green-500 hover:text-green-400 transition-colors flex items-center gap-2 group"
          >
            VIEW ALL TRANSMISSIONS
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </Link>
        </div>
      </div>
    </section>
  )
}
