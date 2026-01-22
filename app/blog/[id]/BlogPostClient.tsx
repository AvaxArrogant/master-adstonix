"use client"

import { useState, useEffect, useRef } from "react"
import Link from "next/link"
import { ArrowLeft, Clock, User, Shield, ChevronRight, Copy, Check } from "lucide-react"

interface BlogPost {
  id: string
  title: string
  date: string
  author: string
  readTime: string
  category: string
  categoryColor: string
  content: {
    type: "paragraph" | "heading" | "code" | "list"
    content: string
    language?: string
  }[]
  tableOfContents: { id: string; title: string; level: number }[]
}

function CodeBlock({ code, language }: { code: string; language?: string }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="relative group my-6 bg-[#0a0a0a] border border-white/10 overflow-hidden">
      {/* Header bar */}
      <div className="flex items-center justify-between px-4 py-2 bg-white/[0.03] border-b border-white/10">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500/50" />
          <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
          <div className="w-3 h-3 rounded-full bg-green-500/50" />
          <span className="ml-4 font-mono text-xs text-white/30">{language || "code"}</span>
        </div>
        <button
          onClick={handleCopy}
          className="font-mono text-xs text-white/40 hover:text-white transition-colors flex items-center gap-1"
        >
          {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
          {copied ? "COPIED" : "COPY"}
        </button>
      </div>

      {/* Code content */}
      <pre className="p-4 overflow-x-auto">
        <code className="font-mono text-sm text-green-400 leading-relaxed">{code}</code>
      </pre>

      {/* Line numbers overlay */}
      <div className="absolute top-[42px] left-0 bottom-0 w-12 bg-gradient-to-r from-[#0a0a0a] to-transparent pointer-events-none" />
    </div>
  )
}

export function BlogPostClient({ post }: { post: BlogPost }) {
  const [activeSection, setActiveSection] = useState("")
  const [accessGranted, setAccessGranted] = useState(false)
  const contentRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Simulate access grant animation
    setTimeout(() => setAccessGranted(true), 500)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        })
      },
      { rootMargin: "0px 0px -50% 0px" }, // Adjust rootMargin to trigger when section is centered
    )

    if (contentRef.current) {
      contentRef.current.querySelectorAll("h2").forEach((heading) => {
        observer.observe(heading)
      })
    }

    return () => {
      if (contentRef.current) {
        contentRef.current.querySelectorAll("h2").forEach((heading) => {
          observer.unobserve(heading)
        })
      }
    }
  }, [post.content])

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Terminal Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-black/90 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <Link
              href="/"
              className="flex items-center gap-2 text-white/60 hover:text-white transition-colors font-mono text-sm"
            >
              <ArrowLeft className="w-4 h-4" />
              EXIT
            </Link>

            <div className="flex items-center gap-4 font-mono text-xs">
              <div className="flex items-center gap-2 text-white/40">
                <User className="w-3 h-3" />
                <span>USER: ADMIN</span>
              </div>
              <div className="flex items-center gap-2 text-green-500">
                <Shield className="w-3 h-3" />
                <span>ACCESS: {accessGranted ? "GRANTED" : "VERIFYING..."}</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="flex pt-16">
        {/* Sticky Sidebar TOC */}
        <aside className="hidden lg:block w-72 shrink-0">
          <div className="fixed top-20 left-4 w-64 max-h-[calc(100vh-6rem)] overflow-y-auto">
            <div className="border border-white/10 bg-black/50 p-4">
              <h3 className="font-mono text-xs text-white/40 mb-4 flex items-center gap-2">
                <span className="w-2 h-2 bg-cyan-500 animate-pulse" />
                TABLE OF CONTENTS
              </h3>
              <nav className="space-y-2">
                {post.tableOfContents.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    className={`block font-mono text-xs transition-all duration-200 ${item.level === 2 ? "pl-4" : ""} ${
                      activeSection === item.id ? "text-cyan-400" : "text-white/40 hover:text-white"
                    }`}
                  >
                    <ChevronRight
                      className={`inline w-3 h-3 mr-1 transition-transform ${
                        activeSection === item.id ? "rotate-90" : ""
                      }`}
                    />
                    {item.title}
                  </a>
                ))}
              </nav>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main ref={contentRef} className="flex-1 max-w-4xl mx-auto px-4 py-8">
          {/* Post header */}
          <div className="mb-12">
            <div
              className="inline-block px-3 py-1 font-mono text-xs mb-4 border"
              style={{
                color: post.categoryColor,
                borderColor: post.categoryColor,
                backgroundColor: `${post.categoryColor}15`,
              }}
            >
              {post.category}
            </div>

            <h1 className="text-3xl md:text-4xl font-mono font-bold mb-6 leading-tight">{post.title}</h1>

            <div className="flex items-center gap-6 font-mono text-xs text-white/40">
              <span>[{post.date}]</span>
              <span className="flex items-center gap-1">
                <Clock className="w-3 h-3" />
                {post.readTime} read
              </span>
              <span className="flex items-center gap-1">
                <User className="w-3 h-3" />
                {post.author}
              </span>
            </div>
          </div>

          {/* Content */}
          <article className="prose prose-invert max-w-none">
            {post.content.map((block, index) => {
              if (block.type === "paragraph") {
                return (
                  <p key={index} className="font-sans text-base text-white/70 leading-relaxed mb-6">
                    {block.content}
                  </p>
                )
              }
              if (block.type === "heading") {
                return (
                  <h2
                    key={index}
                    id={block.content.toLowerCase().replace(/\s+/g, "-")}
                    className="font-mono text-xl font-bold mt-12 mb-4 text-white flex items-center gap-2"
                  >
                    <span className="text-cyan-500">#</span>
                    {block.content}
                  </h2>
                )
              }
              if (block.type === "code") {
                return <CodeBlock key={index} code={block.content} language={block.language} />
              }
              if (block.type === "list") {
                return (
                  <div
                    key={index}
                    className="font-mono text-sm text-white/60 space-y-2 my-6 pl-4 border-l-2 border-white/10"
                  >
                    {block.content.split("\n").map((item, i) => (
                      <p key={i}>{item}</p>
                    ))}
                  </div>
                )
              }
              return null
            })}
          </article>
        </main>
      </div>
    </div>
  )
}
