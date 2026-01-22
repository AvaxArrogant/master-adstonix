import type { Metadata } from "next"
import TechDetailClient from "./TechDetailClient"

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

export const techDetails: Record<string, TechDetail> = {
  nextjs: {
    id: "nextjs",
    name: "Next.js",
    category: "Frontend",
    brandColor: "#ffffff",
    icon: "N",
    tagline: "The React Framework for Production",
    website: "https://nextjs.org",
    description:
      "Next.js enables us to build full-stack web applications with React, combining the best of server-side rendering, static site generation, and client-side interactivity. With features like App Router, Server Components, and built-in optimization, Next.js powers our most demanding enterprise projects with unparalleled performance and developer experience.",
    whyWeUse: [
      "Server Components reduce JavaScript bundle size by up to 70%, delivering faster page loads",
      "Built-in SEO optimization with automatic sitemap generation, metadata API, and OpenGraph support",
      "Edge runtime support enables globally distributed applications with sub-50ms response times",
      "Incremental Static Regeneration allows dynamic content updates without full rebuilds",
      "Native TypeScript support with zero configuration and excellent IDE integration",
      "Image optimization, font loading, and script management built into the framework",
    ],
    useCases: [
      "Enterprise marketing websites",
      "E-commerce platforms",
      "SaaS dashboards",
      "Content-heavy publications",
      "Multi-tenant applications",
      "Headless CMS frontends",
      "Real-time collaboration tools",
      "API-driven web applications",
    ],
    metrics: [
      { label: "Build Time Reduction", value: "65%", trend: "down" },
      { label: "Lighthouse Score", value: "98+", trend: "up" },
      { label: "Time to First Byte", value: "<100ms", trend: "down" },
      { label: "Bundle Size Reduction", value: "70%", trend: "down" },
    ],
  },
  react: {
    id: "react",
    name: "React",
    category: "Frontend",
    brandColor: "#61dafb",
    icon: "⚛",
    tagline: "A JavaScript Library for Building User Interfaces",
    website: "https://react.dev",
    description:
      "React's component-based architecture revolutionized how we build user interfaces. With its declarative approach and virtual DOM, we create complex, interactive UIs that are both performant and maintainable. React 19's concurrent features and Server Components push the boundaries of what's possible in web development.",
    whyWeUse: [
      "Virtual DOM ensures optimal rendering performance with minimal DOM manipulation",
      "Massive ecosystem of battle-tested libraries, tools, and community resources",
      "Strong community support with extensive documentation and learning resources",
      "Hooks API enables clean, functional components with powerful state management",
      "Concurrent rendering allows non-blocking UI updates for smoother experiences",
      "Seamless integration with TypeScript for type-safe component development",
    ],
    useCases: [
      "Single Page Applications",
      "Interactive dashboards",
      "Real-time collaboration tools",
      "Mobile apps with React Native",
      "Progressive Web Apps",
      "Embedded widgets",
      "Design system components",
      "Data visualization interfaces",
    ],
    metrics: [
      { label: "Component Reuse", value: "80%", trend: "up" },
      { label: "Development Speed", value: "+45%", trend: "up" },
      { label: "Bug Reduction", value: "60%", trend: "down" },
      { label: "Team Productivity", value: "+50%", trend: "up" },
    ],
  },
  tailwind: {
    id: "tailwind",
    name: "Tailwind CSS",
    category: "Frontend",
    brandColor: "#38bdf8",
    icon: "T",
    tagline: "Rapidly Build Modern Websites Without Leaving Your HTML",
    website: "https://tailwindcss.com",
    description:
      "Tailwind CSS is a utility-first CSS framework that fundamentally changes how we approach styling. Instead of writing custom CSS, we compose designs directly in markup using pre-built utility classes. This approach eliminates dead CSS, ensures design consistency, and dramatically accelerates development without sacrificing customization.",
    whyWeUse: [
      "Utility-first approach eliminates CSS bloat and specificity wars",
      "Consistent design system with customizable theme configuration",
      "JIT (Just-In-Time) compiler generates only the styles actually used",
      "Excellent responsive design utilities with mobile-first breakpoints",
      "Dark mode support with simple variant syntax",
      "Seamless integration with component libraries and design tokens",
    ],
    useCases: [
      "Rapid prototyping",
      "Design system implementation",
      "Responsive layouts",
      "Component libraries",
      "Marketing websites",
      "Admin dashboards",
      "Email templates",
      "Design token systems",
    ],
    metrics: [
      { label: "CSS Bundle Size", value: "-85%", trend: "down" },
      { label: "Development Speed", value: "+70%", trend: "up" },
      { label: "Design Consistency", value: "95%", trend: "up" },
      { label: "Maintenance Cost", value: "-50%", trend: "down" },
    ],
  },
  "framer-motion": {
    id: "framer-motion",
    name: "Framer Motion",
    category: "Frontend",
    brandColor: "#ff0055",
    icon: "F",
    tagline: "Production-Ready Motion Library for React",
    website: "https://www.framer.com/motion",
    description:
      "Framer Motion is the animation library that brings our interfaces to life. With its declarative API, we create fluid animations, gesture interactions, and complex choreographed sequences that feel natural and responsive. From micro-interactions to page transitions, Framer Motion handles it all with hardware-accelerated performance.",
    whyWeUse: [
      "Declarative animations with simple, readable syntax that scales with complexity",
      "Hardware-accelerated transforms and opacity for 60fps smooth animations",
      "Built-in gesture recognition for drag, tap, hover, and pan interactions",
      "Layout animations that automatically animate between DOM changes",
      "AnimatePresence handles enter/exit animations for mounting components",
      "Variants system enables coordinated, staggered animation sequences",
    ],
    useCases: [
      "Page transitions",
      "Micro-interactions",
      "Drag and drop interfaces",
      "Modal animations",
      "Loading states",
      "Scroll-triggered animations",
      "Interactive data visualizations",
      "Gesture-driven UIs",
    ],
    metrics: [
      { label: "Animation FPS", value: "60fps", trend: "up" },
      { label: "Bundle Size", value: "11KB", trend: "neutral" },
      { label: "User Engagement", value: "+35%", trend: "up" },
      { label: "Perceived Speed", value: "+40%", trend: "up" },
    ],
  },
  solidity: {
    id: "solidity",
    name: "Solidity",
    category: "Web3",
    brandColor: "#363636",
    icon: "S",
    tagline: "Smart Contract Development for Ethereum & EVM Chains",
    website: "https://soliditylang.org",
    description:
      "Solidity is our primary language for developing secure, gas-efficient smart contracts on Ethereum and EVM-compatible blockchains. With strong typing, inheritance patterns, and a mature ecosystem of audited libraries, we build DeFi protocols, NFT platforms, and governance systems that handle billions in value.",
    whyWeUse: [
      "Native support for Ethereum, Polygon, Arbitrum, and all EVM-compatible chains",
      "Strong typing and compiler checks prevent common vulnerability patterns",
      "Extensive tooling ecosystem with Hardhat, Foundry, and Remix IDE",
      "OpenZeppelin provides audited, battle-tested contract implementations",
      "Active development with regular language improvements and security features",
      "Large developer community with comprehensive documentation and resources",
    ],
    useCases: [
      "DeFi protocols",
      "NFT marketplaces",
      "DAO governance contracts",
      "Token standards (ERC-20, ERC-721, ERC-1155)",
      "Staking mechanisms",
      "Vesting schedules",
      "Multi-sig wallets",
      "Cross-chain bridges",
    ],
    metrics: [
      { label: "Gas Optimization", value: "40%", trend: "down" },
      { label: "Audit Pass Rate", value: "98%", trend: "up" },
      { label: "Code Coverage", value: "100%", trend: "up" },
      { label: "Vulnerability Detection", value: "99%", trend: "up" },
    ],
  },
  pulsechain: {
    id: "pulsechain",
    name: "PulseChain",
    category: "Web3",
    brandColor: "#00ff00",
    icon: "P",
    tagline: "High-Performance Ethereum Fork with Lower Fees",
    website: "https://pulsechain.com",
    description:
      "PulseChain is an Ethereum fork designed for high throughput and low transaction costs. We leverage its full EVM compatibility to deploy DeFi applications, NFT platforms, and token systems that benefit from faster block times and significantly reduced gas fees while maintaining Ethereum's security model.",
    whyWeUse: [
      "Full EVM compatibility allows seamless Ethereum dApp deployment",
      "Significantly lower gas fees enable micro-transactions and frequent interactions",
      "Faster block times (3 seconds) provide better user experience",
      "Native bridge support for cross-chain asset transfers",
      "Growing ecosystem of DeFi protocols and liquidity",
      "Proof-of-Stake consensus for energy efficiency and security",
    ],
    useCases: [
      "High-frequency DeFi apps",
      "NFT minting platforms",
      "Gaming applications",
      "Micro-payment systems",
      "Yield aggregators",
      "DEX implementations",
      "Lending protocols",
      "Loyalty token systems",
    ],
    metrics: [
      { label: "Gas Cost Reduction", value: "95%", trend: "down" },
      { label: "Block Time", value: "3sec", trend: "down" },
      { label: "TPS Capacity", value: "1000+", trend: "up" },
      { label: "Deployment Success", value: "100%", trend: "up" },
    ],
  },
  ethereum: {
    id: "ethereum",
    name: "Ethereum",
    category: "Web3",
    brandColor: "#627eea",
    icon: "Ξ",
    tagline: "The World's Programmable Blockchain",
    website: "https://ethereum.org",
    description:
      "Ethereum is the foundational layer for decentralized applications. As the most battle-tested smart contract platform with the largest developer community and deepest liquidity, we deploy critical financial infrastructure, governance systems, and digital asset platforms that require the highest levels of security and decentralization.",
    whyWeUse: [
      "Most decentralized and secure smart contract platform in existence",
      "Largest ecosystem of protocols, tools, and developer resources",
      "Deepest liquidity for DeFi applications and token trading",
      "EIP process ensures thoughtful, community-driven protocol evolution",
      "Layer 2 solutions (Arbitrum, Optimism) provide scalability options",
      "Proof-of-Stake offers sustainable, secure consensus mechanism",
    ],
    useCases: [
      "High-value DeFi protocols",
      "Blue-chip NFT collections",
      "DAO treasuries",
      "Institutional custody",
      "Cross-chain hubs",
      "Identity solutions",
      "Stablecoin infrastructure",
      "Real-world asset tokenization",
    ],
    metrics: [
      { label: "TVL Secured", value: "$50B+", trend: "up" },
      { label: "Network Uptime", value: "99.99%", trend: "up" },
      { label: "Active Validators", value: "900K+", trend: "up" },
      { label: "Daily Transactions", value: "1M+", trend: "up" },
    ],
  },
  hardhat: {
    id: "hardhat",
    name: "Hardhat",
    category: "Web3",
    brandColor: "#fff100",
    icon: "H",
    tagline: "Ethereum Development Environment for Professionals",
    website: "https://hardhat.org",
    description:
      "Hardhat is our primary development environment for smart contract development. With its powerful local blockchain, advanced debugging capabilities, and extensive plugin ecosystem, we build, test, and deploy contracts with confidence. Hardhat's TypeScript support and stack traces make debugging complex DeFi logic straightforward.",
    whyWeUse: [
      "Local Hardhat Network enables fast iteration and testing",
      "Solidity stack traces pinpoint exact failure locations in contracts",
      "TypeScript support provides type-safe deployment scripts",
      "Console.log in Solidity makes debugging contract logic intuitive",
      "Extensive plugin ecosystem for verification, gas reporting, and more",
      "Mainnet forking allows testing against real protocol state",
    ],
    useCases: [
      "Smart contract development",
      "Automated testing suites",
      "Deployment pipelines",
      "Protocol simulations",
      "Gas optimization",
      "Security analysis",
      "Mainnet forking tests",
      "CI/CD integration",
    ],
    metrics: [
      { label: "Test Execution Speed", value: "+80%", trend: "up" },
      { label: "Debug Time Saved", value: "60%", trend: "down" },
      { label: "Deployment Reliability", value: "99%", trend: "up" },
      { label: "Code Coverage", value: "100%", trend: "up" },
    ],
  },
  python: {
    id: "python",
    name: "Python",
    category: "Security",
    brandColor: "#3776ab",
    icon: "Py",
    tagline: "Powerful, Versatile Programming for Security & Automation",
    website: "https://www.python.org",
    description:
      "Python is our language of choice for security tooling, automation, and data analysis. Its rich ecosystem of security libraries, ease of scripting, and excellent integration capabilities make it perfect for building vulnerability scanners, audit tools, and automated security workflows that protect our clients' assets.",
    whyWeUse: [
      "Rich ecosystem of security libraries (Scapy, Requests, Cryptography)",
      "Rapid prototyping enables quick proof-of-concept for security tools",
      "Excellent integration with web3 libraries (web3.py, eth-brownie)",
      "Machine learning capabilities for anomaly detection and threat analysis",
      "Cross-platform compatibility for diverse deployment environments",
      "Clear syntax makes security scripts readable and auditable",
    ],
    useCases: [
      "Vulnerability scanners",
      "Smart contract analyzers",
      "Penetration testing tools",
      "Log analysis systems",
      "Threat intelligence",
      "Automated auditing",
      "Fuzzing frameworks",
      "Incident response scripts",
    ],
    metrics: [
      { label: "Script Development", value: "-70%", trend: "down" },
      { label: "Automation Coverage", value: "95%", trend: "up" },
      { label: "Vulnerability Detection", value: "99%", trend: "up" },
      { label: "False Positive Rate", value: "2%", trend: "down" },
    ],
  },
  burpsuite: {
    id: "burpsuite",
    name: "Burp Suite",
    category: "Security",
    brandColor: "#ff6633",
    icon: "B",
    tagline: "Industry-Leading Web Application Security Testing",
    website: "https://portswigger.net/burp",
    description:
      "Burp Suite is our primary tool for web application security testing. With its powerful proxy, scanner, and extensibility, we identify vulnerabilities in web applications and APIs before attackers do. From manual testing to automated scanning, Burp Suite provides comprehensive coverage for our security assessments.",
    whyWeUse: [
      "Intercepting proxy captures and modifies all HTTP/HTTPS traffic",
      "Active scanner automatically identifies common vulnerability classes",
      "Intruder enables sophisticated fuzzing and parameter manipulation",
      "Repeater allows manual request crafting and response analysis",
      "Extensible with BApp Store plugins and custom extensions",
      "Comprehensive reporting for client deliverables",
    ],
    useCases: [
      "Web app penetration testing",
      "API security assessment",
      "Authentication testing",
      "Session management analysis",
      "Input validation testing",
      "Business logic flaws",
      "OWASP Top 10 coverage",
      "Compliance audits",
    ],
    metrics: [
      { label: "Vulnerability Coverage", value: "98%", trend: "up" },
      { label: "False Positive Rate", value: "5%", trend: "down" },
      { label: "Testing Efficiency", value: "+60%", trend: "up" },
      { label: "OWASP Coverage", value: "100%", trend: "up" },
    ],
  },
  rust: {
    id: "rust",
    name: "Rust",
    category: "Security",
    brandColor: "#dea584",
    icon: "R",
    tagline: "Memory-Safe Systems Programming",
    website: "https://www.rust-lang.org",
    description:
      "Rust's memory safety guarantees and zero-cost abstractions make it ideal for security-critical applications. We use Rust for building high-performance security tools, smart contract implementations on Solana, and systems that demand both speed and safety without the vulnerabilities of C/C++.",
    whyWeUse: [
      "Memory safety without garbage collection eliminates entire vulnerability classes",
      "Zero-cost abstractions provide C-level performance with high-level ergonomics",
      "Ownership system prevents data races and memory leaks at compile time",
      "Excellent WebAssembly support for browser-based security tools",
      "Strong type system catches errors before runtime",
      "Native async support for high-performance concurrent systems",
    ],
    useCases: [
      "Security tools",
      "Solana smart contracts",
      "WebAssembly modules",
      "Cryptographic implementations",
      "High-performance backends",
      "Network services",
      "Embedded security systems",
      "Cross-platform CLI tools",
    ],
    metrics: [
      { label: "Memory Bugs", value: "0", trend: "down" },
      { label: "Runtime Performance", value: "+95%", trend: "up" },
      { label: "Compile-time Catches", value: "85%", trend: "up" },
      { label: "Security Score", value: "A+", trend: "up" },
    ],
  },
  nodejs: {
    id: "nodejs",
    name: "Node.js",
    category: "Backend",
    brandColor: "#339933",
    icon: "Nj",
    tagline: "JavaScript Runtime for Scalable Server Applications",
    website: "https://nodejs.org",
    description:
      "Node.js powers our server-side JavaScript applications with its event-driven, non-blocking I/O model. Perfect for real-time applications, APIs, and microservices, Node.js enables full-stack JavaScript development with shared code between frontend and backend, accelerating development and reducing context switching.",
    whyWeUse: [
      "Event-driven architecture handles thousands of concurrent connections",
      "NPM ecosystem provides packages for virtually any functionality",
      "Full-stack JavaScript enables code sharing between client and server",
      "Excellent performance for I/O-bound operations and real-time apps",
      "Native async/await support for clean asynchronous code",
      "Strong TypeScript integration for type-safe backend development",
    ],
    useCases: [
      "REST & GraphQL APIs",
      "Real-time applications",
      "Microservices",
      "Serverless functions",
      "Build tools",
      "CLI applications",
      "WebSocket servers",
      "Backend-for-frontend services",
    ],
    metrics: [
      { label: "Requests/Second", value: "50K+", trend: "up" },
      { label: "Memory Efficiency", value: "+40%", trend: "up" },
      { label: "Development Speed", value: "+55%", trend: "up" },
      { label: "Startup Time", value: "<1sec", trend: "down" },
    ],
  },
  typescript: {
    id: "typescript",
    name: "TypeScript",
    category: "Backend",
    brandColor: "#3178c6",
    icon: "TS",
    tagline: "JavaScript with Syntax for Types",
    website: "https://www.typescriptlang.org",
    description:
      "TypeScript adds static type definitions to JavaScript, transforming how we build large-scale applications. By catching errors at compile time rather than runtime, TypeScript dramatically improves code quality, enables powerful IDE features, and makes refactoring safe. It's our default for all JavaScript projects.",
    whyWeUse: [
      "Catch type errors at compile time before they reach production",
      "Enhanced IDE support with intelligent autocomplete and refactoring",
      "Self-documenting code through explicit type annotations",
      "Seamless migration from JavaScript with gradual adoption",
      "Excellent integration with modern frameworks and libraries",
      "Advanced type system supports complex domain modeling",
    ],
    useCases: [
      "Large-scale applications",
      "Team collaboration projects",
      "API integrations",
      "Library development",
      "Full-stack applications",
      "Enterprise software",
      "SDK development",
      "Monorepo projects",
    ],
    metrics: [
      { label: "Bug Prevention", value: "40%", trend: "down" },
      { label: "Refactoring Speed", value: "+60%", trend: "up" },
      { label: "Onboarding Time", value: "-30%", trend: "down" },
      { label: "Code Quality", value: "+55%", trend: "up" },
    ],
  },
  postgresql: {
    id: "postgresql",
    name: "PostgreSQL",
    category: "Backend",
    brandColor: "#336791",
    icon: "PG",
    tagline: "The World's Most Advanced Open Source Database",
    website: "https://www.postgresql.org",
    description:
      "PostgreSQL is our database of choice for complex, data-intensive applications. With its robust feature set including advanced JSON support, full-text search, and PostGIS for geospatial data, PostgreSQL handles everything from simple CRUD operations to complex analytical queries with reliability and performance.",
    whyWeUse: [
      "ACID compliance ensures data integrity for financial applications",
      "Advanced JSON/JSONB support enables flexible document storage",
      "Full-text search capabilities eliminate need for separate search engines",
      "Excellent performance with proper indexing and query optimization",
      "PostGIS extension provides industry-leading geospatial features",
      "Strong ecosystem of tools, ORMs, and managed hosting options",
    ],
    useCases: [
      "Financial applications",
      "Analytics platforms",
      "Content management",
      "Geospatial applications",
      "E-commerce systems",
      "SaaS backends",
      "Time-series data",
      "Multi-tenant systems",
    ],
    metrics: [
      { label: "Query Performance", value: "+80%", trend: "up" },
      { label: "Data Integrity", value: "100%", trend: "up" },
      { label: "Uptime", value: "99.99%", trend: "up" },
      { label: "Storage Efficiency", value: "+40%", trend: "up" },
    ],
  },
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params
  const tech = techDetails[id]

  if (!tech) {
    return {
      title: "Tech Not Found",
    }
  }

  return {
    title: tech.name,
    description: tech.description,
  }
}

export default async function TechDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const tech = techDetails[id]

  return <TechDetailClient tech={tech} />
}
