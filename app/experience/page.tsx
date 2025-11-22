"use client"

import { useState } from "react"
import { ChevronRight, ExternalLink } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"

export default function Experience() {
  const [expandedProject, setExpandedProject] = useState<number | null>(null)
  const pathname = usePathname()

  const projects = [
    {
      id: 1,
      title: "Ergocheck",
      subtitle: "Smart Posture & Health Monitoring Device",
      role: "Thesis Project Lead",
      institution: "IISc Bangalore",
      duration: "1 year",
      description:
        "A smart IoT device designed to monitor posture and heart rate of factory workers in real-time. This thesis project synthesized full-stack product development: user research in industrial contexts, electronics design and programming, prototype development, and deployment. Beyond engineering, it taught critical lessons in decision-making, project prioritization, and problem definition—essential skills that transcend design disciplines.",
      impact:
        "Achieved a comprehensive understanding of product development from user empathy to embedded systems, enabling future work across IoT, healthcare, and enterprise domains.",
      keyLearnings: [
        "User empathy and contextual research in challenging industrial environments",
        "Electronics, IoT architecture, and embedded systems design",
        "Project scheduling and strategic decision-making under constraints",
        "Prototype iteration cycles and technical feasibility assessment",
      ],
      skills: ["UX Research", "IoT Design", "Electronics", "Programming", "Prototyping", "User Testing"],
      link: "https://sanketkamblein.github.io/sanketux/acads.html",
    },
    {
      id: 2,
      title: "Assistive Technology for Visually Impaired",
      subtitle: "Input-Output Modalities for Digital Interfaces",
      role: "Research & Design Lead",
      institution: "IISc Bangalore",
      duration: "2017-2019",
      description:
        "Deep-dive research into designing digital interfaces for visually impaired users. The project explored novel input and output modalities to enhance accessibility and usability. Findings were published in the International Conference on Computer, Information and Telecommunication Systems (ICCIDS 2019) via Procedia Computer Science (Elsevier)—contributing to the broader HCI and accessibility design community.",
      impact:
        "Published peer-reviewed research establishing accessibility design practices and demonstrating rigorous HCI methodology for inclusive design.",
      keyLearnings: [
        "Accessibility-first design principles and regulations",
        "Rigorous human-computer interaction research methodology",
        "Academic publishing, peer review, and scholarly communication",
        "Designing for underserved and marginalized user populations",
      ],
      skills: [
        "Accessibility Research",
        "HCI",
        "User Testing",
        "Academic Publishing",
        "Inclusive Design",
        "Qualitative Research",
      ],
      link: "https://www.sciencedirect.com/science/article/pii/S1877050920307432",
    },
    {
      id: 3,
      title: "Urinary Incontinence Solution",
      subtitle: "Healthcare Product Research Initiative",
      role: "Research Lead",
      institution: "IISc Bangalore",
      description:
        "Led empathetic user research into product solutions addressing urinary incontinence in young adults—a sensitive healthcare challenge. Conducted in-depth user interviews, synthesized pain points, and facilitated ideation sessions. The project taught the value of compassionate research in healthcare domains and how nuanced problem definition leads to meaningful solutions.",
      impact:
        "Foundational research establishing the human context for healthcare product design and emphasizing ethical, empathy-driven approaches.",
      keyLearnings: [
        "Empathetic research in sensitive healthcare domains with human dignity",
        "Stakeholder collaboration and ethical research considerations",
        "Problem definition and insight synthesis in healthcare contexts",
        "Healthcare-specific design thinking and patient-centric approaches",
      ],
      skills: [
        "Healthcare Design",
        "Empathetic Research",
        "User Research",
        "Problem Definition",
        "Qualitative Interviews",
        "Ideation",
      ],
      link: "https://sanketkamblein.github.io/sanketux/miscacadsr.html",
    },
    {
      id: 4,
      title: "co.weCLOUD",
      subtitle: "MIT Covid-19 Challenge Winner",
      role: "Co-Founder & Product Lead",
      duration: "48-hour Hackathon + Pre-incubation",
      description:
        "Winner of the MIT Covid-19 Challenge (Track F) developed during a 48-hour hackathon with complete strangers. Spent 2 sleepless nights validating the solution concept, then continued development through IIT Madras pre-incubation workshop. The experience distilled rapid prototyping, team collaboration under pressure, and the ability to pivot based on validation feedback.",
      impact:
        "Demonstrated ability to ideate, prototype, and validate solutions under extreme constraints while leading cross-functional teams.",
      keyLearnings: [
        "Rapid ideation and MVP development in compressed timeframes",
        "Cross-functional team building and leadership under pressure",
        "User validation and feedback integration for quick pivots",
        "Translating hackathon success into sustained product development",
      ],
      skills: ["Rapid Prototyping", "Product Leadership", "User Validation", "Team Building", "Pitch & Storytelling"],
      link: "https://docs.google.com/presentation/d/1o6tjJlK6FPMWoDJdSCkVFJTNxce0vOf9FWrUzd0cGak/edit",
    },
    {
      id: 5,
      title: "FlashRad AI",
      subtitle: "Radiology AI & Diagnostic ERP Platform",
      role: "Product Lead & Co-Founder",
      duration: "1 year",
      stage: "MVP Built | Pre-incubation",
      domain: "Healthcare AI",
      description:
        "Co-founded and led product strategy for an AI-powered radiology platform addressing diagnostic workflows. Managed cross-functional teams including ML engineers, use case owners, and designers to deliver an MVP. Bridged the gap between AI/ML capabilities and clinical user needs—a critical skill for healthcare AI products.",
      impact:
        "End-to-end product leadership experience in healthcare AI, combining technical depth with user-centric design to navigate complex domain challenges.",
      achievements: [
        "Led product vision and MVP development for a healthcare AI platform",
        "Managed technical teams and facilitated ML-Product-Design collaboration",
        "Navigated healthcare domain complexity and regulatory considerations",
        "Translated clinical requirements into technical product specifications",
        "Assessed market viability and refined product-market fit strategy",
      ],
      skills: [
        "Product Leadership",
        "AI/ML Understanding",
        "Healthcare Domain Knowledge",
        "MVP Development",
        "Cross-functional Leadership",
        "Clinical Integration",
      ],
    },
    {
      id: 6,
      title: "SAP Enterprise Asset Management",
      subtitle: "Industrial Systems UX Strategy & Leadership",
      role: "UX Product Manager",
      company: "SAP",
      duration: "2 years (Ongoing)",
      context: "Private & Public Cloud Asset Management (EAM)",
      description:
        "Leading UX strategy for enterprise asset management systems across distributed private and public cloud teams. Serving as UX-PM hybrid, I facilitate design alignment between teams, investigate advanced visualization technologies (D3.js, Cytoscape, Graph APIs), and ensure end-user needs are balanced with enterprise constraints. Mentoring junior designers while establishing data governance principles for 1000+ enterprise users.",
      impact:
        "Scaled design thinking across enterprise systems, improved cross-team collaboration, and elevated data governance awareness within organization.",
      achievements: [
        "Aligned UI patterns and design language across geographically distributed private and public cloud teams",
        "Conducted technical investigation of advanced network graph visualization systems for system connectivity views",
        "Drove user-centric improvements through SME and customer feedback cycles and mockup validation",
        "Mentored junior designer from information architecture through detailed interaction design",
        "Established data governance principles improving system trustworthiness and master data quality",
        "Applied SAP Grow and RISE fundamentals, translating transformation strategies into product outcomes",
      ],
      skills: [
        "UX Strategy",
        "Enterprise Software",
        "Design Leadership",
        "Data Governance",
        "Visualization Design",
        "Cross-functional Collaboration",
        "Mentorship",
      ],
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
            <a
              href="#experience"
              className={`transition-colors ${
                pathname === "/experience" ? "text-blue-400 font-semibold" : "text-slate-300 hover:text-blue-400"
              }`}
            >
              Experience
            </a>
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
      <section id="experience" className="max-w-7xl mx-auto px-6 lg:px-8 py-24">
        <h1 className="text-6xl font-bold mb-12 text-balance">Experience & Projects</h1>

        <div className="space-y-6">
          {projects.map((project) => (
            <div
              key={project.id}
              className="bg-slate-900 border border-slate-700 rounded-lg overflow-hidden hover:border-slate-600 transition-all"
            >
              <button
                onClick={() => setExpandedProject(expandedProject === project.id ? null : project.id)}
                className="w-full p-6 text-left hover:bg-slate-800/50 transition-colors"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-blue-400 mb-2">{project.title}</h3>
                    <p className="text-slate-400 mb-3">{project.subtitle}</p>
                    <div className="flex flex-wrap gap-4 text-sm text-slate-500 mb-3">
                      <span>{project.role}</span>
                      {project.institution && <span>{project.institution}</span>}
                      {project.company && <span>{project.company}</span>}
                      <span>{project.duration}</span>
                    </div>
                  </div>
                  <ChevronRight
                    className={`w-5 h-5 text-blue-400 flex-shrink-0 transition-transform ${
                      expandedProject === project.id ? "rotate-90" : ""
                    }`}
                  />
                </div>
              </button>

              {project.link && (
                <div className="px-6 py-3 border-t border-slate-700 bg-slate-800/20 flex items-center justify-between">
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-colors text-sm font-medium"
                  >
                    View Project
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              )}

              {expandedProject === project.id && (
                <div className="p-6 border-t border-slate-700 bg-slate-800/30 space-y-6">
                  <div>
                    <h4 className="text-lg font-semibold text-blue-300 mb-3">Overview</h4>
                    <p className="text-slate-300 leading-relaxed">{project.description}</p>
                  </div>

                  <div>
                    <h4 className="text-lg font-semibold text-blue-300 mb-3">Impact</h4>
                    <p className="text-slate-300 leading-relaxed">{project.impact}</p>
                  </div>

                  {project.keyLearnings && (
                    <div>
                      <h4 className="text-lg font-semibold text-blue-300 mb-3">Key Learnings</h4>
                      <ul className="space-y-2">
                        {project.keyLearnings.map((learning, idx) => (
                          <li key={idx} className="flex gap-3 text-slate-300">
                            <span className="text-blue-400 flex-shrink-0">•</span>
                            <span>{learning}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {project.achievements && (
                    <div>
                      <h4 className="text-lg font-semibold text-blue-300 mb-3">Achievements</h4>
                      <ul className="space-y-2">
                        {project.achievements.map((achievement, idx) => (
                          <li key={idx} className="flex gap-3 text-slate-300">
                            <span className="text-blue-400 flex-shrink-0">•</span>
                            <span>{achievement}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="flex flex-wrap gap-2">
                    {project.skills.map((skill, idx) => (
                      <span key={idx} className="px-3 py-1 bg-blue-900/40 text-blue-300 rounded-full text-sm">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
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
