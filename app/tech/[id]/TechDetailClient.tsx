"use client"

import { useState, useEffect, useRef } from "react"
import Link from "next/link"
import { ArrowLeft, Zap, TrendingUp, Shield, Code, ExternalLink } from "lucide-react"

interface TechDetail {
  id: string
  name: string
  category: string
  brandColor: string
  icon: string
  tagline: string
  description: string
  website: string
  whyWeUse: string[]
  useCases: string[]
  metrics: {
    label: string
    value: string
    trend: "up" | "down" | "neutral"
  }[]
}

function MetricCard({ metric, color, delay }: { metric: TechDetail["metrics"][0]; color: string; delay: number }) {
  const [animatedValue, setAnimatedValue] = useState("0")
  const cardRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const timeout = setTimeout(() => {
      setAnimatedValue(metric.value)
    }, delay)
    return () => clearTimeout(timeout)
  }, [metric.value, delay])

  return (
    <div
      ref={cardRef}
      className="relative border border-white/10 bg-white/[0.02] p-6 group hover:border-opacity-50 transition-all duration-300"
      style={{
        ["--metric-color" as string]: color,
      }}
    >
      <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-white/20 group-hover:border-white/40 transition-colors" />
      <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-white/20 group-hover:border-white/40 transition-colors" />
      <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-white/20 group-hover:border-white/40 transition-colors" />
      <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-white/20 group-hover:border-white/40 transition-colors" />

      <div className="flex items-start justify-between mb-4">
        <span className="font-mono text-xs text-white/40">{metric.label}</span>
        <TrendingUp
          className={`w-4 h-4 ${
            metric.trend === "up"
              ? "text-green-500"
              : metric.trend === "down"
                ? "text-red-500 rotate-180"
                : "text-yellow-500"
          }`}
        />
      </div>

      <div className="text-4xl font-mono font-bold transition-all duration-1000" style={{ color }}>
        {animatedValue}
      </div>

      <div className="mt-4 h-1 bg-white/10 overflow-hidden">
        <div
          className="h-full transition-all duration-1000 ease-out"
          style={{
            width: animatedValue === "0" ? "0%" : "100%",
            backgroundColor: color,
            boxShadow: `0 0 10px ${color}`,
          }}
        />
      </div>
    </div>
  )
}

export default function TechDetailClient({ tech }: { tech: TechDetail | undefined }) {
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    setTimeout(() => setLoaded(true), 100)
  }, [])

  if (!tech) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-mono text-red-500 mb-4">TECH NOT FOUND</h1>
          <p className="text-white/50 font-mono">This technology is not in our arsenal</p>
          <Link href="/" className="mt-4 inline-block text-cyan-500 font-mono text-sm hover:underline">
            ← Return to base
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-black/90 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <Link
              href="/#tech-stack"
              className="flex items-center gap-2 text-white/60 hover:text-white transition-colors font-mono text-sm"
            >
              <ArrowLeft className="w-4 h-4" />
              ARSENAL
            </Link>

            <div className="flex items-center gap-4">
              <div
                className="px-3 py-1 font-mono text-xs border"
                style={{
                  color: tech.brandColor,
                  borderColor: `${tech.brandColor}50`,
                }}
              >
                {tech.category.toUpperCase()}
              </div>

              <a
                href={tech.website}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-3 py-1 font-mono text-xs border border-white/20 text-white/60 hover:text-white hover:border-white/40 transition-colors"
              >
                <ExternalLink className="w-3 h-3" />
                DOCS
              </a>
            </div>
          </div>
        </div>
      </header>

      <main className="pt-24 pb-16 px-4">
        <div className="max-w-5xl mx-auto">
          {/* Hero */}
          <div
            className={`text-center mb-16 transition-all duration-1000 ${
              loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <div
              className="inline-flex items-center justify-center w-24 h-24 mb-6 text-5xl font-mono font-bold border-2 transition-all duration-500"
              style={{
                color: tech.brandColor,
                borderColor: tech.brandColor,
                boxShadow: `0 0 40px ${tech.brandColor}40`,
              }}
            >
              {tech.icon}
            </div>

            <h1 className="text-4xl md:text-5xl font-mono font-bold mb-4">{tech.name}</h1>
            <p className="font-mono text-lg text-white/60 mb-6">{tech.tagline}</p>

            <a
              href={tech.website}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-2 font-mono text-sm border transition-all hover:scale-105"
              style={{
                color: tech.brandColor,
                borderColor: tech.brandColor,
                boxShadow: `0 0 20px ${tech.brandColor}30`,
              }}
            >
              <ExternalLink className="w-4 h-4" />
              Visit {tech.name} Official Site
            </a>
          </div>

          {/* Description */}
          <div
            className={`mb-16 transition-all duration-1000 delay-200 ${
              loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <p className="text-lg text-white/70 leading-relaxed max-w-3xl mx-auto text-center">{tech.description}</p>
          </div>

          {/* Metrics */}
          <div
            className={`mb-16 transition-all duration-1000 delay-300 ${
              loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <h2 className="font-mono text-xs text-white/40 mb-6 flex items-center gap-2">
              <Zap className="w-4 h-4" style={{ color: tech.brandColor }} />
              PERFORMANCE METRICS
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {tech.metrics.map((metric, index) => (
                <MetricCard key={metric.label} metric={metric} color={tech.brandColor} delay={500 + index * 200} />
              ))}
            </div>
          </div>

          {/* Why We Use */}
          <div
            className={`mb-16 transition-all duration-1000 delay-400 ${
              loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <h2 className="font-mono text-xs text-white/40 mb-6 flex items-center gap-2">
              <Shield className="w-4 h-4" style={{ color: tech.brandColor }} />
              WHY WE USE {tech.name.toUpperCase()}
            </h2>
            <div className="space-y-3">
              {tech.whyWeUse.map((reason, index) => (
                <div
                  key={index}
                  className="flex items-start gap-4 p-4 border border-white/10 bg-white/[0.02] hover:bg-white/[0.04] transition-colors"
                >
                  <span className="font-mono text-xs mt-1" style={{ color: tech.brandColor }}>
                    [{String(index + 1).padStart(2, "0")}]
                  </span>
                  <p className="text-white/70">{reason}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Use Cases */}
          <div
            className={`transition-all duration-1000 delay-500 ${
              loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <h2 className="font-mono text-xs text-white/40 mb-6 flex items-center gap-2">
              <Code className="w-4 h-4" style={{ color: tech.brandColor }} />
              USE CASES
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {tech.useCases.map((useCase, index) => (
                <div
                  key={index}
                  className="p-4 border border-white/10 text-center font-mono text-sm text-white/60 hover:text-white hover:border-white/30 transition-all"
                >
                  {useCase}
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
