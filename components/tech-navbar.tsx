"use client"

import { useState, useEffect, useRef } from "react"
import Link from "next/link"
import Image from "next/image"
import { Menu, X, ChevronRight } from "lucide-react"

interface NavItem {
  id: string
  label: string
  color: string
}

const navItems: NavItem[] = [
  { id: "hero", label: "HOME", color: "#ffffff" },
  { id: "services", label: "SERVICES", color: "#00ffff" },
  { id: "arsenal", label: "ARSENAL", color: "#a855f7" },
  { id: "transmissions", label: "UPLINK", color: "#22c55e" },
]

const serviceLinks = [
  { id: "ai-strategy", label: "AI STRATEGY", color: "#00ffff" },
  { id: "interface", label: "INTERFACE", color: "#a855f7" },
  { id: "development", label: "DEVELOPMENT", color: "#22c55e" },
  { id: "branding", label: "BRANDING", color: "#f97316" },
  { id: "web3-blockchain", label: "WEB3", color: "#eab308" },
  { id: "security-pentesting", label: "SECURITY", color: "#ef4444" },
  { id: "website-design", label: "WEBSITES", color: "#14b8a6" },
  { id: "business-branding", label: "BRANDING", color: "#ec4899" },
]

const pageLinks = [
  { href: "/about", label: "ABOUT" },
  { href: "/contact", label: "CONTACT" },
]

export function TechNavbar() {
  const [isVisible, setIsVisible] = useState(false)
  const [activeSection, setActiveSection] = useState("hero")
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isServicesOpen, setIsServicesOpen] = useState(false)
  const [glitchText, setGlitchText] = useState(false)
  const navRef = useRef<HTMLElement>(null)
  const timeRef = useRef(0)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const handleMainScroll = (e: Event) => {
      const customEvent = e as CustomEvent<{ scrollTop: number }>
      const scrollTop = customEvent.detail.scrollTop

      setIsVisible(scrollTop > 100)

      const mainContainer = document.getElementById("main-scroll-container")
      if (mainContainer) {
        const sections = mainContainer.querySelectorAll("[data-section]")
        sections.forEach((section) => {
          const rect = section.getBoundingClientRect()
          if (rect.top <= 150 && rect.bottom >= 150) {
            setActiveSection(section.getAttribute("data-section") || "hero")
          }
        })
      }
    }

    window.addEventListener("mainScroll", handleMainScroll)
    return () => window.removeEventListener("mainScroll", handleMainScroll)
  }, [])

  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() > 0.95) {
        setGlitchText(true)
        setTimeout(() => setGlitchText(false), 100)
      }
    }, 500)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    let animationId: number

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      timeRef.current += 0.02

      ctx.fillStyle = "rgba(0, 255, 255, 0.02)"
      for (let y = 0; y < canvas.height; y += 4) {
        if (Math.sin(y * 0.5 + timeRef.current * 2) > 0.8) {
          ctx.fillRect(0, y, canvas.width, 1)
        }
      }

      ctx.fillStyle = "rgba(0, 255, 255, 0.1)"
      for (let i = 0; i < 3; i++) {
        const x = ((timeRef.current * 50 + i * 200) % (canvas.width + 100)) - 50
        ctx.fillRect(x, 0, 30, canvas.height)
      }

      animationId = requestAnimationFrame(animate)
    }

    const resize = () => {
      canvas.width = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
    }

    resize()
    window.addEventListener("resize", resize)
    animate()

    return () => {
      window.removeEventListener("resize", resize)
      cancelAnimationFrame(animationId)
    }
  }, [])

  const scrollToSection = (sectionId: string) => {
    const mainContainer = document.getElementById("main-scroll-container")
    const section = document.querySelector(`[data-section="${sectionId}"]`)
    if (section && mainContainer) {
      section.scrollIntoView({ behavior: "smooth" })
    }
    setIsMobileMenuOpen(false)
  }

  return (
    <>
      <nav
        ref={navRef}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isVisible ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0 pointer-events-none"
        }`}
      >
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

        <div className="absolute inset-0 bg-black/80 backdrop-blur-md border-b border-cyan-500/20" />

        <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-cyan-500/50" />
        <div className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-cyan-500/50" />
        <div className="absolute bottom-0 left-0 w-16 h-8 bg-gradient-to-r from-black/80 to-transparent pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-16 h-8 bg-gradient-to-l from-black/80 to-transparent pointer-events-none" />

        <div className="relative px-4 md:px-8 h-16 flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center group"
            onClick={(e) => {
              e.preventDefault()
              scrollToSection("hero")
            }}
          >
            <div className="relative h-8 w-28 md:w-32">
              <Image
                src="/images/transparent-logo-1.png"
                alt="Adstonix"
                fill
                className="object-contain invert transition-all duration-300 group-hover:drop-shadow-[0_0_10px_rgba(0,255,255,0.8)]"
              />
            </div>
          </Link>

          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <div key={item.id} className="relative">
                {item.id === "services" ? (
                  <div
                    className="relative"
                    onMouseEnter={() => setIsServicesOpen(true)}
                    onMouseLeave={() => setIsServicesOpen(false)}
                  >
                    <button
                      onClick={() => scrollToSection(item.id)}
                      className={`px-4 py-2 font-mono text-xs tracking-wider transition-all duration-300 relative group ${
                        activeSection === item.id ? "text-cyan-400" : "text-white/60 hover:text-white"
                      }`}
                    >
                      <span className="relative z-10 flex items-center gap-1">
                        {item.label}
                        <ChevronRight
                          className={`w-3 h-3 transition-transform duration-300 ${isServicesOpen ? "rotate-90" : ""}`}
                        />
                      </span>
                      {activeSection === item.id && (
                        <div
                          className="absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 bg-cyan-400 animate-pulse"
                          style={{ width: "60%" }}
                        />
                      )}
                      <div
                        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                        style={{
                          background: `radial-gradient(circle at center, ${item.color}15 0%, transparent 70%)`,
                        }}
                      />
                    </button>

                    <div
                      className={`absolute top-full left-0 mt-2 w-56 bg-black/95 backdrop-blur-md border border-cyan-500/20 transition-all duration-300 ${
                        isServicesOpen
                          ? "opacity-100 translate-y-0 pointer-events-auto"
                          : "opacity-0 -translate-y-2 pointer-events-none"
                      }`}
                      style={{
                        clipPath: "polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 8px 100%, 0 calc(100% - 8px))",
                      }}
                    >
                      <div className="p-2">
                        {serviceLinks.map((service, idx) => (
                          <Link
                            key={service.id}
                            href={`/services/${service.id}`}
                            className="flex items-center gap-2 px-3 py-2 font-mono text-xs text-white/60 hover:text-white transition-all duration-200 hover:bg-white/5 group"
                            style={{
                              animationDelay: `${idx * 50}ms`,
                            }}
                          >
                            <span
                              className="w-1.5 h-1.5 rounded-full transition-all duration-300 group-hover:scale-150"
                              style={{
                                backgroundColor: service.color,
                                boxShadow: `0 0 8px ${service.color}`,
                              }}
                            />
                            <span className="group-hover:translate-x-1 transition-transform duration-200">
                              {service.label}
                            </span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <button
                    onClick={() => scrollToSection(item.id)}
                    className={`px-4 py-2 font-mono text-xs tracking-wider transition-all duration-300 relative group ${
                      activeSection === item.id ? "text-cyan-400" : "text-white/60 hover:text-white"
                    }`}
                  >
                    <span className="relative z-10">{item.label}</span>
                    {activeSection === item.id && (
                      <div
                        className="absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 bg-cyan-400 animate-pulse"
                        style={{ width: "60%" }}
                      />
                    )}
                    <div
                      className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      style={{
                        background: `radial-gradient(circle at center, ${item.color}15 0%, transparent 70%)`,
                      }}
                    />
                  </button>
                )}
              </div>
            ))}

            <div className="ml-2 pl-2 border-l border-white/10 flex items-center gap-1">
              {pageLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="px-3 py-2 font-mono text-xs tracking-wider text-white/60 hover:text-white transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>

            <div className="ml-4 flex items-center gap-2 px-7 py-1 border border-white/10 bg-white/5">
              <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse shadow-[0_0_8px_rgba(74,222,128,0.8)]" />
              <span className="font-mono text-[10px] text-white/40">ONLINE</span>
            </div>
          </div>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden relative w-10 h-10 flex items-center justify-center"
          >
            <div className="absolute inset-0 border border-cyan-500/30 bg-black/50" />
            {isMobileMenuOpen ? (
              <X className="w-5 h-5 text-cyan-400 relative z-10" />
            ) : (
              <Menu className="w-5 h-5 text-cyan-400 relative z-10" />
            )}
          </button>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-px overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-transparent via-cyan-500 to-transparent animate-pulse"
            style={{
              animation: "slideRight 3s linear infinite",
            }}
          />
        </div>
      </nav>

      {/* Mobile Menu - Updated with page links */}
      <div
        className={`fixed inset-0 z-40 md:hidden transition-all duration-500 ${
          isMobileMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="absolute inset-0 bg-black/95 backdrop-blur-sm" onClick={() => setIsMobileMenuOpen(false)} />
        <div
          className={`absolute top-16 left-4 right-4 bg-black border border-cyan-500/30 transition-all duration-500 ${
            isMobileMenuOpen ? "translate-y-0 opacity-100" : "-translate-y-8 opacity-0"
          }`}
          style={{
            clipPath: "polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 12px 100%, 0 calc(100% - 12px))",
          }}
        >
          <div className="p-4 space-y-2">
            {navItems.map((item, idx) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`w-full text-left px-4 py-3 font-mono text-sm tracking-wider transition-all duration-300 border border-transparent hover:border-cyan-500/30 hover:bg-cyan-500/5 ${
                  activeSection === item.id ? "text-cyan-400 bg-cyan-500/10" : "text-white/60"
                }`}
                style={{ animationDelay: `${idx * 100}ms` }}
              >
                <span className="text-cyan-500/50 mr-2">{String(idx + 1).padStart(2, "0")}.</span>
                {item.label}
              </button>
            ))}

            <div className="border-t border-white/10 pt-2 mt-2">
              <span className="block px-4 py-2 font-mono text-xs text-white/30">PAGES</span>
              <div className="space-y-1">
                {pageLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="block w-full text-left px-4 py-3 font-mono text-sm text-white/60 hover:text-white hover:bg-white/5 transition-colors"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>

            <div className="border-t border-white/10 pt-2 mt-2">
              <span className="block px-4 py-2 font-mono text-xs text-white/30">QUICK ACCESS</span>
              <div className="grid grid-cols-2 gap-2">
                {serviceLinks.slice(0, 4).map((service) => (
                  <Link
                    key={service.id}
                    href={`/services/${service.id}`}
                    className="px-3 py-2 font-mono text-xs text-white/50 hover:text-white transition-colors flex items-center gap-2"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full"
                      style={{ backgroundColor: service.color, boxShadow: `0 0 6px ${service.color}` }}
                    />
                    {service.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes slideRight {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(100%);
          }
        }
      `}</style>
    </>
  )
}
