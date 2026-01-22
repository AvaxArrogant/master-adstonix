"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { ChevronDown } from "lucide-react"

type InteractionMode = "repel" | "attract" | "vortex" | "explode" | "gravity"

interface ParticleSettings {
  particleSize: number
  particleGap: number
  mouseRadius: number
  mouseForce: number
  returnSpeed: number
  particleColor: string
  friction: number
  interactionMode: InteractionMode
  chromaEnabled: boolean
  chromaSpeed: number
  breathingAmount: number
  noiseSpeed: number
}

interface Particle {
  originX: number
  originY: number
  x: number
  y: number
  vx: number
  vy: number
  noiseOffsetX: number
  noiseOffsetY: number
}

interface AdstonixParticleHeaderProps {
  className?: string
  imageSrc?: string
  showScrollIndicator?: boolean
}

const generateRandomSettings = (isMobileDevice = false): ParticleSettings => {
  const modes: InteractionMode[] = ["repel", "attract", "vortex", "explode", "gravity"]
  const randomMode = modes[Math.floor(Math.random() * modes.length)]
  const chromaEnabled = Math.random() > 0.5

  // Random color palette options
  const colors = ["#ffffff", "#00ffff", "#ff00ff", "#ffff00", "#ff6600", "#00ff66", "#6600ff"]
  const randomColor = colors[Math.floor(Math.random() * colors.length)]

  const breathingRange = isMobileDevice
    ? { min: 0.1, max: 0.6 } // Much tighter on mobile
    : { min: 0.3, max: 2.3 }

  const particleSizeRange = isMobileDevice
    ? { min: 1, max: 2 } // Smaller on mobile
    : { min: 1, max: 4 }

  return {
    particleSize:
      Math.floor(Math.random() * (particleSizeRange.max - particleSizeRange.min + 1)) + particleSizeRange.min,
    particleGap: Math.floor(Math.random() * 3) + 2, // 2-4
    mouseRadius: Math.floor(Math.random() * 120) + 80, // 80-200
    mouseForce: Math.floor(Math.random() * 25) + 10, // 10-35
    returnSpeed: Math.random() * 0.08 + 0.03, // 0.03-0.11
    particleColor: chromaEnabled ? "#ffffff" : randomColor,
    friction: Math.random() * 0.15 + 0.8, // 0.8-0.95
    interactionMode: randomMode,
    chromaEnabled,
    chromaSpeed: Math.random() * 2 + 0.5, // 0.5-2.5
    breathingAmount: Math.random() * (breathingRange.max - breathingRange.min) + breathingRange.min,
    noiseSpeed: Math.random() * 0.8 + 0.2, // 0.2-1.0
  }
}

export function AdstonixParticleHeader({
  className = "",
  imageSrc = "/images/transparent-logo-1.png",
  showScrollIndicator = true,
}: AdstonixParticleHeaderProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const particlesRef = useRef<Particle[]>([])
  const mouseRef = useRef({ x: -9999, y: -9999, isDown: false })
  const animationRef = useRef<number>()
  const dimensionsRef = useRef({ width: 0, height: 0 })
  const timeRef = useRef(0)
  const lastTapRef = useRef(0)

  const [showControls, setShowControls] = useState(false)
  const [isMobile, setIsMobile] = useState(false)
  const [isLoaded, setIsLoaded] = useState(false)

  const [settings, setSettings] = useState<ParticleSettings | null>(null)

  const settingsRef = useRef<ParticleSettings>(generateRandomSettings(false))

  useEffect(() => {
    const checkMobile = window.matchMedia("(max-width: 768px)").matches || "ontouchstart" in window
    const initialSettings = generateRandomSettings(checkMobile)
    setSettings(initialSettings)
    settingsRef.current = initialSettings
  }, [])

  useEffect(() => {
    if (settings) {
      settingsRef.current = settings
    }
  }, [settings])

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.matchMedia("(max-width: 768px)").matches || "ontouchstart" in window)
    }
    checkMobile()
    window.addEventListener("resize", checkMobile)

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Shift") {
        setShowControls((prev) => !prev)
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => {
      window.removeEventListener("resize", checkMobile)
      window.removeEventListener("keydown", handleKeyDown)
    }
  }, [])

  const handleTap = useCallback(() => {
    if (isMobile) {
      const now = Date.now()
      const timeSinceLastTap = now - lastTapRef.current

      // If tapped within 300ms, it's a double tap
      if (timeSinceLastTap < 300 && timeSinceLastTap > 0) {
        setShowControls((prev) => !prev)
        lastTapRef.current = 0 // Reset to prevent triple-tap triggering
      } else {
        lastTapRef.current = now
      }
    }
  }, [isMobile])

  const initParticles = useCallback(() => {
    const canvas = canvasRef.current
    const container = containerRef.current
    if (!canvas || !container) return

    const ctx = canvas.getContext("2d", { willReadFrequently: true })
    if (!ctx) return

    const rect = container.getBoundingClientRect()
    const width = rect.width || window.innerWidth
    const height = rect.height || window.innerHeight
    dimensionsRef.current = { width, height }

    canvas.width = width
    canvas.height = height
    canvas.style.width = `${width}px`
    canvas.style.height = `${height}px`

    const img = new Image()
    img.crossOrigin = "anonymous"

    img.onload = () => {
      const maxWidth = width * 0.7
      const maxHeight = height * 0.4
      const scale = Math.min(maxWidth / img.width, maxHeight / img.height)
      const imgWidth = Math.floor(img.width * scale)
      const imgHeight = Math.floor(img.height * scale)
      const offsetX = (width - imgWidth) / 2
      const offsetY = (height - imgHeight) / 2

      const offscreen = document.createElement("canvas")
      offscreen.width = imgWidth
      offscreen.height = imgHeight
      const offCtx = offscreen.getContext("2d", { willReadFrequently: true })
      if (!offCtx) return

      offCtx.drawImage(img, 0, 0, imgWidth, imgHeight)
      const imageData = offCtx.getImageData(0, 0, imgWidth, imgHeight)
      const pixels = imageData.data

      const particles: Particle[] = []
      const gap = settingsRef.current.particleGap

      for (let y = 0; y < imgHeight; y += gap) {
        for (let x = 0; x < imgWidth; x += gap) {
          const i = (Math.floor(y) * imgWidth + Math.floor(x)) * 4
          const r = pixels[i]
          const g = pixels[i + 1]
          const b = pixels[i + 2]
          const alpha = pixels[i + 3]

          const isBlackPixel = alpha > 50 && r < 100 && g < 100 && b < 100

          if (isBlackPixel) {
            particles.push({
              originX: offsetX + x,
              originY: offsetY + y,
              x: Math.random() * width,
              y: Math.random() * height,
              vx: 0,
              vy: 0,
              noiseOffsetX: Math.random() * 1000,
              noiseOffsetY: Math.random() * 1000,
            })
          }
        }
      }

      particlesRef.current = particles
      setIsLoaded(true)
    }

    img.onerror = () => {
      ctx.fillStyle = "#000000"
      ctx.fillRect(0, 0, width, height)
      ctx.fillStyle = "#ffffff"
      ctx.font = `bold ${Math.min(width / 8, 100)}px Arial`
      ctx.textAlign = "center"
      ctx.textBaseline = "middle"
      ctx.fillText("ADSTONIX", width / 2, height / 2)

      const imageData = ctx.getImageData(0, 0, width, height)
      const pixels = imageData.data

      const particles: Particle[] = []
      const gap = settingsRef.current.particleGap

      for (let y = 0; y < height; y += gap) {
        for (let x = 0; x < width; x += gap) {
          const i = (y * width + x) * 4
          const r = pixels[i]

          if (r > 128) {
            particles.push({
              originX: x,
              originY: y,
              x: Math.random() * width,
              y: Math.random() * height,
              vx: 0,
              vy: 0,
              noiseOffsetX: Math.random() * 1000,
              noiseOffsetY: Math.random() * 1000,
            })
          }
        }
      }

      particlesRef.current = particles
      ctx.clearRect(0, 0, width, height)
      setIsLoaded(true)
    }

    img.src = imageSrc
  }, [imageSrc])

  const noise = (x: number, y: number, t: number) => {
    return Math.sin(x * 0.01 + t) * Math.cos(y * 0.01 + t) * 2
  }

  const hslToRgb = (h: number, s: number, l: number) => {
    const c = (1 - Math.abs(2 * l - 1)) * s
    const x = c * (1 - Math.abs(((h / 60) % 2) - 1))
    const m = l - c / 2
    let r = 0,
      g = 0,
      b = 0

    if (h < 60) {
      r = c
      g = x
      b = 0
    } else if (h < 120) {
      r = x
      g = c
      b = 0
    } else if (h < 180) {
      r = 0
      g = c
      b = x
    } else if (h < 240) {
      r = 0
      g = x
      b = c
    } else if (h < 300) {
      r = x
      g = 0
      b = c
    } else {
      r = c
      g = 0
      b = x
    }

    return `rgb(${Math.round((r + m) * 255)}, ${Math.round((g + m) * 255)}, ${Math.round((b + m) * 255)})`
  }

  const animate = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const { width, height } = dimensionsRef.current
    ctx.fillStyle = "#000000"
    ctx.fillRect(0, 0, width, height)

    const {
      mouseRadius,
      mouseForce,
      returnSpeed,
      particleSize,
      particleColor,
      friction,
      interactionMode,
      chromaEnabled,
      chromaSpeed,
      breathingAmount,
      noiseSpeed,
    } = settingsRef.current
    const mouse = mouseRef.current

    timeRef.current += 0.016

    particlesRef.current.forEach((particle, index) => {
      const dx = mouse.x - particle.x
      const dy = mouse.y - particle.y
      const dist = Math.sqrt(dx * dx + dy * dy)

      if (dist < mouseRadius && (mouse.isDown || dist < mouseRadius * 0.5)) {
        const force = ((mouseRadius - dist) / mouseRadius) * (mouse.isDown ? mouseForce : mouseForce * 0.3)
        const angle = Math.atan2(dy, dx)

        switch (interactionMode) {
          case "repel":
            particle.vx -= Math.cos(angle) * force
            particle.vy -= Math.sin(angle) * force
            break
          case "attract":
            particle.vx += Math.cos(angle) * force * 0.5
            particle.vy += Math.sin(angle) * force * 0.5
            break
          case "vortex":
            const perpAngle = angle + Math.PI / 2
            particle.vx += Math.cos(perpAngle) * force * 0.8
            particle.vy += Math.sin(perpAngle) * force * 0.8
            particle.vx -= Math.cos(angle) * force * 0.2
            particle.vy -= Math.sin(angle) * force * 0.2
            break
          case "explode":
            const explosionForce = force * 2
            particle.vx -= Math.cos(angle) * explosionForce
            particle.vy -= Math.sin(angle) * explosionForce
            break
          case "gravity":
            const gravityForce = force * 0.3
            particle.vy += gravityForce
            particle.vx += (Math.random() - 0.5) * gravityForce
            break
        }
      }

      const breatheX = noise(particle.noiseOffsetX, timeRef.current * noiseSpeed, timeRef.current) * breathingAmount
      const breatheY =
        noise(particle.noiseOffsetY, timeRef.current * noiseSpeed + 100, timeRef.current) * breathingAmount

      particle.vx *= friction
      particle.vy *= friction

      particle.vx += (particle.originX - particle.x + breatheX) * returnSpeed
      particle.vy += (particle.originY - particle.y + breatheY) * returnSpeed

      particle.x += particle.vx
      particle.y += particle.vy

      let color = particleColor
      if (chromaEnabled) {
        const hue = (timeRef.current * chromaSpeed * 50 + index * 0.5 + particle.x * 0.1) % 360
        color = hslToRgb(hue, 0.8, 0.6)
      }

      ctx.fillStyle = color
      ctx.fillRect(particle.x - particleSize / 2, particle.y - particleSize / 2, particleSize, particleSize)
    })

    animationRef.current = requestAnimationFrame(animate)
  }, [])

  const handleMouseMove = useCallback((e: MouseEvent | TouchEvent) => {
    const container = containerRef.current
    if (!container) return

    const rect = container.getBoundingClientRect()
    let clientX: number, clientY: number

    if ("touches" in e && e.touches.length > 0) {
      clientX = e.touches[0].clientX
      clientY = e.touches[0].clientY
    } else if ("clientX" in e) {
      clientX = e.clientX
      clientY = e.clientY
    } else {
      return
    }

    mouseRef.current.x = clientX - rect.left
    mouseRef.current.y = clientY - rect.top
  }, [])

  const handleMouseDown = useCallback(
    (e: MouseEvent | TouchEvent) => {
      mouseRef.current.isDown = true
      handleMouseMove(e)
    },
    [handleMouseMove],
  )

  const handleMouseUp = useCallback(() => {
    mouseRef.current.isDown = false
  }, [])

  const handleMouseLeave = useCallback(() => {
    mouseRef.current.x = -9999
    mouseRef.current.y = -9999
    mouseRef.current.isDown = false
  }, [])

  const regenerateParticles = useCallback(() => {
    const newSettings = generateRandomSettings(isMobile)
    setSettings(newSettings)
    settingsRef.current = newSettings

    // Reset all particles to their origin positions with some initial scatter
    particlesRef.current.forEach((particle) => {
      // Scatter particles then let them reform
      particle.x = particle.originX + (Math.random() - 0.5) * 200
      particle.y = particle.originY + (Math.random() - 0.5) * 200
      particle.vx = 0
      particle.vy = 0
    })
  }, [isMobile])

  const scrollToNextSection = useCallback(() => {
    const servicesSection = document.querySelector('[data-section="services"]')
    if (servicesSection) {
      servicesSection.scrollIntoView({ behavior: "smooth" })
    }
  }, [])

  useEffect(() => {
    if (settings) {
      initParticles()
    }

    const container = containerRef.current
    if (!container) return

    container.addEventListener("mousemove", handleMouseMove)
    container.addEventListener("mousedown", handleMouseDown)
    container.addEventListener("mouseup", handleMouseUp)
    container.addEventListener("mouseleave", handleMouseLeave)
    container.addEventListener("touchmove", handleMouseMove, { passive: true })
    container.addEventListener("touchstart", handleMouseDown, { passive: true })
    container.addEventListener("touchend", handleMouseUp)

    window.addEventListener("resize", () => {
      if (settings) {
        initParticles()
      }
    })

    animationRef.current = requestAnimationFrame(animate)

    return () => {
      container.removeEventListener("mousemove", handleMouseMove)
      container.removeEventListener("mousedown", handleMouseDown)
      container.removeEventListener("mouseup", handleMouseUp)
      container.removeEventListener("mouseleave", handleMouseLeave)
      container.removeEventListener("touchmove", handleMouseMove)
      container.removeEventListener("touchstart", handleMouseDown)
      container.removeEventListener("touchend", handleMouseUp)
      window.removeEventListener("resize", () => {
        if (settings) {
          initParticles()
        }
      })
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [settings, initParticles, animate, handleMouseMove, handleMouseDown, handleMouseUp, handleMouseLeave])

  const interactionModes: { value: InteractionMode; label: string }[] = [
    { value: "repel", label: "Repel" },
    { value: "attract", label: "Attract" },
    { value: "vortex", label: "Vortex" },
    { value: "explode", label: "Explode" },
    { value: "gravity", label: "Gravity" },
  ]

  if (!settings) {
    return (
      <section className={`relative min-h-screen bg-black flex flex-col justify-center overflow-hidden ${className}`}>
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
      </section>
    )
  }

  return (
    <section
      ref={containerRef}
      className={`relative min-h-screen bg-black flex flex-col justify-center overflow-hidden ${className}`}
      onClick={handleTap}
    >
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full cursor-crosshair" />

      {showScrollIndicator && (
        <button
          onClick={(e) => {
            e.stopPropagation()
            scrollToNextSection()
          }}
          className="absolute bottom-20 md:bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center z-10 cursor-pointer group"
          aria-label="Scroll to services"
        >
          <ChevronDown
            className="w-8 h-8 text-white/30 group-hover:text-white/60 transition-colors duration-300 group-hover:translate-y-1"
            strokeWidth={1}
          />
          <ChevronDown
            className="w-6 h-6 text-white/20 -mt-4 group-hover:text-white/40 transition-colors duration-300 group-hover:translate-y-1"
            strokeWidth={1}
          />
        </button>
      )}

      {/* Control hint text */}
      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 text-white/30 text-xs font-mono z-10 pointer-events-none tracking-wide">
        {isMobile ? "double tap for controls" : "press shift for ctrls"}
      </div>

      {/* Controls panel */}
      <div
        className={`absolute z-20 bg-white/5 backdrop-blur-md border border-white/10 rounded-lg p-3 font-mono text-[10px] text-white/80 select-none transition-all duration-300 overflow-y-auto
          md:top-1/2 md:-translate-y-1/2 md:right-4 md:max-w-[200px] md:max-h-[80vh] md:translate-x-0
          max-md:bottom-12 max-md:left-4 max-md:right-4 max-md:max-h-[40vh]
          ${
            showControls
              ? "opacity-100 md:translate-x-0 max-md:translate-y-0"
              : "opacity-0 md:translate-x-8 max-md:translate-y-full pointer-events-none"
          }`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="text-[11px] font-bold mb-3 uppercase tracking-wider text-white/60">Controls</div>

        <div className="space-y-2 md:space-y-2 max-md:grid max-md:grid-cols-2 max-md:gap-3 max-md:space-y-0">
          {/* Interaction Mode */}
          <div className="max-md:col-span-2">
            <label className="block mb-1 text-white/50">Mode</label>
            <div className="flex flex-wrap gap-1">
              {interactionModes.map((mode) => (
                <button
                  key={mode.value}
                  onClick={(e) => {
                    e.stopPropagation()
                    setSettings((s) => ({ ...s, interactionMode: mode.value }))
                  }}
                  className={`px-1.5 py-0.5 text-[9px] border rounded transition-colors ${
                    settings.interactionMode === mode.value
                      ? "bg-white/20 text-white border-white/30"
                      : "bg-transparent text-white/50 border-white/10 hover:border-white/30"
                  }`}
                >
                  {mode.label}
                </button>
              ))}
            </div>
          </div>

          {/* Chroma Toggle */}
          <div className="flex items-center justify-between">
            <label className="text-white/50">Chroma</label>
            <button
              onClick={(e) => {
                e.stopPropagation()
                setSettings((s) => ({ ...s, chromaEnabled: !s.chromaEnabled }))
              }}
              className={`px-2 py-0.5 text-[9px] border rounded transition-colors ${
                settings.chromaEnabled
                  ? "bg-white/20 text-white border-white/30"
                  : "bg-transparent text-white/50 border-white/10 hover:border-white/30"
              }`}
            >
              {settings.chromaEnabled ? "ON" : "OFF"}
            </button>
          </div>

          {settings.chromaEnabled && (
            <div>
              <label className="flex justify-between mb-0.5 text-white/50">
                <span>Speed</span>
                <span className="text-white/70">{settings.chromaSpeed.toFixed(1)}</span>
              </label>
              <input
                type="range"
                min="0.1"
                max="5"
                step="0.1"
                value={settings.chromaSpeed}
                onClick={(e) => e.stopPropagation()}
                onChange={(e) => setSettings((s) => ({ ...s, chromaSpeed: Number(e.target.value) }))}
                className="w-full accent-white/50 h-1"
              />
            </div>
          )}

          <div>
            <label className="flex justify-between mb-0.5 text-white/50">
              <span>Breathing</span>
              <span className="text-white/70">{settings.breathingAmount.toFixed(1)}</span>
            </label>
            <input
              type="range"
              min="0"
              max="5"
              step="0.1"
              value={settings.breathingAmount}
              onClick={(e) => e.stopPropagation()}
              onChange={(e) => setSettings((s) => ({ ...s, breathingAmount: Number(e.target.value) }))}
              className="w-full accent-white/50 h-1"
            />
          </div>

          <div>
            <label className="flex justify-between mb-0.5 text-white/50">
              <span>Size</span>
              <span className="text-white/70">{settings.particleSize}px</span>
            </label>
            <input
              type="range"
              min="1"
              max="8"
              value={settings.particleSize}
              onClick={(e) => e.stopPropagation()}
              onChange={(e) => setSettings((s) => ({ ...s, particleSize: Number(e.target.value) }))}
              className="w-full accent-white/50 h-1"
            />
          </div>

          <div>
            <label className="flex justify-between mb-0.5 text-white/50">
              <span>Gap</span>
              <span className="text-white/70">{settings.particleGap}px</span>
            </label>
            <input
              type="range"
              min="2"
              max="10"
              value={settings.particleGap}
              onClick={(e) => e.stopPropagation()}
              onChange={(e) => {
                setSettings((s) => ({ ...s, particleGap: Number(e.target.value) }))
                setTimeout(() => initParticles(), 100)
              }}
              className="w-full accent-white/50 h-1"
            />
          </div>

          <div>
            <label className="flex justify-between mb-0.5 text-white/50">
              <span>Mouse Radius</span>
              <span className="text-white/70">{settings.mouseRadius}</span>
            </label>
            <input
              type="range"
              min="50"
              max="300"
              value={settings.mouseRadius}
              onClick={(e) => e.stopPropagation()}
              onChange={(e) => setSettings((s) => ({ ...s, mouseRadius: Number(e.target.value) }))}
              className="w-full accent-white/50 h-1"
            />
          </div>

          <div>
            <label className="flex justify-between mb-0.5 text-white/50">
              <span>Force</span>
              <span className="text-white/70">{settings.mouseForce}</span>
            </label>
            <input
              type="range"
              min="5"
              max="50"
              value={settings.mouseForce}
              onClick={(e) => e.stopPropagation()}
              onChange={(e) => setSettings((s) => ({ ...s, mouseForce: Number(e.target.value) }))}
              className="w-full accent-white/50 h-1"
            />
          </div>

          <div>
            <label className="flex justify-between mb-0.5 text-white/50">
              <span>Return</span>
              <span className="text-white/70">{settings.returnSpeed.toFixed(2)}</span>
            </label>
            <input
              type="range"
              min="0.01"
              max="0.2"
              step="0.01"
              value={settings.returnSpeed}
              onClick={(e) => e.stopPropagation()}
              onChange={(e) => setSettings((s) => ({ ...s, returnSpeed: Number(e.target.value) }))}
              className="w-full accent-white/50 h-1"
            />
          </div>

          <div>
            <label className="flex justify-between mb-0.5 text-white/50">
              <span>Friction</span>
              <span className="text-white/70">{settings.friction.toFixed(2)}</span>
            </label>
            <input
              type="range"
              min="0.7"
              max="0.99"
              step="0.01"
              value={settings.friction}
              onClick={(e) => e.stopPropagation()}
              onChange={(e) => setSettings((s) => ({ ...s, friction: Number(e.target.value) }))}
              className="w-full accent-white/50 h-1"
            />
          </div>

          {!settings.chromaEnabled && (
            <div>
              <label className="block mb-1 text-white/50">Color</label>
              <input
                type="color"
                value={settings.particleColor}
                onClick={(e) => e.stopPropagation()}
                onChange={(e) => setSettings((s) => ({ ...s, particleColor: e.target.value }))}
                className="w-full h-6 bg-transparent border border-white/10 rounded cursor-pointer"
              />
            </div>
          )}

          <div className="max-md:col-span-2 pt-2 border-t border-white/10">
            <button
              onClick={(e) => {
                e.stopPropagation()
                regenerateParticles()
              }}
              className="w-full py-1.5 text-[10px] uppercase tracking-wider bg-white/10 hover:bg-white/20 border border-white/20 rounded transition-colors"
            >
              Regenerate
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
