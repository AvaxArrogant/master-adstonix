"use client"

import { useEffect } from "react"
import Link from "next/link"
import { ArrowLeft, Zap, Shield } from "lucide-react"
import { Footer } from "@/components/footer"

const sections = [
  {
    title: "1. INFORMATION COLLECTION",
    content: `We collect information you provide directly, including name, email address, phone number, and project details when you contact us or use our services. We also automatically collect certain technical information such as IP address, browser type, and device information when you visit our website.`,
  },
  {
    title: "2. USE OF INFORMATION",
    content: `We use collected information to provide and improve our services, communicate with you about projects and inquiries, send relevant updates and marketing communications (with your consent), analyze website usage to enhance user experience, and comply with legal obligations.`,
  },
  {
    title: "3. DATA SHARING",
    content: `We do not sell your personal information. We may share data with trusted service providers who assist in our operations, when required by law or legal process, and to protect our rights, privacy, safety, or property.`,
  },
  {
    title: "4. DATA SECURITY",
    content: `We implement industry-standard security measures to protect your information, including encryption, secure servers, and access controls. However, no method of transmission over the Internet is 100% secure.`,
  },
  {
    title: "5. COOKIES & TRACKING",
    content: `Our website uses cookies and similar technologies to enhance functionality, analyze traffic, and personalize content. You can control cookie preferences through your browser settings.`,
  },
  {
    title: "6. YOUR RIGHTS",
    content: `You have the right to access, correct, or delete your personal information. You may opt out of marketing communications at any time. To exercise these rights, contact us at privacy@adstonix.com.`,
  },
  {
    title: "7. DATA RETENTION",
    content: `We retain personal information for as long as necessary to fulfill the purposes outlined in this policy, unless a longer retention period is required by law.`,
  },
  {
    title: "8. THIRD-PARTY LINKS",
    content: `Our website may contain links to third-party sites. We are not responsible for the privacy practices of these external sites and encourage you to review their policies.`,
  },
  {
    title: "9. CHILDREN'S PRIVACY",
    content: `Our services are not directed to individuals under 18. We do not knowingly collect personal information from children.`,
  },
  {
    title: "10. POLICY UPDATES",
    content: `We may update this policy periodically. Changes will be posted on this page with an updated effective date. Continued use of our services constitutes acceptance of any changes.`,
  },
]

export default function PrivacyPage() {
  useEffect(() => {
    document.title = "Adstonix | Privacy Policy"
  }, [])
  
  return (
    <div className="min-h-screen bg-black text-white">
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
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 border border-cyan-500/30 bg-cyan-500/5 mb-8">
              <Shield className="w-4 h-4 text-cyan-400" />
              <span className="font-mono text-xs text-cyan-400">DATA.PROTECTION</span>
            </div>

            <h1 className="text-5xl md:text-6xl font-bold mb-6 tracking-tight">
              <span className="text-white">PRIVACY</span> <span className="text-cyan-400">POLICY</span>
            </h1>

            <p className="text-white/40 font-mono text-sm">
              Last updated: {new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
            </p>
          </div>

          {/* Introduction */}
          <div className="mb-12 p-6 border border-white/10 bg-white/[0.02]">
            <p className="text-white/70 font-mono text-sm leading-relaxed">
              At Adstonix, we are committed to protecting your privacy and ensuring the security of your personal
              information. This Privacy Policy explains how we collect, use, disclose, and safeguard your information
              when you visit our website or use our services.
            </p>
          </div>

          {/* Sections */}
          <div className="space-y-8">
            {sections.map((section, idx) => (
              <div key={idx} className="group">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-8 h-8 border border-cyan-500/30 bg-cyan-500/5 flex items-center justify-center font-mono text-xs text-cyan-400">
                    {String(idx + 1).padStart(2, "0")}
                  </div>
                  <div className="flex-1">
                    <h2 className="font-mono font-bold text-lg mb-3 text-white group-hover:text-cyan-400 transition-colors">
                      {section.title}
                    </h2>
                    <p className="text-white/60 font-mono text-sm leading-relaxed">{section.content}</p>
                  </div>
                </div>
                {idx < sections.length - 1 && (
                  <div className="mt-8 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
                )}
              </div>
            ))}
          </div>

          {/* Contact */}
          <div className="mt-16 p-8 border border-cyan-500/20 bg-cyan-500/5 text-center">
            <h3 className="font-mono font-bold text-lg mb-4">QUESTIONS ABOUT PRIVACY?</h3>
            <p className="text-white/60 font-mono text-sm mb-6">
              Contact our data protection team for any privacy-related inquiries.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="mailto:privacy@adstonix.com"
                className="px-6 py-3 border border-cyan-500/50 font-mono text-sm text-cyan-400 hover:bg-cyan-500/10 transition-colors"
              >
                privacy@adstonix.com
              </a>
              <Link
                href="/contact"
                className="px-6 py-3 bg-cyan-500 text-black font-mono text-sm font-bold hover:bg-cyan-400 transition-colors"
              >
                CONTACT US
              </Link>
            </div>
          </div>

          {/* Address */}
          <div className="mt-8 text-center text-white/40 font-mono text-xs">
            <p>ADSTONIX</p>
            <p>8401 MAYLAND DR #5665</p>
            <p>RICHMOND, VA 23294, USA</p>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
