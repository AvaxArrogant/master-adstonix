"use client"

import Link from "next/link"
import Image from "next/image"
import { Phone, MapPin } from "lucide-react"

export function Footer() {
  return (
    <footer className="relative bg-black border-t border-white/10">
      {/* Subtle top gradient line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <Link href="/" className="relative h-6 w-24 group">
            <Image
              src="/images/transparent-logo-1.png"
              alt="Adstonix"
              fill
              className="object-contain invert transition-all duration-300 group-hover:drop-shadow-[0_0_8px_rgba(0,255,255,0.6)]"
            />
          </Link>

          {/* Contact Info */}
          <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-8 text-white/50 font-mono text-xs">
            <a href="tel:+18044733300" className="flex items-center gap-2 hover:text-cyan-400 transition-colors">
              <Phone className="w-3 h-3" />
              <span>(804) 473-3300</span>
            </a>
            <div className="flex items-center gap-2">
              <MapPin className="w-3 h-3" />
              <span>8401 MAYLAND DR #5665, RICHMOND, VA 23294</span>
            </div>
          </div>

          {/* Links */}
          <div className="flex items-center gap-6 font-mono text-xs">
            <Link href="/about" className="text-white/50 hover:text-cyan-400 transition-colors">
              ABOUT
            </Link>
            <Link href="/contact" className="text-white/50 hover:text-cyan-400 transition-colors">
              CONTACT
            </Link>
            <Link href="/privacy" className="text-white/50 hover:text-cyan-400 transition-colors">
              PRIVACY
            </Link>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-6 pt-6 border-t border-white/5 text-center">
          <p className="font-mono text-[10px] text-white/30">
            © {new Date().getFullYear()} ADSTONIX. ALL RIGHTS RESERVED.
          </p>
        </div>
      </div>
    </footer>
  )
}
