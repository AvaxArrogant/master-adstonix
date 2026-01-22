"use client"

import { useState, useEffect, useRef, useCallback } from "react"
import Link from "next/link"
import Image from "next/image"
import { Check, X, Phone, Calendar, Clock, DollarSign, Users, Zap, ArrowRight, ChevronDown, MessageSquare, Brain, BarChart3, Shield } from "lucide-react"

// Interactive neural network background
function NeuralBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const mouseRef = useRef({ x: 0, y: 0 })
  const nodesRef = useRef<{ x: number; y: number; vx: number; vy: number; baseX: number; baseY: number }[]>([])
  const animationRef = useRef<number>(0)
  
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    
    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = document.documentElement.scrollHeight
      initNodes()
    }
    
    const initNodes = () => {
      const nodes: typeof nodesRef.current = []
      const spacing = 120
      const cols = Math.ceil(canvas.width / spacing) + 1
      const rows = Math.ceil(canvas.height / spacing) + 1
      
      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          const x = i * spacing + (j % 2) * (spacing / 2)
          const y = j * spacing
          nodes.push({
            x, y,
            baseX: x,
            baseY: y,
            vx: 0,
            vy: 0
          })
        }
      }
      nodesRef.current = nodes
    }
    
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY + window.scrollY }
    }
    
    const handleScroll = () => {
      mouseRef.current.y = mouseRef.current.y
    }
    
    const animate = () => {
      if (!ctx || !canvas) return
      
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      
      const mouse = mouseRef.current
      const nodes = nodesRef.current
      
      // Update and draw nodes
      for (let i = 0; i < nodes.length; i++) {
        const node = nodes[i]
        
        // Mouse influence
        const dx = mouse.x - node.x
        const dy = mouse.y - node.y
        const dist = Math.sqrt(dx * dx + dy * dy)
        const maxDist = 200
        
        if (dist < maxDist) {
          const force = (1 - dist / maxDist) * 0.5
          node.vx += dx * force * 0.01
          node.vy += dy * force * 0.01
        }
        
        // Return to base position
        node.vx += (node.baseX - node.x) * 0.02
        node.vy += (node.baseY - node.y) * 0.02
        
        // Apply velocity with damping
        node.vx *= 0.9
        node.vy *= 0.9
        node.x += node.vx
        node.y += node.vy
        
        // Draw connections to nearby nodes
        for (let j = i + 1; j < nodes.length; j++) {
          const other = nodes[j]
          const cdx = other.x - node.x
          const cdy = other.y - node.y
          const cdist = Math.sqrt(cdx * cdx + cdy * cdy)
          
          if (cdist < 150) {
            // Check mouse proximity for glow
            const midX = (node.x + other.x) / 2
            const midY = (node.y + other.y) / 2
            const mouseDist = Math.sqrt((mouse.x - midX) ** 2 + (mouse.y - midY) ** 2)
            
            let alpha = 0.03 // Base visibility
            let lineWidth = 0.5
            
            if (mouseDist < 200) {
              const intensity = 1 - mouseDist / 200
              alpha = 0.03 + intensity * 0.15
              lineWidth = 0.5 + intensity * 1.5
              
              // Add glow for nearby lines
              if (intensity > 0.3) {
                ctx.beginPath()
                ctx.moveTo(node.x, node.y)
                ctx.lineTo(other.x, other.y)
                ctx.strokeStyle = `rgba(6, 182, 212, ${intensity * 0.2})`
                ctx.lineWidth = lineWidth + 4
                ctx.stroke()
              }
            }
            
            ctx.beginPath()
            ctx.moveTo(node.x, node.y)
            ctx.lineTo(other.x, other.y)
            ctx.strokeStyle = `rgba(6, 182, 212, ${alpha})`
            ctx.lineWidth = lineWidth
            ctx.stroke()
          }
        }
        
        // Draw node
        const nodeDist = Math.sqrt((mouse.x - node.x) ** 2 + (mouse.y - node.y) ** 2)
        let nodeAlpha = 0.05
        let nodeRadius = 1.5
        
        if (nodeDist < 200) {
          const intensity = 1 - nodeDist / 200
          nodeAlpha = 0.05 + intensity * 0.6
          nodeRadius = 1.5 + intensity * 2
          
          // Glow effect
          if (intensity > 0.2) {
            ctx.beginPath()
            ctx.arc(node.x, node.y, nodeRadius + 6, 0, Math.PI * 2)
            ctx.fillStyle = `rgba(6, 182, 212, ${intensity * 0.15})`
            ctx.fill()
          }
        }
        
        ctx.beginPath()
        ctx.arc(node.x, node.y, nodeRadius, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(6, 182, 212, ${nodeAlpha})`
        ctx.fill()
      }
      
      animationRef.current = requestAnimationFrame(animate)
    }
    
    resize()
    window.addEventListener('resize', resize)
    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('scroll', handleScroll)
    animate()
    
    return () => {
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('scroll', handleScroll)
      cancelAnimationFrame(animationRef.current)
    }
  }, [])
  
  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ opacity: 0.7 }}
    />
  )
}

// Animated phone chat component
function PhoneAnimation() {
  const [messages, setMessages] = useState<{ type: 'ai' | 'user', text: string, visible: boolean }[]>([])
  const messagesRef = useRef<HTMLDivElement>(null)
  
  const chatScript = [
    { type: 'ai' as const, text: "Hi! Thanks for calling Smith Dental. How can I help you today?" },
    { type: 'user' as const, text: "I'd like to book a cleaning appointment" },
    { type: 'ai' as const, text: "I'd be happy to help! I have openings tomorrow at 2pm or Thursday at 10am. Which works better?" },
    { type: 'user' as const, text: "Thursday at 10am please" },
    { type: 'ai' as const, text: "Perfect! You're booked for Thursday at 10am. I've sent a confirmation to your phone. See you then!" },
  ]
  
  useEffect(() => {
    let index = 0
    const interval = setInterval(() => {
      if (index < chatScript.length) {
        setMessages(prev => [...prev, { ...chatScript[index], visible: true }])
        index++
      } else {
        // Reset after a pause
        setTimeout(() => {
          setMessages([])
          index = 0
        }, 3000)
      }
    }, 2000)
    
    return () => clearInterval(interval)
  }, [])
  
  useEffect(() => {
    if (messagesRef.current) {
      messagesRef.current.scrollTop = messagesRef.current.scrollHeight
    }
  }, [messages])
  
  return (
    <div className="relative w-[280px] md:w-[320px] h-[500px] md:h-[580px]">
      {/* Phone frame */}
      <div className="absolute inset-0 bg-gradient-to-b from-zinc-800 to-zinc-900 rounded-[3rem] p-2 shadow-2xl shadow-cyan-500/20">
        {/* Screen */}
        <div className="relative w-full h-full bg-zinc-950 rounded-[2.5rem] overflow-hidden">
          {/* Notch */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-6 bg-zinc-900 rounded-b-2xl" />
          
          {/* Header */}
          <div className="pt-10 pb-3 px-4 bg-gradient-to-b from-cyan-500/20 to-transparent border-b border-cyan-500/20">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-400 to-purple-500 flex items-center justify-center">
                <Brain className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-white font-semibold text-sm">AI Receptionist</p>
                <p className="text-cyan-400 text-xs flex items-center gap-1">
                  <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                  Active Now
                </p>
              </div>
            </div>
          </div>
          
          {/* Messages */}
          <div ref={messagesRef} className="h-[calc(100%-120px)] overflow-y-auto p-4 space-y-3 scrollbar-hide">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'} animate-in slide-in-from-bottom-2 duration-300`}
              >
                <div
                  className={`max-w-[80%] px-4 py-2 rounded-2xl text-sm ${
                    msg.type === 'user'
                      ? 'bg-cyan-500 text-white rounded-br-md'
                      : 'bg-zinc-800 text-zinc-100 rounded-bl-md'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            {messages.length > 0 && messages.length < chatScript.length && (
              <div className="flex justify-start">
                <div className="bg-zinc-800 px-4 py-2 rounded-2xl rounded-bl-md">
                  <div className="flex gap-1">
                    <span className="w-2 h-2 bg-zinc-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-2 h-2 bg-zinc-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-2 h-2 bg-zinc-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              </div>
            )}
          </div>
          
          {/* Input area */}
          <div className="absolute bottom-0 left-0 right-0 p-4 bg-zinc-900/90 backdrop-blur">
            <div className="flex items-center gap-2 bg-zinc-800 rounded-full px-4 py-2">
              <span className="text-zinc-500 text-sm flex-1">Message...</span>
              <div className="w-8 h-8 bg-cyan-500 rounded-full flex items-center justify-center">
                <ArrowRight className="w-4 h-4 text-white" />
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Glow effects */}
      <div className="absolute -inset-4 bg-cyan-500/20 blur-3xl rounded-full -z-10" />
      <div className="absolute -inset-8 bg-purple-500/10 blur-3xl rounded-full -z-10" />
    </div>
  )
}

// Comparison table component
function ComparisonTable() {
  const features = [
    { feature: "Availability", traditional: "9 AM – 5 PM (Mon-Fri)", adstonix: "24/7/365 (Nights & Holidays)", winner: "adstonix" },
    { feature: "Capacity", traditional: "1 Call at a time (busy signals)", adstonix: "Unlimited Concurrent Calls", winner: "adstonix" },
    { feature: "Cost", traditional: "$2,800/mo + Benefits", adstonix: "$297/mo (Flat Rate)", winner: "adstonix" },
    { feature: "Training Time", traditional: "2-4 Weeks", adstonix: "Instant (Uploads in seconds)", winner: "adstonix" },
    { feature: "Attitude", traditional: "Can have bad days", adstonix: "Always Perfect & Professional", winner: "adstonix" },
    { feature: "Booking Speed", traditional: "Manual entry (slow)", adstonix: "Instant Calendar Sync", winner: "adstonix" },
  ]
  
  return (
    <div className="w-full overflow-x-auto">
      <table className="w-full border-collapse">
        <thead>
          <tr>
            <th className="p-4 text-left text-zinc-400 font-mono text-sm border-b border-zinc-800">Feature</th>
            <th className="p-4 text-center text-red-400 font-mono text-sm border-b border-zinc-800">
              <span className="flex items-center justify-center gap-2">
                <Users className="w-4 h-4" />
                Traditional Receptionist
              </span>
            </th>
            <th className="p-4 text-center text-cyan-400 font-mono text-sm border-b border-zinc-800">
              <span className="flex items-center justify-center gap-2">
                <Brain className="w-4 h-4" />
                Adstonix AI Agent
              </span>
            </th>
          </tr>
        </thead>
        <tbody>
          {features.map((row, i) => (
            <tr key={i} className="group hover:bg-zinc-900/50 transition-colors">
              <td className="p-4 text-white font-medium border-b border-zinc-800/50">{row.feature}</td>
              <td className="p-4 text-center text-zinc-400 border-b border-zinc-800/50 group-hover:text-red-400 transition-colors">
                <div className="flex items-center justify-center gap-2">
                  <X className="w-4 h-4 text-red-500" />
                  {row.traditional}
                </div>
              </td>
              <td className="p-4 text-center border-b border-zinc-800/50">
                <div className="flex items-center justify-center gap-2 text-cyan-400">
                  <Check className="w-4 h-4 text-green-400" />
                  {row.adstonix}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

// Pricing card component
function PricingCard({ 
  title, 
  price, 
  period, 
  features, 
  cta, 
  popular = false,
  savings
}: { 
  title: string
  price: string
  period: string
  features: string[]
  cta: string
  popular?: boolean
  savings?: string
}) {
  return (
    <div className={`relative group ${popular ? 'scale-105 z-10' : ''}`}>
      {popular && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full text-xs font-bold text-white">
          MOST POPULAR
        </div>
      )}
      
      {/* Glassmorphism card */}
      <div className={`relative p-8 rounded-2xl backdrop-blur-xl transition-all duration-300 ${
        popular 
          ? 'bg-gradient-to-b from-cyan-500/20 to-purple-500/20 border-2 border-cyan-500/50' 
          : 'bg-white/5 border border-zinc-800 hover:border-cyan-500/30'
      }`}>
        {/* Glow effect */}
        <div className={`absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${
          popular ? 'bg-cyan-500/10' : 'bg-white/5'
        }`} />
        
        <div className="relative z-10">
          <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
          <div className="flex items-baseline gap-1 mb-1">
            <span className="text-4xl font-bold text-white">{price}</span>
            <span className="text-zinc-400">/{period}</span>
          </div>
          {savings && (
            <p className="text-green-400 text-sm mb-6">{savings}</p>
          )}
          
          <ul className="space-y-3 mb-8">
            {features.map((feature, i) => (
              <li key={i} className="flex items-start gap-3 text-zinc-300">
                <Check className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
          
          <a 
            href="https://book.adstonix.com/#/4774700000000057006"
            target="_blank"
            rel="noopener noreferrer"
            className={`block w-full py-3 px-6 rounded-lg font-semibold text-center transition-all duration-300 ${
            popular
              ? 'bg-gradient-to-r from-cyan-500 to-purple-500 text-white hover:shadow-lg hover:shadow-cyan-500/25 hover:scale-105'
              : 'bg-zinc-800 text-white hover:bg-zinc-700'
          }`}>
            {cta}
          </a>
        </div>
      </div>
    </div>
  )
}

// FAQ Accordion component
function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)
  
  const faqs = [
    {
      q: "What if the AI can't answer a question?",
      a: "No problem. You set the rules. For any question outside its scope, the AI can seamlessly transfer the call to your cell phone or take a detailed message. You are always in control."
    },
    {
      q: "Does it sound like a robot?",
      a: "Not at all. Our AI uses the most advanced voice synthesis technology available. Callers often can't tell they're speaking with an AI. The voice is warm, professional, and natural-sounding."
    },
    {
      q: "How fast is the setup?",
      a: "Most businesses are live within 15 minutes. You simply upload your business info, set your hours, connect your calendar, and you're done. We also offer white-glove onboarding if you prefer."
    },
    {
      q: "Can it integrate with my calendar?",
      a: "Yes! Adstonix AI integrates natively with Google Calendar, Outlook, Calendly, and most major scheduling platforms. Appointments are booked in real-time with zero double-bookings."
    },
    {
      q: "What happens if I cancel?",
      a: "We operate on a month-to-month basis. No contracts, no cancellation fees. If you decide it's not for you, simply cancel before your next billing cycle. But with a 10x ROI guarantee, we're confident you'll stay."
    },
  ]
  
  return (
    <div className="space-y-4">
      {faqs.map((faq, i) => (
        <div 
          key={i}
          className="border border-zinc-800 rounded-xl overflow-hidden hover:border-cyan-500/30 transition-colors"
        >
          <button
            onClick={() => setOpenIndex(openIndex === i ? null : i)}
            className="w-full p-6 flex items-center justify-between text-left"
          >
            <span className="font-semibold text-white pr-4">{faq.q}</span>
            <ChevronDown className={`w-5 h-5 text-cyan-400 transition-transform ${openIndex === i ? 'rotate-180' : ''}`} />
          </button>
          <div className={`overflow-hidden transition-all duration-300 ${openIndex === i ? 'max-h-48' : 'max-h-0'}`}>
            <p className="px-6 pb-6 text-zinc-400">{faq.a}</p>
          </div>
        </div>
      ))}
    </div>
  )
}

export default function AIReceptionistPage() {
  const [scrolled, setScrolled] = useState(false)
  
  useEffect(() => {
    document.title = "Adstonix | AI Receptionist"
  }, [])
  
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])
  
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white relative">
      {/* Interactive neural background */}
      <NeuralBackground />
      
      {/* Navbar */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-zinc-950/90 backdrop-blur-xl border-b border-zinc-800' : ''
      }`}>
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center">
            <Image
              src="/images/transparent-logo-1.png"
              alt="Adstonix"
              width={120}
              height={30}
              className="h-6 w-auto invert"
            />
          </Link>
          
          <div className="hidden md:flex items-center gap-8">
            <a href="#how-it-works" className="text-zinc-400 hover:text-white transition-colors text-sm">How it Works</a>
            <a href="#pricing" className="text-zinc-400 hover:text-white transition-colors text-sm">Pricing</a>
            <a href="#faq" className="text-zinc-400 hover:text-white transition-colors text-sm">FAQ</a>
          </div>
          
          <a 
            href="https://book.adstonix.com/#/4774700000000057006"
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-lg text-sm font-semibold hover:shadow-lg hover:shadow-cyan-500/25 transition-all hover:scale-105"
          >
            Book a Demo
          </a>
        </div>
      </nav>
      
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20">
        {/* Background effects */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl" />
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:64px_64px]" />
        </div>
        
        <div className="relative max-w-7xl mx-auto px-6 py-20 flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-cyan-500/10 border border-cyan-500/30 rounded-full text-cyan-400 text-sm mb-6">
              <Zap className="w-4 h-4" />
              AI-Powered Reception
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Stop Losing Revenue to{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">
                Missed Calls.
              </span>
            </h1>
            
            <p className="text-xl text-zinc-400 mb-8 max-w-xl mx-auto lg:mx-0">
              The Adstonix AI Receptionist answers every call, qualifies every lead, and books appointments 24/7—so you never miss a payday.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
              <a 
                href="https://book.adstonix.com/#/4774700000000057006"
                target="_blank"
                rel="noopener noreferrer"
                className="group px-8 py-4 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-xl font-semibold text-lg hover:shadow-xl hover:shadow-cyan-500/25 transition-all hover:scale-105"
              >
                Get My AI Receptionist
                <ArrowRight className="inline ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <p className="text-zinc-500 text-sm">Setup takes &lt; 15 mins</p>
            </div>
            
            {/* Trust badges */}
            <div className="mt-12 pt-8 border-t border-zinc-800">
              <p className="text-zinc-500 text-sm mb-4">Trusted by 500+ businesses</p>
              <div className="flex items-center gap-6 justify-center lg:justify-start">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <span className="text-zinc-400 text-sm">4.9/5 from 200+ reviews</span>
              </div>
            </div>
          </div>
          
          <div className="flex-shrink-0">
            <PhoneAnimation />
          </div>
        </div>
        
        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
          <span className="text-zinc-500 text-xs">Scroll to learn more</span>
          <ChevronDown className="w-5 h-5 text-zinc-500" />
        </div>
      </section>
      
      {/* Problem Section */}
      <section className="py-24 bg-gradient-to-b from-transparent via-red-950/10 to-transparent">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Your Voicemail is Where Leads Go to{" "}
              <span className="text-red-500">Die.</span>
            </h2>
            <p className="text-zinc-400 max-w-2xl mx-auto">
              Every missed call is money walking out the door. Here's what's really happening:
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <DollarSign className="w-8 h-8" />,
                title: "Lost Deals",
                stat: "85%",
                desc: "of callers won't leave a voicemail. They just call your competitor instead."
              },
              {
                icon: <Clock className="w-8 h-8" />,
                title: "After-Hours Revenue",
                stat: "62%",
                desc: "of calls to small businesses happen outside of 9-5. Are you answering them?"
              },
              {
                icon: <Users className="w-8 h-8" />,
                title: "Staffing Drain",
                stat: "$2,800+",
                desc: "per month for a single receptionist who can only handle one call at a time."
              }
            ].map((item, i) => (
              <div 
                key={i}
                className="relative p-8 rounded-2xl bg-gradient-to-b from-red-500/10 to-transparent border border-red-500/20 hover:border-red-500/40 transition-colors group"
              >
                <div className="w-16 h-16 rounded-xl bg-red-500/20 flex items-center justify-center text-red-400 mb-6 group-hover:scale-110 transition-transform">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                <p className="text-4xl font-bold text-red-400 mb-3">{item.stat}</p>
                <p className="text-zinc-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Solution Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Meet Your New{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">
                Employee of the Month.
              </span>
            </h2>
            <p className="text-zinc-400 max-w-2xl mx-auto">
              Every month. Guaranteed. The Adstonix AI Receptionist works 24/7, never takes breaks, and always delivers.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: <Phone className="w-6 h-6" />, title: "Answers Instantly", desc: "Zero wait time. Every call picked up on the first ring." },
              { icon: <Calendar className="w-6 h-6" />, title: "Books Appointments", desc: "Syncs directly with your calendar in real-time." },
              { icon: <MessageSquare className="w-6 h-6" />, title: "Qualifies Leads", desc: "Asks your custom questions before booking." },
              { icon: <BarChart3 className="w-6 h-6" />, title: "Reports Everything", desc: "Full transcripts and analytics in your dashboard." },
            ].map((item, i) => (
              <div 
                key={i}
                className="p-6 rounded-xl bg-zinc-900/50 border border-zinc-800 hover:border-cyan-500/30 transition-all hover:-translate-y-1 group"
              >
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-cyan-500/20 to-purple-500/20 flex items-center justify-center text-cyan-400 mb-4 group-hover:scale-110 transition-transform">
                  {item.icon}
                </div>
                <h3 className="font-bold text-white mb-2">{item.title}</h3>
                <p className="text-zinc-400 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Comparison Section */}
      <section className="py-24 bg-zinc-950/50">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Why Businesses Are{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">
                Making The Switch
              </span>
            </h2>
            <p className="text-zinc-400">See how Adstonix AI stacks up against traditional receptionists</p>
          </div>
          
          <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl overflow-hidden">
            <ComparisonTable />
          </div>
          
          <div className="mt-8 text-center">
            <p className="text-2xl font-bold text-white mb-2">
              Save <span className="text-green-400">$30,000+</span> per year
            </p>
            <p className="text-zinc-400">While getting better results, 24/7 coverage, and unlimited capacity</p>
          </div>
        </div>
      </section>
      
      {/* How it Works */}
      <section id="how-it-works" className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Go Live in{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">
                3 Simple Steps
              </span>
            </h2>
            <p className="text-zinc-400">No technical skills required. Setup takes less than 15 minutes.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { step: "01", title: "Upload Your Info", desc: "Tell us about your business, services, and FAQs. Our AI learns everything instantly." },
              { step: "02", title: "Connect Your Calendar", desc: "Link Google Calendar, Outlook, or Calendly. The AI books directly into your schedule." },
              { step: "03", title: "Forward Your Calls", desc: "Route your business line to your new AI number. Start capturing leads 24/7." },
            ].map((item, i) => (
              <div key={i} className="relative">
                {i < 2 && (
                  <div className="hidden md:block absolute top-16 left-full w-full h-0.5 bg-gradient-to-r from-cyan-500/50 to-transparent -translate-x-1/2 z-0" />
                )}
                <div className="relative z-10 text-center">
                  <div className="w-32 h-32 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-purple-500/20 border border-cyan-500/30 flex items-center justify-center">
                    <span className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">{item.title}</h3>
                  <p className="text-zinc-400">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Pricing Section */}
      <section id="pricing" className="py-24 bg-gradient-to-b from-transparent via-purple-950/10 to-transparent">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Simple,{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">
                Transparent Pricing
              </span>
            </h2>
            <p className="text-zinc-400">No hidden fees. No contracts. Cancel anytime.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 items-center">
            <PricingCard
              title="Starter"
              price="$197"
              period="month"
              features={[
                "Up to 100 calls/month",
                "Business hours coverage",
                "Basic appointment booking",
                "Email notifications",
                "Standard voice"
              ]}
              cta="Request Demo"
            />
            
            <PricingCard
              title="Professional"
              price="$297"
              period="month"
              popular={true}
              features={[
                "Unlimited calls",
                "24/7/365 coverage",
                "Advanced lead qualification",
                "CRM integration",
                "Premium natural voice",
                "Priority support"
              ]}
              cta="Get Started Now"
            />
            
            <PricingCard
              title="Annual"
              price="$247"
              period="month"
              savings="Save $600/year (billed annually)"
              features={[
                "Everything in Professional",
                "2 months FREE",
                "Dedicated account manager",
                "Custom voice training",
                "White-glove onboarding"
              ]}
              cta="Lock In Savings"
            />
          </div>
          
          <div className="mt-12 text-center">
            <div className="inline-flex items-center gap-2 px-6 py-3 bg-green-500/10 border border-green-500/30 rounded-full">
              <Shield className="w-5 h-5 text-green-400" />
              <span className="text-green-400 font-semibold">10x ROI Guarantee</span>
              <span className="text-zinc-400">— If you don't see results, we'll refund your first month.</span>
            </div>
          </div>
        </div>
      </section>
      
      {/* Social Proof */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              What Business Owners Are{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">
                Saying
              </span>
            </h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                quote: "We were missing 40% of our calls after hours. Now we capture every single lead. Our revenue is up 35% since switching.",
                name: "Dr. Sarah Chen",
                title: "Owner, Bright Smile Dental",
                avatar: "SC"
              },
              {
                quote: "The AI sounds so natural, my clients don't even realize they're not talking to a human. It's like having a $50k/year employee for $300/month.",
                name: "Marcus Johnson",
                title: "Owner, Johnson Plumbing",
                avatar: "MJ"
              },
              {
                quote: "Setup took 10 minutes. By the next day, it had already booked 3 appointments that would have gone to voicemail. Game changer.",
                name: "Lisa Park",
                title: "Founder, Park Legal Services",
                avatar: "LP"
              }
            ].map((testimonial, i) => (
              <div key={i} className="p-8 rounded-2xl bg-zinc-900/50 border border-zinc-800 hover:border-cyan-500/30 transition-colors">
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-zinc-300 mb-6 italic">"{testimonial.quote}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-cyan-500 to-purple-500 flex items-center justify-center text-white font-bold">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <p className="font-semibold text-white">{testimonial.name}</p>
                    <p className="text-zinc-400 text-sm">{testimonial.title}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* FAQ Section */}
      <section id="faq" className="py-24 bg-zinc-950/50">
        <div className="max-w-3xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Frequently Asked{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">
                Questions
              </span>
            </h2>
          </div>
          
          <FAQ />
        </div>
      </section>
      
      {/* Final CTA */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Stop Missing Calls?
          </h2>
          <p className="text-xl text-zinc-400 mb-8">
            Join 500+ businesses that have automated their front desk with Adstonix AI.
          </p>
          
          <a 
            href="https://book.adstonix.com/#/4774700000000057006"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-10 py-5 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-xl font-semibold text-xl hover:shadow-xl hover:shadow-cyan-500/25 transition-all hover:scale-105"
          >
            Get My AI Receptionist
            <ArrowRight className="w-6 h-6" />
          </a>
          
          <p className="mt-6 text-zinc-500">
            Demos available upon request • Setup in 15 minutes • Cancel anytime
          </p>
        </div>
      </section>
      
      {/* Footer */}
      <footer className="py-12 border-t border-zinc-800">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <Image
                src="/images/transparent-logo-1.png"
                alt="Adstonix"
                width={100}
                height={25}
                className="h-5 w-auto invert opacity-60"
              />
              <span className="text-zinc-500 text-sm">© 2025 Adstonix. All rights reserved.</span>
            </div>
            
            <div className="flex items-center gap-6 text-zinc-400 text-sm">
              <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
              <Link href="/contact" className="hover:text-white transition-colors">Contact</Link>
              <a href="tel:8044733300" className="hover:text-white transition-colors">(804) 473-3300</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
