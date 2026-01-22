"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { ArrowLeft, Zap, Target, Shield, Rocket, Users, Code } from "lucide-react"
import { Footer } from "@/components/footer"

const values = [
  {
    icon: Target,
    title: "PRECISION",
    description: "Every line of code, every pixel, every strategy is crafted with surgical precision.",
    color: "#00ffff",
  },
  {
    icon: Shield,
    title: "SECURITY",
    description: "We build with security-first mindset, protecting your digital assets.",
    color: "#ef4444",
  },
  {
    icon: Rocket,
    title: "INNOVATION",
    description: "Pushing boundaries with cutting-edge technologies and creative solutions.",
    color: "#a855f7",
  },
  {
    icon: Users,
    title: "PARTNERSHIP",
    description: "We work alongside you, not just for you. Your success is our mission.",
    color: "#22c55e",
  },
  {
    icon: Code,
    title: "EXCELLENCE",
    description: "No shortcuts. No compromises. Only exceptional quality.",
    color: "#f97316",
  },
  {
    icon: Zap,
    title: "SPEED",
    description: "Fast execution without sacrificing quality. Time is your competitive advantage.",
    color: "#eab308",
  },
]

const stats = [
  { value: "50+", label: "PROJECTS DEPLOYED" },
  { value: "99.9%", label: "UPTIME ACHIEVED" },
  { value: "24/7", label: "SUPPORT AVAILABLE" },
  { value: "∞", label: "POSSIBILITIES" },
]

export default function AboutPage() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
  
  useEffect(() => {
    document.title = "Adstonix | About"
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    let animationId: number
    let time = 0

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight * 2
    }
    resize()
    window.addEventListener("resize", resize)

    const animate = () => {
      ctx.fillStyle = "rgba(0, 0, 0, 0.1)"
      ctx.fillRect(0, 0, canvas.width, canvas.height)
      time += 0.01

      // Draw flowing lines
      for (let i = 0; i < 20; i++) {
        ctx.beginPath()
        ctx.strokeStyle = `rgba(0, 255, 255, ${0.02 + Math.sin(time + i) * 0.01})`
        ctx.lineWidth = 1

        const y = ((i * canvas.height) / 20 + time * 50) % canvas.height
        ctx.moveTo(0, y)

        for (let x = 0; x < canvas.width; x += 20) {
          const wave = Math.sin(x * 0.01 + time + i) * 20
          ctx.lineTo(x, y + wave)
        }
        ctx.stroke()
      }

      // Mouse glow
      const gradient = ctx.createRadialGradient(mousePos.x, mousePos.y, 0, mousePos.x, mousePos.y, 200)
      gradient.addColorStop(0, "rgba(0, 255, 255, 0.1)")
      gradient.addColorStop(1, "transparent")
      ctx.fillStyle = gradient
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      animationId = requestAnimationFrame(animate)
    }
    animate()

    return () => {
      window.removeEventListener("resize", resize)
      cancelAnimationFrame(animationId)
    }
  }, [mousePos])

  return (
    <div className="min-h-screen bg-black text-white" onMouseMove={(e) => setMousePos({ x: e.clientX, y: e.clientY })}>
      <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none opacity-50" />

      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-2 text-white/60 hover:text-cyan-400 transition-colors font-mono text-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            BACK
          </Link>
          <div className="flex items-center gap-2">
            <Zap className="w-5 h-5 text-cyan-400" />
            <span className="font-mono font-bold tracking-wider">ADSTONIX</span>
          </div>
          <div className="w-20" />
        </div>
      </header>

      {/* Hero */}
      <section className="relative pt-32 pb-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 border border-cyan-500/30 bg-cyan-500/5 mb-8">
            <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            <span className="font-mono text-xs text-cyan-400">SYSTEM.IDENTITY</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
            <span className="text-white">ABOUT</span> <span className="text-cyan-400">ADSTONIX</span>
          </h1>

          <p className="text-lg text-white/60 font-mono leading-relaxed max-w-2xl mx-auto">
            We are digital architects building the future. From AI-powered solutions to blockchain infrastructure, we
            transform complex challenges into elegant, high-performance systems.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="relative py-16 px-6 border-y border-white/10">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, idx) => (
            <div key={idx} className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-cyan-400 mb-2">{stat.value}</div>
              <div className="font-mono text-xs text-white/40">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Mission */}
      <section className="relative py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-4 mb-8">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent to-white/20" />
            <span className="font-mono text-xs text-white/40">OUR.MISSION</span>
            <div className="h-px flex-1 bg-gradient-to-l from-transparent to-white/20" />
          </div>

          <blockquote className="text-2xl md:text-3xl font-light text-center text-white/80 leading-relaxed">
            "To empower businesses with <span className="text-cyan-400">cutting-edge technology</span> that drives
            growth, enhances security, and creates{" "}
            <span className="text-purple-400">unforgettable digital experiences</span>."
          </blockquote>
        </div>
      </section>

      {/* Values */}
      <section className="relative py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-16">
            <span className="text-white/40">CORE.</span>VALUES
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((value, idx) => (
              <div
                key={idx}
                className="group relative p-6 border border-white/10 bg-white/[0.02] hover:bg-white/[0.05] transition-all duration-300"
                style={{
                  clipPath: "polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 12px 100%, 0 calc(100% - 12px))",
                }}
              >
                <div
                  className="absolute top-0 right-0 w-12 h-12 opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{ background: `radial-gradient(circle at top right, ${value.color}20 0%, transparent 70%)` }}
                />

                <value.icon className="w-8 h-8 mb-4 transition-colors duration-300" style={{ color: value.color }} />
                <h3 className="font-mono font-bold text-lg mb-2 group-hover:text-white transition-colors">
                  {value.title}
                </h3>
                <p className="text-sm text-white/50 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-20 px-6">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-2xl font-bold mb-6">READY TO BUILD SOMETHING GREAT?</h2>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-cyan-500 text-black font-mono font-bold hover:bg-cyan-400 transition-colors"
          >
            <Zap className="w-4 h-4" />
            INITIATE CONTACT
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  )
}
