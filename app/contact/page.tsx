"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import Link from "next/link"
import { ArrowLeft, Zap, Send, Phone, MapPin, Mail, CheckCircle } from "lucide-react"
import { Footer } from "@/components/footer"

export default function ContactPage() {
  const [formState, setFormState] = useState({ name: "", email: "", message: "", service: "" })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    document.title = "Adstonix | Contact"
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
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener("resize", resize)

    const nodes: { x: number; y: number; vx: number; vy: number }[] = []
    for (let i = 0; i < 50; i++) {
      nodes.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
      })
    }

    const animate = () => {
      ctx.fillStyle = "rgba(0, 0, 0, 0.05)"
      ctx.fillRect(0, 0, canvas.width, canvas.height)
      time += 0.01

      nodes.forEach((node, i) => {
        node.x += node.vx
        node.y += node.vy
        if (node.x < 0 || node.x > canvas.width) node.vx *= -1
        if (node.y < 0 || node.y > canvas.height) node.vy *= -1

        ctx.beginPath()
        ctx.arc(node.x, node.y, 2, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(0, 255, 255, ${0.3 + Math.sin(time + i) * 0.2})`
        ctx.fill()

        nodes.slice(i + 1).forEach((other) => {
          const dist = Math.hypot(node.x - other.x, node.y - other.y)
          if (dist < 100) {
            ctx.beginPath()
            ctx.moveTo(node.x, node.y)
            ctx.lineTo(other.x, other.y)
            ctx.strokeStyle = `rgba(0, 255, 255, ${(1 - dist / 100) * 0.1})`
            ctx.stroke()
          }
        })
      })

      animationId = requestAnimationFrame(animate)
    }
    animate()

    return () => {
      window.removeEventListener("resize", resize)
      cancelAnimationFrame(animationId)
    }
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    await new Promise((resolve) => setTimeout(resolve, 1500))
    setIsSubmitting(false)
    setIsSubmitted(true)
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none" />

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

      <div className="relative pt-32 pb-20 px-6">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 border border-cyan-500/30 bg-cyan-500/5 mb-8">
              <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
              <span className="font-mono text-xs text-cyan-400">TRANSMISSION.OPEN</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
              <span className="text-white">GET IN</span> <span className="text-cyan-400">TOUCH</span>
            </h1>

            <p className="text-lg text-white/60 font-mono max-w-xl mx-auto">
              Ready to start your next project? Send us a transmission.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div className="space-y-8">
              <div className="p-6 border border-white/10 bg-white/[0.02]">
                <h3 className="font-mono text-xs text-white/40 mb-6">DIRECT.CHANNELS</h3>

                <div className="space-y-6">
                  <a href="tel:+18044733300" className="flex items-center gap-4 group">
                    <div className="w-12 h-12 border border-cyan-500/30 bg-cyan-500/5 flex items-center justify-center group-hover:bg-cyan-500/10 transition-colors">
                      <Phone className="w-5 h-5 text-cyan-400" />
                    </div>
                    <div>
                      <div className="font-mono text-xs text-white/40">PHONE</div>
                      <div className="font-mono text-white group-hover:text-cyan-400 transition-colors">
                        (804) 473-3300
                      </div>
                    </div>
                  </a>

                  <a href="mailto:hello@adstonix.com" className="flex items-center gap-4 group">
                    <div className="w-12 h-12 border border-purple-500/30 bg-purple-500/5 flex items-center justify-center group-hover:bg-purple-500/10 transition-colors">
                      <Mail className="w-5 h-5 text-purple-400" />
                    </div>
                    <div>
                      <div className="font-mono text-xs text-white/40">EMAIL</div>
                      <div className="font-mono text-white group-hover:text-purple-400 transition-colors">
                        hello@adstonix.com
                      </div>
                    </div>
                  </a>

                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 border border-green-500/30 bg-green-500/5 flex items-center justify-center">
                      <MapPin className="w-5 h-5 text-green-400" />
                    </div>
                    <div>
                      <div className="font-mono text-xs text-white/40">LOCATION</div>
                      <div className="font-mono text-white text-sm">
                        8401 MAYLAND DR #5665
                        <br />
                        RICHMOND, VA 23294, USA
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-6 border border-white/10 bg-white/[0.02]">
                <h3 className="font-mono text-xs text-white/40 mb-4">RESPONSE.TIME</h3>
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-green-400 animate-pulse shadow-[0_0_10px_rgba(74,222,128,0.5)]" />
                  <span className="font-mono text-sm text-white/60">Typically within 24 hours</span>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div
              className="p-8 border border-white/10 bg-white/[0.02]"
              style={{
                clipPath: "polygon(0 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 16px 100%, 0 calc(100% - 16px))",
              }}
            >
              {isSubmitted ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <CheckCircle className="w-16 h-16 text-green-400 mb-6" />
                  <h3 className="text-2xl font-bold mb-2">TRANSMISSION RECEIVED</h3>
                  <p className="text-white/60 font-mono text-sm">We'll get back to you shortly.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="flex items-center gap-2 mb-8">
                    <div className="w-2 h-2 rounded-full bg-cyan-400" />
                    <span className="font-mono text-xs text-white/40">NEW.TRANSMISSION</span>
                  </div>

                  <div>
                    <label className="block font-mono text-xs text-white/40 mb-2">IDENTIFIER</label>
                    <input
                      type="text"
                      required
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      className="w-full px-4 py-3 bg-black border border-white/20 font-mono text-white placeholder-white/30 focus:border-cyan-500/50 focus:outline-none transition-colors"
                      placeholder="Your name"
                    />
                  </div>

                  <div>
                    <label className="block font-mono text-xs text-white/40 mb-2">CONTACT.FREQUENCY</label>
                    <input
                      type="email"
                      required
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      className="w-full px-4 py-3 bg-black border border-white/20 font-mono text-white placeholder-white/30 focus:border-cyan-500/50 focus:outline-none transition-colors"
                      placeholder="your@email.com"
                    />
                  </div>

                  <div>
                    <label className="block font-mono text-xs text-white/40 mb-2">SERVICE.TYPE</label>
                    <select
                      value={formState.service}
                      onChange={(e) => setFormState({ ...formState, service: e.target.value })}
                      className="w-full px-4 py-3 bg-black border border-white/20 font-mono text-white focus:border-cyan-500/50 focus:outline-none transition-colors"
                    >
                      <option value="">Select a service...</option>
                      <option value="ai">AI Strategy</option>
                      <option value="web">Website / Web App</option>
                      <option value="branding">Branding</option>
                      <option value="web3">Web3 / Blockchain</option>
                      <option value="security">Security</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-mono text-xs text-white/40 mb-2">MESSAGE.PAYLOAD</label>
                    <textarea
                      required
                      rows={5}
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      className="w-full px-4 py-3 bg-black border border-white/20 font-mono text-white placeholder-white/30 focus:border-cyan-500/50 focus:outline-none transition-colors resize-none"
                      placeholder="Tell us about your project..."
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 bg-cyan-500 text-black font-mono font-bold flex items-center justify-center gap-2 hover:bg-cyan-400 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                        TRANSMITTING...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        SEND TRANSMISSION
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
