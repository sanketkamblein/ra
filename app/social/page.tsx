"use client"

import Link from "next/link"
import { Mail, Linkedin, Github, Twitter, FileText, ExternalLink } from "lucide-react"

export default function Social() {
  const socialLinks = [
    {
      name: "LinkedIn",
      icon: Linkedin,
      url: "https://linkedin.com/in/sanketkamble",
      description: "Professional network and career updates",
      color: "from-blue-600 to-blue-700",
    },
    {
      name: "GitHub",
      icon: Github,
      url: "https://github.com/sanketkamble",
      description: "Code repositories and open source contributions",
      color: "from-slate-700 to-slate-800",
    },
    {
      name: "Twitter",
      icon: Twitter,
      url: "https://twitter.com/sanketkamble",
      description: "Thoughts on design, technology, and research",
      color: "from-sky-500 to-sky-600",
    },
    {
      name: "Email",
      icon: Mail,
      url: "mailto:your.email@example.com",
      description: "Get in touch directly",
      color: "from-slate-600 to-slate-700",
    },
    {
      name: "Portfolio",
      icon: FileText,
      url: "https://sanketkamblein.github.io/sanketux/",
      description: "Previous portfolio and project archive",
      color: "from-cyan-600 to-cyan-700",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-slate-100">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-slate-950/95 backdrop-blur-md border-b border-slate-800">
        <nav className="max-w-7xl mx-auto px-6 lg:px-8 py-6 flex items-center justify-between">
          <Link href="/">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent cursor-pointer hover:opacity-80">
              Sanket Sanjay Kamble
            </h1>
          </Link>
          <div className="hidden md:flex gap-8 text-sm">
            <Link href="/#about" className="text-slate-300 hover:text-blue-400 transition-colors">
              About
            </Link>
            <Link href="/#experience" className="text-slate-300 hover:text-blue-400 transition-colors">
              Experience
            </Link>
            <a href="#social" className="text-blue-400 transition-colors">
              Social
            </a>
            <Link href="/statement-of-objectives" className="text-slate-300 hover:text-blue-400 transition-colors">
              Statement of Objectives
            </Link>
            <Link href="/personal-statement" className="text-slate-300 hover:text-blue-400 transition-colors">
              Personal Statement
            </Link>
          </div>
        </nav>
      </header>

      {/* Content */}
      <section id="social" className="max-w-5xl mx-auto px-6 lg:px-8 py-24">
        <h1 className="text-6xl font-bold mb-6 text-balance">Connect With Me</h1>
        <p className="text-xl text-slate-400 mb-16 leading-relaxed">
          Find me across various platforms where I share my work, insights, and connect with the community.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {socialLinks.map((link) => {
            const Icon = link.icon
            return (
              <a
                key={link.name}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group p-8 bg-slate-900 hover:bg-slate-800 rounded-lg border border-slate-700 hover:border-slate-600 transition-all"
              >
                <div className="flex items-start gap-4">
                  <div className={`p-3 rounded-lg bg-gradient-to-br ${link.color}`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="text-2xl font-bold text-slate-100 group-hover:text-blue-400 transition-colors">
                        {link.name}
                      </h3>
                      <ExternalLink className="w-4 h-4 text-slate-500 group-hover:text-blue-400 transition-colors" />
                    </div>
                    <p className="text-slate-400">{link.description}</p>
                  </div>
                </div>
              </a>
            )
          })}
        </div>
      </section>

      {/* Footer */}
      <footer className="max-w-7xl mx-auto px-6 lg:px-8 py-12 border-t border-slate-700 text-center text-slate-500">
        <p>&copy; 2025 Sanket Sanjay Kamble. All rights reserved.</p>
      </footer>
    </div>
  )
}
