"use client"

import type React from "react"

import { useState, useEffect, useRef } from "react"
import Link from "next/link"

const services = [
  {
    id: "ai-strategy",
    title: "AI STRATEGY",
    tags: ["Consulting", "Implementation", "LLM Integration"],
    color: "#00ffff",
  },
  {
    id: "interface",
    title: "INTERFACE",
    tags: ["UI/UX Design", "Design Systems", "Prototyping"],
    color: "#a855f7",
  },
  {
    id: "development",
    title: "DEVELOPMENT",
    tags: ["React", "TypeScript", "Next.js", "WebGL"],
    color: "#22c55e",
  },
  {
    id: "branding",
    title: "BRANDING",
    tags: ["Identity", "Motion", "3D Visuals"],
    color: "#f97316",
  },
  {
    id: "web3-blockchain",
    title: "WEB3 & BLOCKCHAIN",
    tags: ["NFT Services", "Smart Contracts", "DApp Architecture"],
    color: "#eab308",
  },
  {
    id: "security-pentesting",
    title: "SECURITY & PENTESTING",
    tags: ["Threat Analysis", "Smart Contract Audits", "Penetration Testing"],
    color: "#ef4444",
  },
  {
    id: "website-design",
    title: "WEBSITE & WEB-APP",
    tags: ["Custom Websites", "SaaS Platforms", "E-Commerce", "Landing Pages"],
    color: "#14b8a6",
  },
  {
    id: "business-branding",
    title: "BUSINESS BRANDING",
    tags: ["Logo Design", "Rebranding", "Visual Identity", "Brand Strategy"],
    color: "#ec4899",
  },
]

function ServiceCard({
  id,
  title,
  tags,
  index,
  color,
  isVisible,
}: {
  id: string
  title: string
  tags: string[]
  index: number
  color: string
  isVisible: boolean
}) {
  const [isHovered, setIsHovered] = useState(false)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const [glowPos, setGlowPos] = useState({ x: 50, y: 50 })
  const cardRef = useRef<HTMLDivElement>(null)

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width
    const y = (e.clientY - rect.top) / rect.height

    setTilt({
      x: (y - 0.5) * 20,
      y: (x - 0.5) * -20,
    })
    setGlowPos({ x: x * 100, y: y * 100 })
  }

  const handleMouseLeave = () => {
    setIsHovered(false)
    setTilt({ x: 0, y: 0 })
  }

  return (
    <Link href={`/services/${id}`}>
      <div
        ref={cardRef}
        className="group relative border border-white/20 bg-black/50 backdrop-blur-sm p-3 md:p-4 pt-5 md:pt-6 pb-8 transition-all duration-500 cursor-pointer h-full"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={handleMouseLeave}
        onMouseMove={handleMouseMove}
        style={{
          clipPath: "polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 12px 100%, 0 calc(100% - 12px))",
          transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) ${isVisible ? "translateY(0) scale(1)" : "translateY(60px) scale(0.9)"}`,
          opacity: isVisible ? 1 : 0,
          transitionDelay: `${index * 100}ms`,
          boxShadow: isHovered ? `0 0 40px ${color}30, inset 0 0 60px ${color}10` : "none",
        }}
      >
        {/* Dynamic glow effect following cursor */}
        {isHovered && (
          <div
            className="absolute inset-0 pointer-events-none transition-opacity duration-300"
            style={{
              background: `radial-gradient(circle at ${glowPos.x}% ${glowPos.y}%, ${color}30 0%, transparent 50%)`,
            }}
          />
        )}

        {/* Corner accents with service color */}
        <div
          className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 transition-all duration-300"
          style={{ borderColor: isHovered ? color : "rgba(255,255,255,0.3)" }}
        />
        <div
          className="absolute top-0 right-3 w-4 h-4 border-t-2 border-r-2 transition-all duration-300"
          style={{ borderColor: isHovered ? color : "rgba(255,255,255,0.3)" }}
        />
        <div
          className="absolute bottom-3 left-0 w-4 h-4 border-b-2 border-l-2 transition-all duration-300"
          style={{ borderColor: isHovered ? color : "rgba(255,255,255,0.3)" }}
        />
        <div
          className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 transition-all duration-300"
          style={{ borderColor: isHovered ? color : "rgba(255,255,255,0.3)" }}
        />

        {/* Module ID */}
        <div className="absolute top-2 right-4 text-[10px] text-white/30 font-mono">
          MODULE_{String(index + 1).padStart(2, "0")}
        </div>

        {/* Scan line effect on hover */}
        {isHovered && (
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            <div
              className="absolute inset-0 animate-scan"
              style={{
                background: `linear-gradient(to bottom, transparent, ${color}15, transparent)`,
              }}
            />
          </div>
        )}

        {/* Animated border pulse */}
        {isHovered && (
          <div
            className="absolute inset-0 pointer-events-none animate-pulse"
            style={{
              clipPath: "polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 12px 100%, 0 calc(100% - 12px))",
              border: `1px solid ${color}`,
              opacity: 0.5,
            }}
          />
        )}

        {/* Title with glitch effect */}
        <div className="relative mb-2 md:mb-3">
          <h3
            className="text-sm md:text-base lg:text-lg font-mono font-bold tracking-wider text-white transition-all duration-150"
            style={{
              color: isHovered ? color : "white",
              textShadow: isHovered ? `2px 0 #ff00ff, -2px 0 ${color}, 0 0 20px ${color}80` : "none",
            }}
          >
            {title}
          </h3>
          {/* Glitch layers */}
          {isHovered && (
            <>
              <h3
                className="absolute top-0 left-0 text-xl font-mono font-bold tracking-wider opacity-70 animate-glitch-1"
                style={{ color }}
                aria-hidden="true"
              >
                {title}
              </h3>
              <h3
                className="absolute top-0 left-0 text-xl font-mono font-bold tracking-wider text-purple-400 opacity-70 animate-glitch-2"
                aria-hidden="true"
              >
                {title}
              </h3>
            </>
          )}
        </div>

        {/* Tags with staggered animation */}
        <div className="flex flex-wrap gap-2 mb-8">
          {tags.map((tag, i) => (
            <span
              key={tag}
              className="inline-flex items-center text-xs font-mono px-2 py-1 border text-white/60 transition-all duration-300"
              style={{
                transitionDelay: `${i * 50}ms`,
                backgroundColor: isHovered ? `${color}15` : "rgba(255,255,255,0.05)",
                borderColor: isHovered ? `${color}50` : "rgba(255,255,255,0.1)",
                color: isHovered ? color : "rgba(255,255,255,0.6)",
                transform: isHovered ? "translateX(4px)" : "translateX(0)",
              }}
            >
              <span
                className="mr-1 transition-opacity duration-300"
                style={{
                  opacity: isHovered ? 1 : 0,
                  color,
                }}
              >
                {">"}
              </span>
              {tag}
            </span>
          ))}
        </div>

        {/* Status indicator */}
        <div className="absolute bottom-3 left-3 flex items-center gap-2">
          <div
            className="w-2 h-2 rounded-full transition-all duration-300"
            style={{
              backgroundColor: isHovered ? color : "rgba(255,255,255,0.3)",
              boxShadow: isHovered ? `0 0 10px ${color}` : "none",
            }}
          />
          <span
            className="text-[10px] font-mono transition-colors"
            style={{ color: isHovered ? color : "rgba(255,255,255,0.3)" }}
          >
            {isHovered ? "ACTIVE" : "STANDBY"}
          </span>
        </div>

        {/* Enter hint */}
        <div
          className="absolute bottom-3 right-4 text-[10px] font-mono transition-all duration-300"
          style={{
            color: isHovered ? color : "transparent",
            transform: isHovered ? "translateX(0)" : "translateX(10px)",
          }}
        >
          [ENTER]
        </div>
      </div>
    </Link>
  )
}

function AnimatedBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const mouseRef = useRef({ x: -1000, y: -1000 })
  const nodesRef = useRef<
    Array<{
      x: number
      y: number
      baseX: number
      baseY: number
      vx: number
      vy: number
      radius: number
      color: string
    }>
  >([])
  const arcsRef = useRef<
    Array<{
      fromNode: number
      toNode: number
      progress: number
      life: number
      maxLife: number
    }>
  >([])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const resize = () => {
      canvas.width = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
      initNodes()
    }

    const colors = ["#00ffff", "#a855f7", "#22c55e", "#f97316", "#eab308", "#ef4444", "#14b8a6", "#ec4899"]

    const initNodes = () => {
      nodesRef.current = []
      const spacing = 60 // Tighter spacing
      const cols = Math.ceil(canvas.width / spacing) + 1
      const rows = Math.ceil(canvas.height / spacing) + 1

      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          // Slight offset for organic feel
          const offsetX = (row % 2) * (spacing / 2)
          const x = col * spacing + offsetX
          const y = row * spacing
          nodesRef.current.push({
            x,
            y,
            baseX: x,
            baseY: y,
            vx: 0,
            vy: 0,
            radius: 1.5,
            color: colors[Math.floor(Math.random() * colors.length)],
          })
        }
      }
    }

    resize()
    window.addEventListener("resize", resize)

    let animationId: number
    let time = 0

    const drawLightning = (
      x1: number,
      y1: number,
      x2: number,
      y2: number,
      color: string,
      intensity: number,
      segments = 8,
    ) => {
      const points: { x: number; y: number }[] = [{ x: x1, y: y1 }]
      const dx = x2 - x1
      const dy = y2 - y1
      const dist = Math.sqrt(dx * dx + dy * dy)

      // Generate jagged path
      for (let i = 1; i < segments; i++) {
        const t = i / segments
        const midX = x1 + dx * t
        const midY = y1 + dy * t
        // Perpendicular offset for jagged effect
        const perpX = -dy / dist
        const perpY = dx / dist
        const offset = (Math.random() - 0.5) * dist * 0.15
        points.push({
          x: midX + perpX * offset,
          y: midY + perpY * offset,
        })
      }
      points.push({ x: x2, y: y2 })

      // Draw main bolt
      ctx.strokeStyle = color
      ctx.lineWidth = 1.5 * intensity
      ctx.shadowColor = color
      ctx.shadowBlur = 15 * intensity
      ctx.beginPath()
      ctx.moveTo(points[0].x, points[0].y)
      for (let i = 1; i < points.length; i++) {
        ctx.lineTo(points[i].x, points[i].y)
      }
      ctx.stroke()

      // Draw core (brighter)
      ctx.strokeStyle = "#ffffff"
      ctx.lineWidth = 0.5 * intensity
      ctx.shadowBlur = 5
      ctx.beginPath()
      ctx.moveTo(points[0].x, points[0].y)
      for (let i = 1; i < points.length; i++) {
        ctx.lineTo(points[i].x, points[i].y)
      }
      ctx.stroke()

      ctx.shadowBlur = 0
    }

    const animate = () => {
      ctx.fillStyle = "rgba(0, 0, 0, 0.25)"
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      const mx = mouseRef.current.x
      const my = mouseRef.current.y
      time += 0.02

      const mouseActive = mx > 0 && my > 0
      const nearbyNodes: number[] = []

      // Update nodes and find nearby ones to mouse
      nodesRef.current.forEach((node, i) => {
        // Subtle breathing motion
        const breathX = Math.sin(time * 0.5 + i * 0.1) * 2
        const breathY = Math.cos(time * 0.4 + i * 0.15) * 2

        const dx = mx - node.x
        const dy = my - node.y
        const dist = Math.sqrt(dx * dx + dy * dy)

        if (mouseActive && dist < 150) {
          nearbyNodes.push(i)
          const force = (150 - dist) / 150
          node.vx += (dx / dist) * force * 0.8
          node.vy += (dy / dist) * force * 0.8
        }

        // Return to base
        node.vx += (node.baseX + breathX - node.x) * 0.04
        node.vy += (node.baseY + breathY - node.y) * 0.04

        // Damping
        node.vx *= 0.88
        node.vy *= 0.88
        node.x += node.vx
        node.y += node.vy
      })

      nodesRef.current.forEach((node, i) => {
        nodesRef.current.forEach((other, j) => {
          if (j <= i) return
          const nodeDist = Math.sqrt((node.x - other.x) ** 2 + (node.y - other.y) ** 2)
          if (nodeDist < 80) {
            const dx = mx - node.x
            const dy = my - node.y
            const dist = Math.sqrt(dx * dx + dy * dy)
            const otherDx = mx - other.x
            const otherDy = my - other.y
            const otherDist = Math.sqrt(otherDx * otherDx + otherDy * otherDy)

            const intensity = mouseActive && dist < 150 ? (150 - dist) / 150 : 0
            const otherIntensity = mouseActive && otherDist < 150 ? (150 - otherDist) / 150 : 0
            const lineIntensity = Math.max(intensity, otherIntensity)

            if (lineIntensity > 0.1) {
              // Electrified - bright cyan
              ctx.strokeStyle = `rgba(0, 255, 255, ${lineIntensity * 0.6})`
              ctx.lineWidth = lineIntensity * 2
              ctx.shadowColor = "#00ffff"
              ctx.shadowBlur = lineIntensity * 10
            } else {
              // Baseline - very faint
              ctx.strokeStyle = `rgba(255, 255, 255, 0.03)`
              ctx.lineWidth = 0.5
              ctx.shadowBlur = 0
            }
            ctx.beginPath()
            ctx.moveTo(node.x, node.y)
            ctx.lineTo(other.x, other.y)
            ctx.stroke()
            ctx.shadowBlur = 0
          }
        })
      })

      if (mouseActive && nearbyNodes.length > 0) {
        // Sort by distance and take closest ones
        nearbyNodes.sort((a, b) => {
          const distA = Math.sqrt((nodesRef.current[a].x - mx) ** 2 + (nodesRef.current[a].y - my) ** 2)
          const distB = Math.sqrt((nodesRef.current[b].x - mx) ** 2 + (nodesRef.current[b].y - my) ** 2)
          return distA - distB
        })

        // Draw lightning to closest nodes
        const arcCount = Math.min(nearbyNodes.length, 6)
        for (let i = 0; i < arcCount; i++) {
          const nodeIdx = nearbyNodes[i]
          const node = nodesRef.current[nodeIdx]
          const dist = Math.sqrt((node.x - mx) ** 2 + (node.y - my) ** 2)
          const intensity = (150 - dist) / 150

          // Flicker effect
          if (Math.random() > 0.3) {
            drawLightning(mx, my, node.x, node.y, node.color, intensity * 0.8, 6)
          }
        }

        for (let i = 0; i < Math.min(nearbyNodes.length - 1, 4); i++) {
          const nodeA = nodesRef.current[nearbyNodes[i]]
          const nodeB = nodesRef.current[nearbyNodes[i + 1]]
          const chainDist = Math.sqrt((nodeA.x - nodeB.x) ** 2 + (nodeA.y - nodeB.y) ** 2)
          if (chainDist < 100 && Math.random() > 0.5) {
            drawLightning(nodeA.x, nodeA.y, nodeB.x, nodeB.y, "#a855f7", 0.5, 4)
          }
        }

        ctx.beginPath()
        ctx.arc(mx, my, 4, 0, Math.PI * 2)
        ctx.fillStyle = "#ffffff"
        ctx.shadowColor = "#00ffff"
        ctx.shadowBlur = 20
        ctx.fill()

        // Outer ring
        ctx.beginPath()
        ctx.arc(mx, my, 8 + Math.sin(time * 10) * 2, 0, Math.PI * 2)
        ctx.strokeStyle = "#00ffff"
        ctx.lineWidth = 1.5
        ctx.stroke()

        // Sparks around cursor
        for (let i = 0; i < 4; i++) {
          const angle = time * 5 + (i * Math.PI) / 2
          const sparkDist = 15 + Math.sin(time * 15 + i) * 5
          const sx = mx + Math.cos(angle) * sparkDist
          const sy = my + Math.sin(angle) * sparkDist
          ctx.beginPath()
          ctx.arc(sx, sy, 1.5, 0, Math.PI * 2)
          ctx.fillStyle = i % 2 === 0 ? "#00ffff" : "#a855f7"
          ctx.fill()
        }
        ctx.shadowBlur = 0
      }

      // Draw nodes - only visible when near mouse
      nodesRef.current.forEach((node) => {
        const dx = mx - node.x
        const dy = my - node.y
        const dist = Math.sqrt(dx * dx + dy * dy)
        const isNearMouse = mouseActive && dist < 150
        const intensity = isNearMouse ? (150 - dist) / 150 : 0

        // Only draw if near mouse
        if (intensity > 0.05) {
          // Node glow when electrified
          if (intensity > 0.2) {
            ctx.beginPath()
            ctx.arc(node.x, node.y, 8 * intensity, 0, Math.PI * 2)
            const gradient = ctx.createRadialGradient(node.x, node.y, 0, node.x, node.y, 8 * intensity)
            gradient.addColorStop(0, node.color + "60")
            gradient.addColorStop(1, "transparent")
            ctx.fillStyle = gradient
            ctx.fill()
          }

          // Core dot - fades with distance
          ctx.beginPath()
          const nodeRadius = intensity > 0.05 ? node.radius + intensity * 2 : 0.8
          ctx.arc(node.x, node.y, nodeRadius, 0, Math.PI * 2)

          if (intensity > 0.3) {
            ctx.fillStyle = node.color
            ctx.shadowColor = node.color
            ctx.shadowBlur = 8
          } else if (intensity > 0.05) {
            ctx.fillStyle = `rgba(255,255,255,${intensity * 0.5})`
            ctx.shadowBlur = 0
          } else {
            // Baseline - barely visible dots
            ctx.fillStyle = `rgba(255, 255, 255, 0.04)`
            ctx.shadowBlur = 0
          }
          ctx.fill()
          ctx.shadowBlur = 0
        }
      })

      animationId = requestAnimationFrame(animate)
    }

    animate()

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect()
      mouseRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      }
    }

    const handleMouseLeave = () => {
      mouseRef.current = { x: -1000, y: -1000 }
    }

    canvas.addEventListener("mousemove", handleMouseMove)
    canvas.addEventListener("mouseleave", handleMouseLeave)

    return () => {
      window.removeEventListener("resize", resize)
      canvas.removeEventListener("mousemove", handleMouseMove)
      canvas.removeEventListener("mouseleave", handleMouseLeave)
      cancelAnimationFrame(animationId)
    }
  }, [])

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
}

export function ServicesGrid() {
  const [visibleCards, setVisibleCards] = useState<boolean[]>(new Array(services.length).fill(false))
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            services.forEach((_, index) => {
              setTimeout(() => {
                setVisibleCards((prev) => {
                  const next = [...prev]
                  next[index] = true
                  return next
                })
              }, index * 150)
            })
          }
        })
      },
      { threshold: 0.2 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="h-screen w-full bg-black snap-start flex items-center justify-center p-8 md:p-12 lg:p-16 relative overflow-hidden"
    >
      <AnimatedBackground />

      {/* Content container with constrained size for background interaction on all sides */}
      <div className="max-w-6xl w-full h-full max-h-[calc(100vh-4rem)] md:max-h-[calc(100vh-6rem)] lg:max-h-[calc(100vh-8rem)] flex flex-col justify-center">
        {/* Section header with animated underline */}
        <div className="mb-4 md:mb-6 relative z-10 pointer-events-none flex-shrink-0">
          <div className="flex items-center gap-4 mb-2">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent animate-pulse" />
            <span className="text-[10px] md:text-xs font-mono text-white/40 tracking-[0.3em]">SYSTEM.MODULES</span>
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-purple-500/50 to-transparent animate-pulse" />
          </div>
          <h2 className="text-2xl md:text-3xl font-mono font-bold text-center text-white tracking-tight">
            <span className="text-cyan-400 animate-pulse">[</span> SERVICES{" "}
            <span className="text-cyan-400 animate-pulse">]</span>
          </h2>
        </div>

        {/* Services grid - 4 columns on large screens */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 relative z-10 flex-1 min-h-0">
          {services.map((service, index) => (
            <ServiceCard key={service.title} {...service} index={index} isVisible={visibleCards[index]} />
          ))}
        </div>

        {/* Footer decoration */}
        <div className="mt-4 md:mt-6 flex items-center justify-center gap-2 text-[10px] md:text-xs font-mono text-white/20 relative z-10 pointer-events-none flex-shrink-0">
          <span className="w-8 h-px bg-gradient-to-r from-transparent to-cyan-500/50" />
          <span className="animate-pulse">
            {"<"}/SERVICES{">"}
          </span>
          <span className="w-8 h-px bg-gradient-to-l from-transparent to-purple-500/50" />
        </div>
      </div>
    </section>
  )
}
