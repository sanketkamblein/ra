"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

export default function PersonalStatement() {
  const pathname = usePathname()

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
            <Link
              href="/shapes-and-reality"
              className={`transition-colors ${
                pathname === "/shapes-and-reality"
                  ? "text-blue-400 font-semibold"
                  : "text-slate-300 hover:text-blue-400"
              }`}
            >
              Shapes & Reality
            </Link>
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
            <a
              href="#personal"
              className={`transition-colors ${
                pathname === "/personal-statement"
                  ? "text-blue-400 font-semibold"
                  : "text-slate-300 hover:text-blue-400"
              }`}
            >
              Personal Statement
            </a>
          </div>
        </nav>
      </header>

      {/* Content */}
      <section id="personal" className="max-w-4xl mx-auto px-6 lg:px-8 py-24">
        <h1 className="text-5xl font-bold mb-12 text-balance">Personal Statement</h1>

        <div className="prose prose-invert max-w-none space-y-6 text-slate-300 text-lg leading-relaxed">
          <p>
            I grew up in a small town where education was often seen as a privilege. My early inspirations were Dr. B.R.
            Ambedkar and, much later, Elon Musk—both used knowledge as a means to transform lives. That belief shaped my
            view of learning: as something deeply emotional, personal, and not always equally accessible.
          </p>

          <p>
            During my first year of engineering, I lost my mother to cancer. My grades fell sharply, not because of
            ability, but because I lost balance. For two years, I studied more to survive than to grow. That period
            taught me that intelligence alone cannot sustain learning. Emotional strength—the ability to stay curious
            even in pain—is what keeps us going. It also showed me why systems need to be compassionate. When life is
            hard, the interfaces we use should not be.
          </p>

          <p>
            I chose to study Industrial Design at IISc Bangalore after engineering because I wanted to expand my
            thinking beyond circuits and code. Design school taught me empathy, and empathy taught me to listen—not just
            to users, but to my own intuitions about what might be missing in the world. During my Master's, I worked on
            projects that felt small in scale but large in meaning: a wearable for factory workers measuring posture, a
            tangible product concept for healthcare, and research into accessible interfaces for the visually impaired.
          </p>

          <p>
            Each of these projects made me realize that I don't want to build systems; I want to build trust. I want to
            create interfaces and experiences where people feel seen and safe, even when they are uncertain or learning
            something difficult. That's when I moved into enterprise software at SAP—a space where millions of people
            rely on complex systems every day. I spent two years simplifying workflows, but I learned that even the most
            elegant interface can't fix a system that doesn't trust the user. So I began asking different questions:
            What if the system could adapt to you? What if it could sense your confidence level and respond accordingly?
          </p>

          <p>
            This curiosity led me into the healthcare AI space through FlashRad, where I worked alongside ML engineers
            and radiologists. That experience was transformative. I realized that the future of technology isn't about
            more intelligence; it's about more empathy embedded into intelligence. A diagnostic AI system needs to be
            accurate, but it also needs to communicate uncertainty clearly, admit when it's not sure, and collaborate
            with doctors— not replace them.
          </p>

          <p>
            My art practice has been the constant through all of this. I've been drawing since I was three, and I
            perform Hip-Hop and Popping—which I taught myself entirely from the internet. These practices are about the
            same thing: understanding rhythm, intention, and emotion. Whether I'm sketching, coding, or dancing, I'm
            asking: What is the user feeling right now? What do they need to feel to open up?
          </p>

          <p>
            Over time, I've realized that my fascination isn't with technology or design separately. It's with the
            moment when human emotion meets intelligence—and how that moment can be designed. I want to work on learning
            systems because learning is where vulnerability meets possibility. At the MIT Media Lab, I want to explore
            how embodied AI, tangible interfaces, and responsive environments can make uncertainty feel safe. How can a
            personal robot teach us to be curious instead of defensive? How can a responsive space sense when a learner
            is struggling and adapt gently? How can technology help us trust ourselves more?
          </p>

          <p>
            This is why I'm applying to MIT Media Lab. I believe the future of technology isn't about building smarter
            systems—it's about building systems that make humans feel safe enough to be themselves, even when they don't
            have all the answers. I want to be part of that future.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="max-w-7xl mx-auto px-6 lg:px-8 py-12 border-t border-slate-700 text-center text-slate-500 mt-12">
        <p>&copy; 2025 Sanket Sanjay Kamble. All rights reserved.</p>
      </footer>
    </div>
  )
}
