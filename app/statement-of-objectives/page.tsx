"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

export default function StatementOfObjectives() {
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
            <a
              href="#soo"
              className={`transition-colors ${
                pathname === "/statement-of-objectives"
                  ? "text-blue-400 font-semibold"
                  : "text-slate-300 hover:text-blue-400"
              }`}
            >
              Statement of Objectives
            </a>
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
      <section id="soo" className="max-w-4xl mx-auto px-6 lg:px-8 py-24">
        <h1 className="text-5xl font-bold mb-12 text-balance">Statement of Objectives</h1>

        <div className="prose prose-invert max-w-none space-y-6 text-slate-300 text-lg leading-relaxed">
          <p>
            <span className="text-blue-400 font-semibold">
              Designing Emotionally Intelligent Learning Systems that Make Uncertainty Feel Safe
            </span>
          </p>

          <p>
            Learning often begins with uncertainty, a space many people find uncomfortable. In my experience as a UX
            designer and product thinker, I have seen how systems are built to deliver certainty: results, answers, and
            metrics. Yet, real learning happens when we feel safe not knowing. My research aims to explore how
            intelligent, tangible systems can make uncertainty feel safe, turning anxiety into curiosity through design,
            emotion, and interaction.
          </p>

          <p>
            Art has been my first language of understanding the world. I have been sketching since the age of three, and
            this practice taught me to observe form, emotion, and subtle human expressions. It built my patience and
            curiosity—qualities that later became central to my work in design and research. If there is one skill I am
            most proud of, it is this ability to see, not just aesthetically, but empathetically.
          </p>

          <p>
            Over the past six years, I have worked in the ERP and enterprise systems domain, simplifying complex
            workflows for users across large-scale industries. I became proficient in system design, but my true
            interest lies elsewhere—in how people feel while interacting with systems, especially when learning
            something new. This realization deepened during my Master's at IISc Bangalore, where I designed an IoT-based
            wearable that measures workers' ergonomic conditions in industrial settings. That experience showed me that
            the emotional tone of a technology—whether it feels safe, calm, or transparent—can be just as important as
            its intelligence.
          </p>

          <p>
            I have always enjoyed building things with my hands. I am fluent in Java and C++, familiar with Python, and
            have extensive experience using Arduino for prototypes. Coding, for me, is not just logic—it's a way to give
            form to intuition. Whether I'm programming sensors or visualizing data, I enjoy creating systems that can
            think and feel at the same time. This balance between design and technology defines how I approach problems.
          </p>

          <p>
            During a 48-hour hackathon, I joined a team of strangers to create Co.weCLOUD, a collaboration platform for
            the MIT COVID-19 Challenge (Track F). Our team won the competition, and we later validated the concept at a
            pre-incubation workshop at IIT Madras. The experience reminded me how empathy and clarity can bring diverse
            minds together to solve real-world problems, even under pressure.
          </p>

          <p>
            At IISc, I also worked on a tangible product—a urinary incontinence solution for young adult male patients,
            addressing a sensitive healthcare challenge through design. Another early project, Experiment, evolved into
            a conference paper, showing how curiosity-driven work can mature into academic outcomes. Across these
            projects, I have learned that creativity has no fixed medium. Whether it's an IoT wearable, a tangible
            product, or a digital interface, I carry the same mindset: experiment, observe, and refine until the idea
            comes alive.
          </p>

          <p>
            Outside work, I am a self-taught performer in Hip-Hop and Popping. I learned entirely from the internet, and
            years of dance practice have made me sensitive to rhythm, timing, and emotion. It also taught me how
            curiosity and self-motivation enable deep learning without formal guidance. These lessons strongly influence
            my thinking about human-system interaction. Whether through movement or design, I see how trust and emotion
            determine whether people open up to an experience or withdraw from it.
          </p>

          <p>
            Through all these experiences, I have learned that art, technology, and empathy speak the same language. If
            I need to understand art, I don't think about tools; I focus on the nuances that shape trust and curiosity.
            I believe this sensitivity can help improve the learning experience in many forms—a personal robot, a
            tangible learning toy, or a calm AI interface. I understand what today's learners need: emotional safety
            that keeps their curiosity alive.
          </p>

          <p>At the MIT Media Lab, I see several groups that align with this vision:</p>

          <ul className="list-disc list-inside space-y-3 text-slate-300 pl-4">
            <li>
              <span className="font-semibold">Fluid Interfaces (Pattie Maes)</span> — to explore learning augmentation
              and calm technology that adapts to a learner's state with transparency and trust.
            </li>
            <li>
              <span className="font-semibold">Personal Robots (Cynthia Breazeal)</span> — to design empathetic
              companions that nurture curiosity rather than performance.
            </li>
            <li>
              <span className="font-semibold">Tangible Media (Hiroshi Ishii)</span> — to turn my "educational toy"
              vision into embodied computation where feedback becomes physical and playful.
            </li>
            <li>
              <span className="font-semibold">Responsive Environments (Joe Paradiso)</span> — to apply my IoT background
              in creating environments that sense curiosity and engagement.
            </li>
          </ul>

          <p>
            Through these intersections, I hope to study how trust, transparency, and adaptive behavior in AI systems
            can emotionally sustain curiosity. Designing emotionally intelligent learning systems requires not just
            smart algorithms, but empathy in logic—the ability to make people feel safe when they don't yet know.
          </p>

          <p>
            In the long term, I want my research to create learning tools and toys that parents and children can use
            together, experiences that make learning shared and emotionally supportive, not competitive. Whether through
            a tangible companion, a responsive space, or a digital interface, I want to design systems that teach us one
            essential truth:
          </p>

          <p className="text-blue-400 text-xl font-semibold italic">
            Not knowing is not a weakness — it's the beginning of understanding.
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
