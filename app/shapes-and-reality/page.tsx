"use client"

import Link from "next/link"
import { ExternalLink } from "lucide-react"
import { usePathname } from "next/navigation"

export default function ShapesAndReality() {
  const pathname = usePathname()

  const artisticLinks = [
    {
      name: "Behance",
      urls: [
        { label: "Primary Portfolio", url: "https://www.behance.net/psycho36" },
        { label: "Secondary Explorations", url: "https://www.behance.net/psycho5" },
      ],
      description: "Visual design and artistic work portfolio",
    },
    {
      name: "Instagram",
      url: "https://www.instagram.com/sanketk9254/reels/",
      description: "Daily sketches, hip-hop content, and artistic explorations",
    },
    {
      name: "DeviantArt",
      url: "https://www.deviantart.com/psycho36/gallery",
      description: "Digital art and creative expressions",
    },
    {
      name: "GitHub",
      url: "https://github.com/sanketkamblein",
      description: "Code as a creative medium",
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
            <Link
              href="/"
              className={`transition-colors ${
                pathname === "/" ? "text-blue-400 font-semibold" : "text-slate-300 hover:text-blue-400"
              }`}
            >
              About
            </Link>
            <Link href="/#experience" className="text-slate-300 hover:text-blue-400 transition-colors">
              Experience
            </Link>
            <a
              href="#shapes"
              className={`transition-colors ${
                pathname === "/shapes-and-reality"
                  ? "text-blue-400 font-semibold"
                  : "text-slate-300 hover:text-blue-400"
              }`}
            >
              Shapes & Reality
            </a>
            <Link
              href="/statement-of-objectives"
              className={`transition-colors ${
                pathname === "/statement-of-objectives"
                  ? "text-blue-400 font-semibold"
                  : "text-slate-300 hover:text-blue-400"
              }`}
            >
              Statement of Objectives
            </Link>
            <Link
              href="/personal-statement"
              className={`transition-colors ${
                pathname === "/personal-statement"
                  ? "text-blue-400 font-semibold"
                  : "text-slate-300 hover:text-blue-400"
              }`}
            >
              Personal Statement
            </Link>
          </div>
        </nav>
      </header>

      {/* Content */}
      <section id="shapes" className="max-w-5xl mx-auto px-6 lg:px-8 py-24">
        <h1 className="text-6xl font-bold mb-6 text-balance">Shapes & Reality</h1>
        <div className="prose prose-invert max-w-none mb-16">
          <p className="text-xl text-slate-300 leading-relaxed">
            I'm a realist artist who loves sketching and drawing shapes, proportions, and the quiet truth of what
            already exists. I'm drawn more to form than color — to the geometry behind everything we see. Hip-hop,
            especially popping, shaped my eye early on: the rhythms, the patterns, the robotic precision all felt like
            moving geometry.
          </p>
          <p className="text-xl text-slate-300 leading-relaxed mt-6">
            I grew up clearing Maharashtra's Elementary and Intermediate Art exams simply because geometry came
            naturally to me. Later, studying computer science and HCI only deepened my fascination with structure and
            interaction. My work is grounded in reality, not to idealize it, but to explore how its patterns play,
            shift, and speak.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {artisticLinks.map((link) => (
            <div
              key={link.name}
              className="group p-8 bg-slate-900 hover:bg-slate-800 rounded-lg border border-slate-700 hover:border-slate-600 transition-all"
            >
              <div className="flex items-start justify-between mb-4">
                <h3 className="text-2xl font-bold text-slate-100 group-hover:text-blue-400 transition-colors">
                  {link.name}
                </h3>
                <ExternalLink className="w-4 h-4 text-slate-500 group-hover:text-blue-400 transition-colors" />
              </div>
              <p className="text-slate-400 mb-4">{link.description}</p>
              {link.urls ? (
                <div className="space-y-2">
                  {link.urls.map((item) => (
                    <a
                      key={item.label}
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block text-blue-400 hover:text-blue-300 transition-colors text-sm"
                    >
                      → {item.label}
                    </a>
                  ))}
                </div>
              ) : (
                <a
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block text-blue-400 hover:text-blue-300 transition-colors"
                >
                  Visit →
                </a>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="max-w-7xl mx-auto px-6 lg:px-8 py-12 border-t border-slate-700 text-center text-slate-500">
        <p>&copy; 2025 Sanket Sanjay Kamble. All rights reserved.</p>
      </footer>
    </div>
  )
}
