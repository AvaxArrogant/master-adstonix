import Link from "next/link"
import type { Metadata } from "next"
import { BlogPostClient } from "./BlogPostClient"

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

const blogPosts: Record<string, BlogPost> = {
  "reentrancy-attacks": {
    id: "reentrancy-attacks",
    title: "Smart Contract Logic: Avoiding Reentrancy Attacks",
    date: "2026-01-15",
    author: "Security Team",
    readTime: "8 min",
    category: "SECURITY",
    categoryColor: "#ef4444",
    tableOfContents: [
      { id: "intro", title: "Introduction", level: 1 },
      { id: "what-is", title: "What is Reentrancy?", level: 1 },
      { id: "vulnerable", title: "Vulnerable Code Example", level: 2 },
      { id: "prevention", title: "Prevention Techniques", level: 1 },
      { id: "checks-effects", title: "Checks-Effects-Interactions", level: 2 },
      { id: "reentrancy-guard", title: "ReentrancyGuard", level: 2 },
      { id: "conclusion", title: "Conclusion", level: 1 },
    ],
    content: [
      {
        type: "paragraph",
        content:
          "Reentrancy attacks remain one of the most devastating vulnerabilities in smart contract development. The infamous DAO hack of 2016 exploited this exact vulnerability, resulting in the loss of 3.6 million ETH.",
      },
      {
        type: "heading",
        content: "What is Reentrancy?",
      },
      {
        type: "paragraph",
        content:
          "A reentrancy attack occurs when a malicious contract calls back into the calling contract before the first invocation is complete. This can lead to unexpected state changes and fund drainage.",
      },
      {
        type: "heading",
        content: "Vulnerable Code Example",
      },
      {
        type: "code",
        language: "solidity",
        content: `// VULNERABLE - DO NOT USE
contract VulnerableBank {
    mapping(address => uint256) public balances;
    
    function withdraw(uint256 _amount) public {
        require(balances[msg.sender] >= _amount);
        
        // Dangerous: External call before state update
        (bool success, ) = msg.sender.call{value: _amount}("");
        require(success);
        
        // State update happens AFTER external call
        balances[msg.sender] -= _amount;
    }
}`,
      },
      {
        type: "heading",
        content: "Prevention Techniques",
      },
      {
        type: "paragraph",
        content:
          "There are several proven patterns to prevent reentrancy attacks. Let's examine the most effective approaches.",
      },
      {
        type: "heading",
        content: "Checks-Effects-Interactions Pattern",
      },
      {
        type: "code",
        language: "solidity",
        content: `// SECURE: Checks-Effects-Interactions Pattern
contract SecureBank {
    mapping(address => uint256) public balances;
    
    function withdraw(uint256 _amount) public {
        // 1. CHECKS
        require(balances[msg.sender] >= _amount, "Insufficient");
        
        // 2. EFFECTS (state changes BEFORE external calls)
        balances[msg.sender] -= _amount;
        
        // 3. INTERACTIONS (external calls LAST)
        (bool success, ) = msg.sender.call{value: _amount}("");
        require(success, "Transfer failed");
    }
}`,
      },
      {
        type: "heading",
        content: "Using ReentrancyGuard",
      },
      {
        type: "code",
        language: "solidity",
        content: `// Using OpenZeppelin's ReentrancyGuard
import "@openzeppelin/contracts/security/ReentrancyGuard.sol";

contract SecureBankWithGuard is ReentrancyGuard {
    mapping(address => uint256) public balances;
    
    function withdraw(uint256 _amount) public nonReentrant {
        require(balances[msg.sender] >= _amount);
        balances[msg.sender] -= _amount;
        
        (bool success, ) = msg.sender.call{value: _amount}("");
        require(success);
    }
}`,
      },
      {
        type: "paragraph",
        content: "By combining both patterns, you create multiple layers of defense against reentrancy attacks.",
      },
    ],
  },
  "pulsechain-advantage": {
    id: "pulsechain-advantage",
    title: "The PulseChain Advantage: Speed vs. Cost",
    date: "2026-01-12",
    author: "Web3 Team",
    readTime: "6 min",
    category: "WEB3",
    categoryColor: "#eab308",
    tableOfContents: [
      { id: "intro", title: "Introduction", level: 1 },
      { id: "comparison", title: "Network Comparison", level: 1 },
      { id: "benefits", title: "Key Benefits", level: 1 },
      { id: "migration", title: "Migration Guide", level: 1 },
    ],
    content: [
      {
        type: "paragraph",
        content:
          "PulseChain offers a compelling alternative to Ethereum mainnet with significantly lower gas fees and faster block times, making it ideal for high-frequency DeFi applications.",
      },
      {
        type: "heading",
        content: "Network Comparison",
      },
      {
        type: "list",
        content:
          "• Ethereum: ~12s blocks, $5-50 gas fees\n• PulseChain: ~3s blocks, <$0.01 gas fees\n• Full EVM compatibility\n• Native token bridge support",
      },
    ],
  },
  "nextjs-seo": {
    id: "nextjs-seo",
    title: "Next.js 15: Optimizing for SEO Dominance",
    date: "2026-01-10",
    author: "Dev Team",
    readTime: "10 min",
    category: "DEVELOPMENT",
    categoryColor: "#22c55e",
    tableOfContents: [
      { id: "intro", title: "Introduction", level: 1 },
      { id: "metadata", title: "Metadata API", level: 1 },
      { id: "sitemap", title: "Dynamic Sitemaps", level: 1 },
      { id: "performance", title: "Core Web Vitals", level: 1 },
    ],
    content: [
      {
        type: "paragraph",
        content:
          "Next.js 15 introduces powerful new features for SEO optimization, from enhanced metadata handling to improved static generation capabilities.",
      },
      {
        type: "heading",
        content: "The New Metadata API",
      },
      {
        type: "code",
        language: "typescript",
        content: `// app/blog/[slug]/page.tsx
import type { Metadata } from 'next'

export async function generateMetadata({ 
  params 
}): Promise<Metadata> {
  const post = await getPost(params.slug)
  
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: [post.coverImage],
    },
  }
}`,
      },
    ],
  },
}

async function getPost(slug: string) {
  // In a real app, you would fetch this from a database or CMS
  return Promise.resolve(blogPosts[slug])
}

export async function generateMetadata({
  params,
}: {
  params: { id: string }
}): Promise<Metadata> {
  const resolvedParams = await params
  const post = await getPost(resolvedParams.id)

  if (!post) {
    return {
      title: "Post Not Found",
      description: "The requested blog post could not be found.",
    }
  }

  return {
    title: post.title,
    description: post.title + " - Adstonix Blog",
    openGraph: {
      title: post.title,
      description: "A blog post about " + post.title,
      images: [],
    },
  }
}

export default async function BlogPostPage({ params }: { params: { id: string } }) {
  const resolvedParams = await params
  const post = blogPosts[resolvedParams.id]

  if (!post) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-mono text-red-500 mb-4">ERROR 404</h1>
          <p className="text-white/50 font-mono">Transmission not found</p>
          <Link href="/" className="mt-4 inline-block text-cyan-500 font-mono text-sm hover:underline">
            ← Return to base
          </Link>
        </div>
      </div>
    )
  }

  return <BlogPostClient post={post} />
}
