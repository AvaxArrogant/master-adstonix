"use client"

import { useEffect, useRef, useState, useCallback } from "react"
import Link from "next/link"
import { useParams } from "next/navigation"

const servicesData: Record<
  string,
  {
    title: string
    subtitle: string
    description: string
    features: { title: string; description: string }[]
    stats: { value: string; label: string }[]
    process: { step: string; title: string; description: string }[]
    color: string
    icon: string
    pattern: "circuit" | "neural" | "waves" | "mesh" | "blocks" | "radar" | "grid" | "spiral"
    examples: {
      title: string
      description: string
      tags: string[]
      result?: string
    }[]
  }
> = {
  "ai-strategy": {
    title: "AI STRATEGY",
    subtitle: "INTELLIGENT SYSTEMS ARCHITECTURE",
    description:
      "We architect AI solutions that transform business operations. From custom LLM implementations to enterprise-scale machine learning pipelines, we engineer intelligence into your infrastructure.",
    features: [
      { title: "LLM Integration", description: "Custom fine-tuned models deployed at scale with enterprise security" },
      { title: "AI Consulting", description: "Strategic roadmaps for AI adoption and digital transformation" },
      { title: "ML Pipelines", description: "End-to-end machine learning infrastructure and automation" },
      { title: "Neural Networks", description: "Deep learning solutions for computer vision and NLP" },
    ],
    stats: [
      { value: "500M+", label: "API Calls/Day" },
      { value: "99.9%", label: "Uptime SLA" },
      { value: "<50ms", label: "Latency" },
      { value: "150+", label: "Models Deployed" },
    ],
    process: [
      { step: "01", title: "ANALYSIS", description: "Deep dive into your data infrastructure and business objectives" },
      { step: "02", title: "ARCHITECTURE", description: "Design scalable AI systems tailored to your needs" },
      { step: "03", title: "DEPLOYMENT", description: "Secure, monitored rollout with continuous optimization" },
    ],
    color: "cyan",
    icon: "◈",
    pattern: "neural",
    examples: [
      {
        title: "AI-Powered Customer Support Chatbot",
        description:
          "Custom LLM fine-tuned on company knowledge base with multi-language support and sentiment analysis",
        tags: ["GPT-4", "RAG", "Vector DB", "Real-time"],
        result: "85% ticket deflection",
      },
      {
        title: "Predictive Inventory Management",
        description:
          "Machine learning pipeline forecasting demand patterns using historical sales and external market data",
        tags: ["TensorFlow", "Time Series", "AWS SageMaker"],
        result: "40% overstock reduction",
      },
      {
        title: "Document Processing Automation",
        description: "Computer vision and NLP system extracting structured data from invoices, contracts, and forms",
        tags: ["OCR", "Named Entity Recognition", "Python"],
        result: "10x processing speed",
      },
      {
        title: "Recommendation Engine",
        description: "Collaborative filtering system personalizing product suggestions based on user behavior patterns",
        tags: ["Deep Learning", "Real-time Inference", "A/B Testing"],
        result: "32% conversion increase",
      },
      {
        title: "Fraud Detection System",
        description: "Anomaly detection model identifying suspicious transactions with explainable AI outputs",
        tags: ["XGBoost", "Feature Engineering", "MLOps"],
        result: "$2M+ fraud prevented",
      },
      {
        title: "Voice Assistant Integration",
        description: "Custom speech-to-text and intent classification for hands-free enterprise applications",
        tags: ["Whisper", "NLU", "Edge Computing"],
        result: "Sub-200ms response",
      },
    ],
  },
  interface: {
    title: "INTERFACE",
    subtitle: "HUMAN-MACHINE SYNTHESIS",
    description:
      "We craft interfaces that blur the line between human intent and digital response. Every pixel is engineered for maximum cognitive efficiency and aesthetic impact.",
    features: [
      { title: "UI/UX Design", description: "Research-driven interfaces that convert and delight users" },
      { title: "Design Systems", description: "Scalable component libraries with atomic design principles" },
      { title: "Prototyping", description: "High-fidelity interactive prototypes for rapid validation" },
      { title: "Motion Design", description: "Micro-interactions that bring interfaces to life" },
    ],
    stats: [
      { value: "40%", label: "Avg. Conversion Lift" },
      { value: "2.1s", label: "Time to First Action" },
      { value: "4.9/5", label: "User Satisfaction" },
      { value: "300+", label: "Interfaces Shipped" },
    ],
    process: [
      { step: "01", title: "RESEARCH", description: "User interviews, competitive analysis, and heuristic evaluation" },
      { step: "02", title: "DESIGN", description: "Wireframes to high-fidelity mockups with design tokens" },
      { step: "03", title: "VALIDATE", description: "Usability testing and iterative refinement" },
    ],
    color: "purple",
    icon: "◇",
    pattern: "waves",
    examples: [
      {
        title: "FinTech Dashboard Redesign",
        description:
          "Complete overhaul of banking analytics platform with real-time data visualization and accessibility compliance",
        tags: ["Figma", "D3.js", "WCAG 2.1", "Dark Mode"],
        result: "52% task completion improvement",
      },
      {
        title: "Healthcare Patient Portal",
        description: "Intuitive medical records interface with appointment scheduling and telehealth integration",
        tags: ["HIPAA Compliant", "Responsive", "Accessibility"],
        result: "4.8/5 patient rating",
      },
      {
        title: "E-Commerce Mobile App",
        description: "Gesture-based shopping experience with AR try-on features and one-tap checkout",
        tags: ["iOS", "Android", "AR Kit", "Animations"],
        result: "3.2x mobile conversions",
      },
      {
        title: "Enterprise Design System",
        description: "Comprehensive component library with 200+ components, documentation, and Figma plugin",
        tags: ["React", "Storybook", "Design Tokens", "Theming"],
        result: "60% faster development",
      },
      {
        title: "SaaS Onboarding Flow",
        description: "Interactive product tour with progressive disclosure and personalized setup wizard",
        tags: ["Framer Motion", "Analytics", "A/B Testing"],
        result: "78% activation rate",
      },
      {
        title: "Data Visualization Platform",
        description: "Complex dataset exploration tool with drill-down capabilities and export functionality",
        tags: ["Charts", "Filters", "Real-time Updates"],
        result: "25min avg session time",
      },
    ],
  },
  development: {
    title: "DEVELOPMENT",
    subtitle: "CODE AS CRAFT",
    description:
      "We write code that scales, performs, and endures. Our engineering combines cutting-edge frameworks with battle-tested practices to deliver exceptional digital products.",
    features: [
      { title: "React/Next.js", description: "Production-grade applications with SSR and edge computing" },
      { title: "TypeScript", description: "Type-safe codebases that prevent bugs before they happen" },
      { title: "WebGL/Three.js", description: "Immersive 3D experiences and GPU-accelerated graphics" },
      { title: "API Architecture", description: "RESTful and GraphQL APIs built for scale" },
    ],
    stats: [
      { value: "100%", label: "TypeScript Coverage" },
      { value: "95+", label: "Lighthouse Score" },
      { value: "<1s", label: "TTI Target" },
      { value: "500K+", label: "Lines Shipped" },
    ],
    process: [
      {
        step: "01",
        title: "ARCHITECT",
        description: "System design, tech stack selection, and infrastructure planning",
      },
      { step: "02", title: "BUILD", description: "Agile development with CI/CD and automated testing" },
      { step: "03", title: "DEPLOY", description: "Zero-downtime deployments with monitoring and observability" },
    ],
    color: "green",
    icon: "⬡",
    pattern: "circuit",
    examples: [
      {
        title: "Real-Time Collaboration Platform",
        description: "WebSocket-powered document editor with operational transforms and offline sync",
        tags: ["Next.js", "Socket.io", "CRDT", "Redis"],
        result: "100K concurrent users",
      },
      {
        title: "3D Product Configurator",
        description: "Interactive WebGL experience allowing customers to customize products in real-time",
        tags: ["Three.js", "React Three Fiber", "GLTF"],
        result: "45% engagement increase",
      },
      {
        title: "Headless CMS Migration",
        description: "Enterprise content platform migration from legacy system to modern JAMstack architecture",
        tags: ["Contentful", "GraphQL", "ISR", "CDN"],
        result: "10x faster page loads",
      },
      {
        title: "Payment Processing System",
        description: "PCI-compliant checkout flow with multi-gateway support and subscription management",
        tags: ["Stripe", "Webhooks", "Encryption"],
        result: "$50M+ processed",
      },
      {
        title: "API Gateway & Microservices",
        description: "Scalable backend architecture with rate limiting, caching, and service mesh",
        tags: ["Node.js", "Kubernetes", "gRPC", "Istio"],
        result: "99.99% uptime",
      },
      {
        title: "Progressive Web App",
        description: "Offline-first mobile experience with push notifications and app-like interactions",
        tags: ["Service Workers", "IndexedDB", "Web Push"],
        result: "40% return visits",
      },
    ],
  },
  branding: {
    title: "BRANDING",
    subtitle: "IDENTITY ENGINEERING",
    description:
      "We forge brand identities that resonate and endure. From visual systems to motion language, we create cohesive brand experiences that command attention.",
    features: [
      { title: "Visual Identity", description: "Logos, typography, and color systems that define your presence" },
      { title: "Motion Language", description: "Animated brand expressions for digital touchpoints" },
      { title: "3D Visuals", description: "Photorealistic renders and abstract brand worlds" },
      { title: "Brand Guidelines", description: "Comprehensive documentation for consistent application" },
    ],
    stats: [
      { value: "85%", label: "Brand Recall Rate" },
      { value: "200+", label: "Assets Delivered" },
      { value: "12", label: "Avg. Deliverables" },
      { value: "100%", label: "Client Satisfaction" },
    ],
    process: [
      { step: "01", title: "DISCOVER", description: "Brand audit, stakeholder interviews, and market positioning" },
      { step: "02", title: "CREATE", description: "Concept development and visual exploration" },
      { step: "03", title: "SYSTEMIZE", description: "Documentation, templates, and rollout support" },
    ],
    color: "orange",
    icon: "◎",
    pattern: "mesh",
    examples: [
      {
        title: "Tech Startup Brand Launch",
        description: "Complete brand identity for AI startup including logo, color system, typography, and brand voice",
        tags: ["Logo Design", "Color Theory", "Typography"],
        result: "$10M Series A raised",
      },
      {
        title: "Corporate Rebrand",
        description: "Fortune 500 company visual refresh maintaining brand equity while modernizing for digital-first",
        tags: ["Brand Evolution", "Guidelines", "Rollout"],
        result: "25% brand perception lift",
      },
      {
        title: "Motion Brand Language",
        description: "Animated logo system with micro-interactions for web, mobile, and video content",
        tags: ["After Effects", "Lottie", "SVG Animation"],
        result: "2x social engagement",
      },
      {
        title: "3D Brand World",
        description: "Immersive virtual environment showcasing products in photorealistic rendered scenes",
        tags: ["Blender", "Unreal Engine", "Product Viz"],
        result: "Featured in design awards",
      },
      {
        title: "Brand Architecture",
        description: "Multi-brand portfolio strategy with parent and sub-brand relationship framework",
        tags: ["Brand Strategy", "Naming", "Architecture"],
        result: "Clear market positioning",
      },
      {
        title: "Sonic Branding",
        description: "Audio identity including logo sound, UI sounds, and hold music aligned with visual brand",
        tags: ["Sound Design", "Audio UX", "Music"],
        result: "12% ad recall increase",
      },
    ],
  },
  "web3-blockchain": {
    title: "WEB3 & BLOCKCHAIN",
    subtitle: "DECENTRALIZED FUTURE",
    description:
      "We build the infrastructure for a trustless digital economy. Smart contracts, DApps, and tokenization solutions engineered for security and scale.",
    features: [
      { title: "Smart Contracts", description: "Audited Solidity/Rust contracts for DeFi and NFTs" },
      { title: "DApp Development", description: "Full-stack Web3 applications with wallet integration" },
      { title: "Tokenization", description: "Custom token economics and launch strategies" },
      { title: "NFT Solutions", description: "Generative art, marketplaces, and utility NFTs" },
    ],
    stats: [
      { value: "$50M+", label: "TVL Secured" },
      { value: "0", label: "Security Incidents" },
      { value: "15+", label: "Chains Supported" },
      { value: "1M+", label: "Transactions" },
    ],
    process: [
      { step: "01", title: "TOKENOMICS", description: "Economic modeling and incentive design" },
      { step: "02", title: "DEVELOP", description: "Smart contract development with comprehensive testing" },
      { step: "03", title: "AUDIT", description: "Third-party security audits and bug bounty programs" },
    ],
    color: "yellow",
    icon: "⬢",
    pattern: "blocks",
    examples: [
      {
        title: "DeFi Lending Protocol",
        description: "Decentralized lending platform with variable interest rates and liquidation mechanisms",
        tags: ["Solidity", "Chainlink Oracles", "Flash Loans"],
        result: "$25M TVL",
      },
      {
        title: "NFT Marketplace",
        description: "Multi-chain marketplace with lazy minting, auctions, and royalty enforcement",
        tags: ["ERC-721", "IPFS", "OpenSea Compatible"],
        result: "50K+ NFTs traded",
      },
      {
        title: "DAO Governance System",
        description: "On-chain voting with delegation, time-locks, and proposal lifecycle management",
        tags: ["Governor", "Snapshot", "Multi-sig"],
        result: "10K+ token holders",
      },
      {
        title: "Cross-Chain Bridge",
        description: "Secure asset transfer protocol between Ethereum, Polygon, and Arbitrum",
        tags: ["Bridge", "Relayers", "Merkle Proofs"],
        result: "$100M+ bridged",
      },
      {
        title: "Generative Art Collection",
        description: "10K PFP collection with trait rarity system and reveal mechanics",
        tags: ["Art Generation", "Metadata", "IPFS"],
        result: "Sold out in 2 hours",
      },
      {
        title: "Token Staking Platform",
        description: "Yield farming protocol with LP rewards and vesting schedules",
        tags: ["Staking", "Rewards", "Timelock"],
        result: "8M tokens staked",
      },
    ],
  },
  "security-pentesting": {
    title: "SECURITY & PENTESTING",
    subtitle: "DIGITAL FORTRESS",
    description:
      "We expose vulnerabilities before malicious actors do. Comprehensive security assessments, penetration testing, and hardening strategies for your digital assets.",
    features: [
      { title: "Penetration Testing", description: "Black/white box testing across web, mobile, and infrastructure" },
      { title: "Smart Contract Audits", description: "Line-by-line code review and formal verification" },
      { title: "Threat Modeling", description: "Risk assessment and attack surface analysis" },
      { title: "Security Training", description: "Team education on secure development practices" },
    ],
    stats: [
      { value: "500+", label: "Vulns Discovered" },
      { value: "24hr", label: "Response Time" },
      { value: "100%", label: "Report Delivery" },
      { value: "$10M+", label: "Losses Prevented" },
    ],
    process: [
      { step: "01", title: "RECON", description: "Asset discovery, threat intelligence, and scope definition" },
      { step: "02", title: "EXPLOIT", description: "Controlled attack simulation and vulnerability validation" },
      { step: "03", title: "HARDEN", description: "Detailed remediation guidance and verification testing" },
    ],
    color: "red",
    icon: "◉",
    pattern: "radar",
    examples: [
      {
        title: "Web Application Pentest",
        description: "Comprehensive security assessment of SaaS platform including API, auth, and data handling",
        tags: ["OWASP Top 10", "Burp Suite", "SQLi", "XSS"],
        result: "23 critical vulns fixed",
      },
      {
        title: "Smart Contract Audit",
        description: "Full audit of DeFi protocol including reentrancy, overflow, and access control checks",
        tags: ["Slither", "Mythril", "Manual Review"],
        result: "Pre-launch security",
      },
      {
        title: "Cloud Infrastructure Review",
        description: "AWS security assessment covering IAM, S3, VPC, and compliance requirements",
        tags: ["AWS", "CIS Benchmarks", "Terraform"],
        result: "SOC 2 compliant",
      },
      {
        title: "Red Team Engagement",
        description: "Simulated APT attack testing physical, social, and technical attack vectors",
        tags: ["Social Engineering", "Phishing", "Physical"],
        result: "Executive buy-in secured",
      },
      {
        title: "Mobile App Security",
        description: "iOS and Android application testing for data leakage, insecure storage, and API vulnerabilities",
        tags: ["Frida", "MobSF", "API Testing"],
        result: "App Store approval",
      },
      {
        title: "Incident Response Retainer",
        description: "24/7 on-call security team for breach investigation and containment",
        tags: ["Forensics", "SIEM", "Threat Hunting"],
        result: "4hr avg containment",
      },
    ],
  },
  "website-design": {
    title: "WEBSITE & WEB-APP",
    subtitle: "DIGITAL EXPERIENCES ENGINEERED",
    description:
      "We craft pixel-perfect websites and powerful web applications that captivate users and drive results. From stunning landing pages to complex SaaS platforms, we deliver digital experiences that define brands.",
    features: [
      { title: "Custom Websites", description: "Bespoke designs tailored to your brand with cutting-edge aesthetics" },
      { title: "SaaS Platforms", description: "Scalable web applications with robust architecture and intuitive UX" },
      { title: "E-Commerce", description: "High-converting online stores with seamless checkout experiences" },
      { title: "Landing Pages", description: "Conversion-optimized pages that turn visitors into customers" },
    ],
    stats: [
      { value: "500+", label: "Sites Launched" },
      { value: "98%", label: "Performance Score" },
      { value: "3.2x", label: "Avg. Conversion Lift" },
      { value: "< 2s", label: "Load Time" },
    ],
    process: [
      { step: "01", title: "DISCOVER", description: "Requirements gathering, competitor analysis, and UX strategy" },
      { step: "02", title: "DESIGN", description: "Wireframes, visual design, and interactive prototypes" },
      { step: "03", title: "DEVELOP", description: "Pixel-perfect build with performance optimization and testing" },
    ],
    color: "teal",
    icon: "◐",
    pattern: "grid",
    examples: [
      {
        title: "SaaS Marketing Website",
        description: "High-converting marketing site with interactive demos, pricing calculator, and lead capture",
        tags: ["Next.js", "Animations", "CMS", "Analytics"],
        result: "156% lead increase",
      },
      {
        title: "E-Commerce Fashion Store",
        description: "Luxury fashion retailer with AR try-on, wishlist, and personalized recommendations",
        tags: ["Shopify Plus", "Headless", "3D Models"],
        result: "$2M first month",
      },
      {
        title: "Real Estate Platform",
        description: "Property listing site with virtual tours, mortgage calculator, and agent matching",
        tags: ["Map Integration", "Search", "Lead Gen"],
        result: "500+ listings sold",
      },
      {
        title: "Restaurant Chain Website",
        description: "Multi-location restaurant site with online ordering, reservations, and loyalty program",
        tags: ["Order System", "Location Finder", "Menu"],
        result: "40% online orders",
      },
      {
        title: "Portfolio Website",
        description: "Award-winning creative portfolio with immersive scrolling and case study presentations",
        tags: ["GSAP", "WebGL", "CMS"],
        result: "Awwwards SOTD",
      },
      {
        title: "Membership Platform",
        description: "Subscription-based content site with gated access, community features, and payments",
        tags: ["Auth", "Stripe", "Community"],
        result: "10K+ subscribers",
      },
    ],
  },
  "business-branding": {
    title: "BUSINESS BRANDING",
    subtitle: "IDENTITY THAT COMMANDS",
    description:
      "We forge memorable brand identities that resonate with your audience and stand the test of time. From logo design to complete rebranding transformations, we craft visual stories that define market leaders.",
    features: [
      { title: "Logo Design", description: "Iconic marks that capture your essence in a single symbol" },
      { title: "Rebranding", description: "Strategic brand evolution that honors legacy while embracing the future" },
      { title: "Visual Identity", description: "Complete systems including typography, color, and imagery guidelines" },
      { title: "Brand Strategy", description: "Positioning, messaging, and competitive differentiation frameworks" },
    ],
    stats: [
      { value: "300+", label: "Brands Created" },
      { value: "92%", label: "Recognition Rate" },
      { value: "50+", label: "Industries Served" },
      { value: "100%", label: "Client Retention" },
    ],
    process: [
      { step: "01", title: "AUDIT", description: "Brand analysis, market research, and stakeholder alignment" },
      { step: "02", title: "CRAFT", description: "Concept exploration, logo development, and identity design" },
      { step: "03", title: "LAUNCH", description: "Brand guidelines, asset delivery, and rollout support" },
    ],
    color: "pink",
    icon: "✦",
    pattern: "spiral",
    examples: [
      {
        title: "Fintech Startup Identity",
        description: "Complete brand system for payment app including logo, app icon, and marketing materials",
        tags: ["Logo", "App Design", "Marketing"],
        result: "500K downloads",
      },
      {
        title: "Restaurant Rebrand",
        description: "Heritage restaurant chain refresh balancing tradition with modern dining expectations",
        tags: ["Logo Evolution", "Packaging", "Signage"],
        result: "30% foot traffic increase",
      },
      {
        title: "Law Firm Identity",
        description: "Professional yet approachable identity for modern legal practice",
        tags: ["Wordmark", "Stationery", "Website"],
        result: "Premium positioning",
      },
      {
        title: "Fitness Brand Launch",
        description: "Energetic brand for boutique gym chain with merchandise and environmental graphics",
        tags: ["Dynamic Logo", "Apparel", "Signage"],
        result: "3 locations opened",
      },
      {
        title: "Nonprofit Rebrand",
        description: "Mission-driven identity refresh increasing donor engagement and volunteer recruitment",
        tags: ["Storytelling", "Annual Report", "Social"],
        result: "45% donation increase",
      },
      {
        title: "Consumer Goods Packaging",
        description: "Shelf-ready packaging design for CPG brand launching in retail",
        tags: ["Packaging", "POS", "Retail Strategy"],
        result: "National distribution",
      },
    ],
  },
}

const colorMap: Record<string, { primary: string; glow: string; border: string; bg: string; rgb: string }> = {
  cyan: {
    primary: "text-cyan-400",
    glow: "shadow-[0_0_30px_rgba(0,255,255,0.3)]",
    border: "border-cyan-500/50",
    bg: "bg-cyan-500",
    rgb: "0, 255, 255",
  },
  purple: {
    primary: "text-purple-400",
    glow: "shadow-[0_0_30px_rgba(168,85,247,0.3)]",
    border: "border-purple-500/50",
    bg: "bg-purple-500",
    rgb: "168, 85, 247",
  },
  green: {
    primary: "text-green-400",
    glow: "shadow-[0_0_30px_rgba(74,222,128,0.3)]",
    border: "border-green-500/50",
    bg: "bg-green-500",
    rgb: "74, 222, 128",
  },
  orange: {
    primary: "text-orange-400",
    glow: "shadow-[0_0_30px_rgba(251,146,60,0.3)]",
    border: "border-orange-500/50",
    bg: "bg-orange-500",
    rgb: "251, 146, 60",
  },
  yellow: {
    primary: "text-yellow-400",
    glow: "shadow-[0_0_30px_rgba(250,204,21,0.3)]",
    border: "border-yellow-500/50",
    bg: "bg-yellow-500",
    rgb: "250, 204, 21",
  },
  red: {
    primary: "text-red-400",
    glow: "shadow-[0_0_30px_rgba(248,113,113,0.3)]",
    border: "border-red-500/50",
    bg: "bg-red-500",
    rgb: "248, 113, 113",
  },
  teal: {
    primary: "text-teal-400",
    glow: "shadow-[0_0_30px_rgba(45,212,191,0.3)]",
    border: "border-teal-500/50",
    bg: "bg-teal-500",
    rgb: "45, 212, 191",
  },
  pink: {
    primary: "text-pink-400",
    glow: "shadow-[0_0_30px_rgba(244,114,182,0.3)]",
    border: "border-pink-500/50",
    bg: "bg-pink-500",
    rgb: "244, 114, 182",
  },
}

function InteractiveBackground({ pattern, color }: { pattern: string; color: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const mouseRef = useRef({ x: -1000, y: -1000 })
  const animationRef = useRef<number>(0)
  const rgb = colorMap[color]?.rgb || "255, 255, 255"

  const handleMouseMove = useCallback((e: MouseEvent) => {
    mouseRef.current = { x: e.clientX, y: e.clientY + window.scrollY }
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = document.documentElement.scrollHeight
    }
    resize()

    window.addEventListener("resize", resize)
    window.addEventListener("mousemove", handleMouseMove)

    let time = 0

    const drawCircuit = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      const spacing = 60
      const mouse = mouseRef.current

      for (let x = 0; x < canvas.width; x += spacing) {
        for (let y = 0; y < canvas.height; y += spacing) {
          const dx = mouse.x - x
          const dy = mouse.y - y
          const dist = Math.sqrt(dx * dx + dy * dy)
          const glow = Math.max(0, 1 - dist / 200)

          ctx.strokeStyle = `rgba(${rgb}, ${0.08 + glow * 0.4})`
          ctx.lineWidth = 1 + glow * 2
          ctx.beginPath()

          const seed = (x * 7 + y * 13) % 4
          if (seed === 0) {
            ctx.moveTo(x, y)
            ctx.lineTo(x + spacing, y)
            ctx.lineTo(x + spacing, y + spacing / 2)
          } else if (seed === 1) {
            ctx.moveTo(x, y)
            ctx.lineTo(x, y + spacing)
          } else if (seed === 2) {
            ctx.moveTo(x, y)
            ctx.lineTo(x + spacing / 2, y)
            ctx.lineTo(x + spacing / 2, y + spacing)
          } else {
            ctx.moveTo(x + spacing / 2, y)
            ctx.lineTo(x + spacing / 2, y + spacing / 2)
            ctx.lineTo(x + spacing, y + spacing / 2)
          }
          ctx.stroke()

          if (glow > 0.1) {
            ctx.fillStyle = `rgba(${rgb}, ${glow * 0.8})`
            ctx.beginPath()
            ctx.arc(x, y, 2 + glow * 4, 0, Math.PI * 2)
            ctx.fill()
          }
        }
      }
    }

    const drawNeural = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      const nodes: { x: number; y: number }[] = []
      const spacing = 120
      const mouse = mouseRef.current

      for (let x = spacing / 2; x < canvas.width; x += spacing) {
        for (let y = spacing / 2; y < canvas.height; y += spacing) {
          const offsetX = Math.sin(time * 0.5 + x * 0.01) * 10
          const offsetY = Math.cos(time * 0.5 + y * 0.01) * 10
          nodes.push({ x: x + offsetX, y: y + offsetY })
        }
      }

      nodes.forEach((node, i) => {
        const dx = mouse.x - node.x
        const dy = mouse.y - node.y
        const dist = Math.sqrt(dx * dx + dy * dy)
        const glow = Math.max(0, 1 - dist / 250)

        nodes.slice(i + 1).forEach((other) => {
          const nodeDist = Math.sqrt((node.x - other.x) ** 2 + (node.y - other.y) ** 2)
          if (nodeDist < spacing * 1.5) {
            const otherDx = mouse.x - other.x
            const otherDy = mouse.y - other.y
            const otherDist = Math.sqrt(otherDx * otherDx + otherDy * otherDy)
            const otherGlow = Math.max(0, 1 - otherDist / 250)
            const lineGlow = Math.max(glow, otherGlow)

            ctx.strokeStyle = `rgba(${rgb}, ${0.05 + lineGlow * 0.3})`
            ctx.lineWidth = 0.5 + lineGlow * 2
            ctx.beginPath()
            ctx.moveTo(node.x, node.y)
            ctx.lineTo(other.x, other.y)
            ctx.stroke()
          }
        })

        ctx.fillStyle = `rgba(${rgb}, ${0.1 + glow * 0.6})`
        ctx.beginPath()
        ctx.arc(node.x, node.y, 3 + glow * 6, 0, Math.PI * 2)
        ctx.fill()
      })
    }

    const drawWaves = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      const mouse = mouseRef.current

      for (let i = 0; i < 15; i++) {
        const y = (canvas.height / 15) * i
        ctx.beginPath()

        for (let x = 0; x < canvas.width; x += 5) {
          const dx = mouse.x - x
          const dy = mouse.y - y
          const dist = Math.sqrt(dx * dx + dy * dy)
          const glow = Math.max(0, 1 - dist / 300)
          const wave = Math.sin(x * 0.02 + time + i * 0.5) * (20 + glow * 40)

          if (x === 0) {
            ctx.moveTo(x, y + wave)
          } else {
            ctx.lineTo(x, y + wave)
          }
        }

        const baseAlpha = 0.06
        ctx.strokeStyle = `rgba(${rgb}, ${baseAlpha + Math.sin(time + i) * 0.02})`
        ctx.lineWidth = 1.5
        ctx.stroke()
      }

      const gradient = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, 200)
      gradient.addColorStop(0, `rgba(${rgb}, 0.15)`)
      gradient.addColorStop(1, `rgba(${rgb}, 0)`)
      ctx.fillStyle = gradient
      ctx.fillRect(0, 0, canvas.width, canvas.height)
    }

    const drawMesh = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      const spacing = 80
      const mouse = mouseRef.current

      for (let x = 0; x < canvas.width + spacing; x += spacing) {
        for (let y = 0; y < canvas.height + spacing; y += spacing) {
          const dx = mouse.x - x
          const dy = mouse.y - y
          const dist = Math.sqrt(dx * dx + dy * dy)
          const glow = Math.max(0, 1 - dist / 200)

          ctx.strokeStyle = `rgba(${rgb}, ${0.06 + glow * 0.35})`
          ctx.lineWidth = 0.5 + glow * 1.5

          ctx.beginPath()
          ctx.moveTo(x, y)
          ctx.lineTo(x + spacing / 2, y + spacing)
          ctx.lineTo(x - spacing / 2, y + spacing)
          ctx.closePath()
          ctx.stroke()

          if (glow > 0.05) {
            ctx.fillStyle = `rgba(${rgb}, ${glow * 0.5})`
            ctx.beginPath()
            ctx.moveTo(x, y - 4 - glow * 4)
            ctx.lineTo(x + 4 + glow * 4, y)
            ctx.lineTo(x, y + 4 + glow * 4)
            ctx.lineTo(x - 4 - glow * 4, y)
            ctx.closePath()
            ctx.fill()
          }
        }
      }
    }

    const drawBlocks = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      const size = 50
      const mouse = mouseRef.current

      for (let x = size; x < canvas.width; x += size * 2) {
        for (let y = size; y < canvas.height; y += size * 2) {
          const dx = mouse.x - x
          const dy = mouse.y - y
          const dist = Math.sqrt(dx * dx + dy * dy)
          const glow = Math.max(0, 1 - dist / 180)

          ctx.strokeStyle = `rgba(${rgb}, ${0.08 + glow * 0.4})`
          ctx.lineWidth = 1 + glow * 2
          ctx.strokeRect(x - size / 2, y - size / 2, size, size)

          ctx.beginPath()
          ctx.moveTo(x + size / 2, y)
          ctx.lineTo(x + size * 1.5, y)
          ctx.moveTo(x, y + size / 2)
          ctx.lineTo(x, y + size * 1.5)
          ctx.stroke()

          if (glow > 0.1) {
            ctx.fillStyle = `rgba(${rgb}, ${glow * 0.4})`
            ctx.fillRect(x - 3 - glow * 4, y - 3 - glow * 4, 6 + glow * 8, 6 + glow * 8)
          }
        }
      }
    }

    const drawRadar = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      const mouse = mouseRef.current
      const centerX = canvas.width / 2
      const centerY = canvas.height / 2

      for (let r = 100; r < Math.max(canvas.width, canvas.height); r += 100) {
        const dx = mouse.x - centerX
        const dy = mouse.y - centerY
        const mouseDist = Math.sqrt(dx * dx + dy * dy)
        const glow = Math.abs(mouseDist - r) < 80 ? 1 - Math.abs(mouseDist - r) / 80 : 0

        ctx.strokeStyle = `rgba(${rgb}, ${0.06 + glow * 0.25})`
        ctx.lineWidth = 1 + glow * 2
        ctx.beginPath()
        ctx.arc(centerX, centerY, r, 0, Math.PI * 2)
        ctx.stroke()
      }

      const angle = time * 0.5
      ctx.strokeStyle = `rgba(${rgb}, 0.3)`
      ctx.lineWidth = 2
      ctx.beginPath()
      ctx.moveTo(centerX, centerY)
      ctx.lineTo(centerX + Math.cos(angle) * canvas.width, centerY + Math.sin(angle) * canvas.height)
      ctx.stroke()

      for (let i = 0; i < 8; i++) {
        const a = (Math.PI * 2 * i) / 8
        ctx.strokeStyle = `rgba(${rgb}, 0.04)`
        ctx.lineWidth = 1
        ctx.beginPath()
        ctx.moveTo(centerX, centerY)
        ctx.lineTo(centerX + Math.cos(a) * canvas.width, centerY + Math.sin(a) * canvas.height)
        ctx.stroke()
      }

      const gradient = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, 150)
      gradient.addColorStop(0, `rgba(${rgb}, 0.2)`)
      gradient.addColorStop(1, `rgba(${rgb}, 0)`)
      ctx.fillStyle = gradient
      ctx.fillRect(0, 0, canvas.width, canvas.height)
    }

    const drawGrid = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      const spacing = 40
      const mouse = mouseRef.current

      // Draw vertical lines
      for (let x = 0; x < canvas.width; x += spacing) {
        const dx = mouse.x - x
        const glow = Math.max(0, 1 - Math.abs(dx) / 150)

        ctx.strokeStyle = `rgba(${rgb}, ${0.04 + glow * 0.3})`
        ctx.lineWidth = 0.5 + glow * 2
        ctx.beginPath()
        ctx.moveTo(x, 0)
        ctx.lineTo(x, canvas.height)
        ctx.stroke()
      }

      // Draw horizontal lines
      for (let y = 0; y < canvas.height; y += spacing) {
        const dy = mouse.y - y
        const glow = Math.max(0, 1 - Math.abs(dy) / 150)

        ctx.strokeStyle = `rgba(${rgb}, ${0.04 + glow * 0.3})`
        ctx.lineWidth = 0.5 + glow * 2
        ctx.beginPath()
        ctx.moveTo(0, y)
        ctx.lineTo(canvas.width, y)
        ctx.stroke()
      }

      // Draw intersection dots
      for (let x = 0; x < canvas.width; x += spacing) {
        for (let y = 0; y < canvas.height; y += spacing) {
          const dx = mouse.x - x
          const dy = mouse.y - y
          const dist = Math.sqrt(dx * dx + dy * dy)
          const glow = Math.max(0, 1 - dist / 120)

          if (glow > 0.1) {
            ctx.fillStyle = `rgba(${rgb}, ${glow * 0.8})`
            ctx.beginPath()
            ctx.arc(x, y, 1.5 + glow * 4, 0, Math.PI * 2)
            ctx.fill()
          }
        }
      }

      // Browser window effect near cursor
      const windowWidth = 200
      const windowHeight = 150
      const wx = mouse.x - windowWidth / 2
      const wy = mouse.y - windowHeight / 2

      ctx.strokeStyle = `rgba(${rgb}, 0.15)`
      ctx.lineWidth = 2
      ctx.strokeRect(wx, wy, windowWidth, windowHeight)

      // Title bar
      ctx.fillStyle = `rgba(${rgb}, 0.08)`
      ctx.fillRect(wx, wy, windowWidth, 20)

      // Window dots
      ctx.fillStyle = `rgba(${rgb}, 0.4)`
      ctx.beginPath()
      ctx.arc(wx + 12, wy + 10, 3, 0, Math.PI * 2)
      ctx.arc(wx + 24, wy + 10, 3, 0, Math.PI * 2)
      ctx.arc(wx + 36, wy + 10, 3, 0, Math.PI * 2)
      ctx.fill()
    }

    const drawSpiral = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      const mouse = mouseRef.current
      const centerX = canvas.width / 2
      const centerY = canvas.height / 2

      // Golden spiral effect
      for (let i = 0; i < 6; i++) {
        const baseRadius = 50 + i * 80
        const points = 100

        ctx.beginPath()
        for (let j = 0; j <= points; j++) {
          const angle = (j / points) * Math.PI * 4 + time * 0.3 + i * 0.5
          const r = baseRadius + j * 2
          const x = centerX + Math.cos(angle) * r
          const y = centerY + Math.sin(angle) * r

          const dx = mouse.x - x
          const dy = mouse.y - y
          const dist = Math.sqrt(dx * dx + dy * dy)
          const glow = Math.max(0, 1 - dist / 200)

          if (j === 0) {
            ctx.moveTo(x, y)
          } else {
            ctx.lineTo(x, y)
          }
        }
        ctx.strokeStyle = `rgba(${rgb}, ${0.06 + Math.sin(time + i) * 0.02})`
        ctx.lineWidth = 1.5
        ctx.stroke()
      }

      // Floating brand marks
      const marks = 12
      for (let i = 0; i < marks; i++) {
        const angle = (i / marks) * Math.PI * 2 + time * 0.2
        const r = 200 + Math.sin(time + i) * 50
        const x = centerX + Math.cos(angle) * r
        const y = centerY + Math.sin(angle) * r

        const dx = mouse.x - x
        const dy = mouse.y - y
        const dist = Math.sqrt(dx * dx + dy * dy)
        const glow = Math.max(0, 1 - dist / 150)

        ctx.fillStyle = `rgba(${rgb}, ${0.1 + glow * 0.6})`

        // Draw star/brand mark
        ctx.beginPath()
        const size = 8 + glow * 8
        for (let j = 0; j < 4; j++) {
          const starAngle = (j / 4) * Math.PI * 2 + angle
          const px = x + Math.cos(starAngle) * size
          const py = y + Math.sin(starAngle) * size
          if (j === 0) ctx.moveTo(px, py)
          else ctx.lineTo(px, py)
        }
        ctx.closePath()
        ctx.fill()
      }

      // Glow at cursor
      const gradient = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, 180)
      gradient.addColorStop(0, `rgba(${rgb}, 0.2)`)
      gradient.addColorStop(1, `rgba(${rgb}, 0)`)
      ctx.fillStyle = gradient
      ctx.fillRect(0, 0, canvas.width, canvas.height)
    }

    const animate = () => {
      time += 0.02

      switch (pattern) {
        case "circuit":
          drawCircuit()
          break
        case "neural":
          drawNeural()
          break
        case "waves":
          drawWaves()
          break
        case "mesh":
          drawMesh()
          break
        case "blocks":
          drawBlocks()
          break
        case "radar":
          drawRadar()
          break
        case "grid":
          drawGrid()
          break
        case "spiral":
          drawSpiral()
          break
        default:
          drawCircuit()
      }

      animationRef.current = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      window.removeEventListener("resize", resize)
      window.removeEventListener("mousemove", handleMouseMove)
      cancelAnimationFrame(animationRef.current)
    }
  }, [pattern, rgb, handleMouseMove])

  return <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none" style={{ zIndex: 0 }} />
}

function ExamplesSection({
  examples,
  color,
}: {
  examples: { title: string; description: string; tags: string[]; result?: string }[]
  color: string
}) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const sectionRef = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)
  const colors = colorMap[color] || colorMap.cyan
  const rgb = colors.rgb

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true)
          }
        })
      },
      { threshold: 0.1 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <div ref={sectionRef} className="py-20 px-4 md:px-8 relative">
      {/* Section header */}
      <div className="max-w-6xl mx-auto mb-12">
        <div className="flex items-center gap-4 mb-4">
          <div
            className="h-px flex-1"
            style={{ background: `linear-gradient(to right, transparent, rgba(${rgb}, 0.5), transparent)` }}
          />
          <span className="text-xs font-mono text-white/40 tracking-[0.3em]">PROJECT.EXAMPLES</span>
          <div
            className="h-px flex-1"
            style={{ background: `linear-gradient(to right, transparent, rgba(${rgb}, 0.5), transparent)` }}
          />
        </div>
        <h2 className={`text-2xl md:text-3xl font-mono font-bold text-center ${colors.primary}`}>WHAT WE BUILD</h2>
        <p className="text-center text-white/50 mt-4 max-w-2xl mx-auto font-mono text-sm">
          Real solutions we deliver for clients across industries
        </p>
      </div>

      {/* Examples grid */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {examples.map((example, index) => (
          <div
            key={example.title}
            className="relative group"
            onMouseEnter={() => setHoveredIndex(index)}
            onMouseLeave={() => setHoveredIndex(null)}
            style={{
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? "translateY(0)" : "translateY(40px)",
              transition: `all 0.6s ease ${index * 0.1}s`,
            }}
          >
            {/* Card */}
            <div
              className="relative h-full border border-white/10 bg-black/60 backdrop-blur-sm p-6 transition-all duration-500"
              style={{
                borderColor: hoveredIndex === index ? `rgba(${rgb}, 0.5)` : "rgba(255,255,255,0.1)",
                boxShadow:
                  hoveredIndex === index ? `0 0 40px rgba(${rgb}, 0.15), inset 0 0 60px rgba(${rgb}, 0.05)` : "none",
              }}
            >
              {/* Animated corner accents */}
              <div
                className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 transition-all duration-300"
                style={{
                  borderColor: hoveredIndex === index ? `rgba(${rgb}, 0.8)` : "rgba(255,255,255,0.2)",
                  transform: hoveredIndex === index ? "scale(1.1)" : "scale(1)",
                }}
              />
              <div
                className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 transition-all duration-300"
                style={{
                  borderColor: hoveredIndex === index ? `rgba(${rgb}, 0.8)` : "rgba(255,255,255,0.2)",
                  transform: hoveredIndex === index ? "scale(1.1)" : "scale(1)",
                }}
              />

              {/* Index badge */}
              <div
                className="absolute top-3 right-3 text-[10px] font-mono transition-colors duration-300"
                style={{ color: hoveredIndex === index ? `rgba(${rgb}, 0.8)` : "rgba(255,255,255,0.2)" }}
              >
                [{String(index + 1).padStart(2, "0")}]
              </div>

              {/* Content */}
              <h3
                className="text-lg font-mono font-bold mb-3 pr-8 transition-colors duration-300"
                style={{ color: hoveredIndex === index ? `rgb(${rgb})` : "white" }}
              >
                {example.title}
              </h3>

              <p className="text-white/60 text-sm mb-4 leading-relaxed font-mono">{example.description}</p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-4">
                {example.tags.map((tag, i) => (
                  <span
                    key={tag}
                    className="text-[10px] font-mono px-2 py-1 border transition-all duration-300"
                    style={{
                      transitionDelay: `${i * 30}ms`,
                      borderColor: hoveredIndex === index ? `rgba(${rgb}, 0.4)` : "rgba(255,255,255,0.1)",
                      backgroundColor: hoveredIndex === index ? `rgba(${rgb}, 0.1)` : "transparent",
                      color: hoveredIndex === index ? `rgb(${rgb})` : "rgba(255,255,255,0.4)",
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Result metric */}
              {example.result && (
                <div
                  className="pt-4 border-t border-white/10 flex items-center gap-2"
                  style={{ borderColor: hoveredIndex === index ? `rgba(${rgb}, 0.2)` : "rgba(255,255,255,0.1)" }}
                >
                  <div
                    className="w-2 h-2 rounded-full transition-all duration-300"
                    style={{
                      backgroundColor: `rgb(${rgb})`,
                      boxShadow: hoveredIndex === index ? `0 0 10px rgba(${rgb}, 0.8)` : "none",
                    }}
                  />
                  <span className="text-xs font-mono text-white/40">RESULT:</span>
                  <span
                    className="text-sm font-mono font-bold transition-colors duration-300"
                    style={{ color: hoveredIndex === index ? `rgb(${rgb})` : "white" }}
                  >
                    {example.result}
                  </span>
                </div>
              )}

              {/* Scan line on hover */}
              {hoveredIndex === index && (
                <div className="absolute inset-0 pointer-events-none overflow-hidden">
                  <div
                    className="absolute inset-0 animate-scan"
                    style={{ background: `linear-gradient(to bottom, transparent, rgba(${rgb}, 0.1), transparent)` }}
                  />
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function MatrixRain({ color }: { color: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const rgb = colorMap[color]?.rgb || "0, 255, 255"

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    canvas.width = window.innerWidth
    canvas.height = window.innerHeight

    const chars =
      "アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン0123456789"
    const fontSize = 14
    const columns = Math.floor(canvas.width / fontSize)
    const drops: number[] = Array(columns).fill(1)

    const draw = () => {
      ctx.fillStyle = "rgba(0, 0, 0, 0.05)"
      ctx.fillRect(0, 0, canvas.width, canvas.height)
      ctx.fillStyle = `rgba(${rgb}, 0.15)`
      ctx.font = `${fontSize}px monospace`

      for (let i = 0; i < drops.length; i++) {
        const char = chars[Math.floor(Math.random() * chars.length)]
        ctx.fillText(char, i * fontSize, drops[i] * fontSize)
        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
          drops[i] = 0
        }
        drops[i]++
      }
    }

    const interval = setInterval(draw, 50)
    const handleResize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    window.addEventListener("resize", handleResize)

    return () => {
      clearInterval(interval)
      window.removeEventListener("resize", handleResize)
    }
  }, [rgb])

  return <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none opacity-30 z-0" />
}

function GlitchText({ text, color }: { text: string; color: string }) {
  const colors = colorMap[color] || colorMap.cyan
  return (
    <div className="relative inline-block">
      <h1
        className={`text-4xl md:text-6xl lg:text-7xl font-mono font-bold tracking-tighter ${colors.primary} relative z-10`}
        style={{ textShadow: `0 0 40px rgba(${colors.rgb}, 0.5)` }}
      >
        {text}
      </h1>
      <h1
        className="absolute inset-0 text-4xl md:text-6xl lg:text-7xl font-mono font-bold tracking-tighter text-purple-500 opacity-70 animate-glitch-1"
        aria-hidden="true"
      >
        {text}
      </h1>
      <h1
        className={`absolute inset-0 text-4xl md:text-6xl lg:text-7xl font-mono font-bold tracking-tighter ${colors.primary} opacity-70 animate-glitch-2`}
        aria-hidden="true"
      >
        {text}
      </h1>
    </div>
  )
}

function GhostlyServiceNav({ currentId }: { currentId: string }) {
  const [isExpanded, setIsExpanded] = useState(false)
  const [isMobileOpen, setIsMobileOpen] = useState(false)

  const allServices = Object.entries(servicesData).map(([id, data]) => ({
    id,
    title: data.title,
    color: data.color,
    icon: data.icon,
  }))

  return (
    <>
      {/* Desktop nav */}
      <div
        className="fixed left-4 top-1/2 -translate-y-1/2 z-50 hidden md:flex flex-col gap-3"
        onMouseEnter={() => setIsExpanded(true)}
        onMouseLeave={() => setIsExpanded(false)}
      >
        {allServices.map((service) => {
          const colors = colorMap[service.color] || colorMap.cyan
          const isCurrent = service.id === currentId

          return (
            <Link key={service.id} href={`/services/${service.id}`} className="group flex items-center gap-3">
              <div
                className="relative w-3 h-3 rounded-full transition-all duration-300"
                style={{
                  backgroundColor: isCurrent ? `rgb(${colors.rgb})` : "rgba(255,255,255,0.2)",
                  boxShadow: isCurrent ? `0 0 15px rgba(${colors.rgb}, 0.8)` : "none",
                }}
              >
                {isCurrent && (
                  <div
                    className="absolute inset-0 rounded-full animate-ping"
                    style={{ backgroundColor: `rgba(${colors.rgb}, 0.4)` }}
                  />
                )}
              </div>
              <span
                className="text-xs font-mono whitespace-nowrap transition-all duration-300 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0"
                style={{
                  color: isCurrent ? `rgb(${colors.rgb})` : "rgba(255,255,255,0.5)",
                  display: isExpanded ? "block" : "none",
                }}
              >
                {service.title}
              </span>
            </Link>
          )
        })}
      </div>

      {/* Mobile nav */}
      <button
        className="fixed bottom-6 right-6 z-50 md:hidden w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center"
        onClick={() => setIsMobileOpen(!isMobileOpen)}
      >
        <span className="text-white font-mono text-lg">{isMobileOpen ? "×" : "≡"}</span>
      </button>

      {isMobileOpen && (
        <div className="fixed inset-x-0 bottom-20 z-50 md:hidden px-4">
          <div className="bg-black/90 backdrop-blur-md border border-white/20 rounded-lg p-4">
            <div className="grid grid-cols-2 gap-3">
              {allServices.map((service) => {
                const colors = colorMap[service.color] || colorMap.cyan
                const isCurrent = service.id === currentId

                return (
                  <Link
                    key={service.id}
                    href={`/services/${service.id}`}
                    onClick={() => setIsMobileOpen(false)}
                    className="flex items-center gap-2 p-2 rounded transition-colors"
                    style={{
                      backgroundColor: isCurrent ? `rgba(${colors.rgb}, 0.2)` : "transparent",
                    }}
                  >
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: `rgb(${colors.rgb})` }} />
                    <span
                      className="text-xs font-mono truncate"
                      style={{ color: isCurrent ? `rgb(${colors.rgb})` : "rgba(255,255,255,0.6)" }}
                    >
                      {service.title}
                    </span>
                  </Link>
                )
              })}
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default function ServicePage() {
  const params = useParams()
  const id = params.id as string
  const service = servicesData[id]

  if (!service) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-mono text-white mb-4">SERVICE NOT FOUND</h1>
          <Link href="/" className="text-cyan-400 font-mono hover:underline">
            Return Home
          </Link>
        </div>
      </div>
    )
  }

  const colors = colorMap[service.color] || colorMap.cyan

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      <InteractiveBackground pattern={service.pattern} color={service.color} />
      <MatrixRain color={service.color} />
      <GhostlyServiceNav currentId={id} />

      {/* Back button */}
      <Link
        href="/"
        className={`fixed top-6 left-6 z-50 flex items-center gap-2 text-sm font-mono ${colors.primary} opacity-60 hover:opacity-100 transition-opacity`}
      >
        <span>←</span>
        <span>BACK</span>
      </Link>

      {/* Hero section */}
      <section className="min-h-screen flex flex-col items-center justify-center px-4 relative">
        <div className={`text-6xl mb-6 ${colors.primary}`}>{service.icon}</div>
        <GlitchText text={service.title} color={service.color} />
        <p className={`text-sm md:text-base font-mono tracking-[0.3em] ${colors.primary} mt-4 text-center`}>
          {service.subtitle}
        </p>
        <p className="text-white/60 max-w-2xl text-center mt-8 font-mono leading-relaxed px-4">{service.description}</p>
        <div className={`mt-8 w-32 h-px ${colors.bg} opacity-50`} />
        <div className="flex items-center gap-2 mt-4">
          <div className={`w-2 h-2 ${colors.bg} animate-pulse`} />
          <span className="text-xs font-mono text-white/30">SCROLL TO EXPLORE</span>
          <div className={`w-2 h-2 ${colors.bg} animate-pulse`} />
        </div>
      </section>

      {/* Stats section */}
      <section className="py-20 px-4 md:px-8 relative">
        <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          {service.stats.map((stat, index) => (
            <div key={stat.label} className="text-center group">
              <div
                className={`text-3xl md:text-4xl font-mono font-bold ${colors.primary} mb-2 transition-all duration-300 group-hover:scale-110`}
                style={{ textShadow: `0 0 30px rgba(${colors.rgb}, 0.5)` }}
              >
                {stat.value}
              </div>
              <div className="text-xs font-mono text-white/40 tracking-wider">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Capabilities section */}
      <section className="py-20 px-4 md:px-8 relative">
        <div className="max-w-4xl mx-auto">
          <h2 className={`text-2xl md:text-3xl font-mono font-bold mb-12 text-center ${colors.primary}`}>
            CAPABILITIES
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {service.features.map((feature, index) => (
              <div
                key={feature.title}
                className={`border ${colors.border} bg-black/50 backdrop-blur-sm p-6 transition-all duration-300 hover:${colors.glow} group`}
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className={`w-2 h-2 ${colors.bg}`} />
                  <h3 className="text-lg font-mono font-bold text-white group-hover:text-white transition-colors">
                    {feature.title}
                  </h3>
                </div>
                <p className="text-white/60 font-mono text-sm leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ExamplesSection examples={service.examples} color={service.color} />

      {/* Process section */}
      <section className="py-20 px-4 md:px-8 relative">
        <div className="max-w-4xl mx-auto">
          <h2 className={`text-2xl md:text-3xl font-mono font-bold mb-12 text-center ${colors.primary}`}>PROCESS</h2>
          <div className="flex flex-col md:flex-row gap-8 md:gap-4">
            {service.process.map((step, index) => (
              <div key={step.step} className="flex-1 relative">
                <div className={`text-6xl font-mono font-bold ${colors.primary} opacity-20 absolute -top-4 -left-2`}>
                  {step.step}
                </div>
                <div className="pt-8 pl-4">
                  <h3 className="text-lg font-mono font-bold text-white mb-2">{step.title}</h3>
                  <p className="text-white/60 font-mono text-sm leading-relaxed">{step.description}</p>
                </div>
                {index < service.process.length - 1 && (
                  <div className={`hidden md:block absolute top-1/2 -right-2 w-4 h-px ${colors.bg} opacity-50`} />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA section */}
      <section className="py-20 px-4 md:px-8 relative mb-20 md:mb-0">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-mono font-bold text-white mb-6">READY TO START?</h2>
          <p className="text-white/60 font-mono mb-8">
            Let&apos;s discuss how we can transform your vision into reality.
          </p>
          <button
            className={`px-8 py-4 border-2 ${colors.border} ${colors.primary} font-mono font-bold tracking-wider transition-all duration-300 hover:bg-white/10 hover:${colors.glow}`}
          >
            INITIATE CONTACT
          </button>
        </div>
      </section>
    </div>
  )
}
