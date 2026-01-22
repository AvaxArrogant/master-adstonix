"use client"

import { useEffect, useRef } from "react"
import { AdstonixParticleHeader } from "@/components/adstonix-particle-header"
import { ServicesGrid } from "@/components/services-grid"
import { TechStack } from "@/components/tech-stack"
import { Transmissions } from "@/components/transmissions"
import { TechNavbar } from "@/components/tech-navbar"
import { Footer } from "@/components/footer"

export default function Page() {
  const mainRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const mainElement = mainRef.current
    if (!mainElement) return

    const handleScroll = () => {
      window.dispatchEvent(
        new CustomEvent("mainScroll", {
          detail: { scrollTop: mainElement.scrollTop },
        }),
      )
    }

    mainElement.addEventListener("scroll", handleScroll)
    return () => mainElement.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <>
      <TechNavbar />
      <main ref={mainRef} id="main-scroll-container" className="h-screen overflow-y-auto snap-y snap-mandatory">
        <div className="snap-start" data-section="hero">
          <AdstonixParticleHeader imageSrc="/images/transparent-logo-1.png" showScrollIndicator={true} />
        </div>
        <div data-section="services">
          <ServicesGrid />
        </div>
        <div data-section="arsenal">
          <TechStack />
        </div>
        <div data-section="transmissions">
          <Transmissions />
        </div>
        <div className="snap-start" data-section="footer">
          <Footer />
        </div>
      </main>
    </>
  )
}
