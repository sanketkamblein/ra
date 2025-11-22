"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { ChevronRight, ExternalLink } from "lucide-react"
import { usePathname } from "next/navigation"

export default function Home() {
  const [expandedProject, setExpandedProject] = useState<number | null>(null)
  const [activeSection, setActiveSection] = useState("about")
  const pathname = usePathname()

  useEffect(() => {
    if (pathname === "/") {
      setActiveSection("about")
    }
  }, [pathname])

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["about", "experience", "shapes", "soo", "personal"]
      const scrollPosition = window.scrollY + 100

      for (const section of sections) {
        const element = document.getElementById(section)
        if (element) {
          const { offsetTop, offsetHeight } = element
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section)
            break
          }
        }
      }
    }

    window.addEventListener("scroll", handleScroll)
    handleScroll()
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    e.preventDefault()
    const element = document.getElementById(sectionId)
    if (element) {
      const headerOffset = 88
      window.scrollTo({
        top: element.offsetTop - headerOffset,
        behavior: "auto",
      })
    }
  }

  const artisticLinks = [
    {
      name: "Behance",
      url: "https://www.behance.net/psycho36",
      description: "Visual design and artistic work portfolio",
    },
    {
      name: "Behance (Secondary)",
      url: "https://www.behance.net/psycho5",
      description: "Additional design explorations and projects",
    },
    {
      name: "Instagram",
      url: "https://www.instagram.com/sanketk9254/reels/?__d=11%2F",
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
          <div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Sanket Sanjay Kamble
            </h1>
          </div>
          <div className="hidden md:flex gap-8 text-sm">
            <a
              href="#about"
              onClick={(e) => handleNavClick(e, "about")}
              className={`transition-colors ${
                activeSection === "about" ? "text-blue-400 font-semibold" : "text-slate-300 hover:text-blue-400"
              }`}
            >
              About
            </a>
            <a
              href="#experience"
              onClick={(e) => handleNavClick(e, "experience")}
              className={`transition-colors ${
                activeSection === "experience" ? "text-blue-400 font-semibold" : "text-slate-300 hover:text-blue-400"
              }`}
            >
              Experience
            </a>
            <a
              href="#shapes"
              onClick={(e) => handleNavClick(e, "shapes")}
              className={`transition-colors ${
                activeSection === "shapes" ? "text-blue-400 font-semibold" : "text-slate-300 hover:text-blue-400"
              }`}
            >
              Shapes & Reality
            </a>
            <a
              href="#soo"
              onClick={(e) => handleNavClick(e, "soo")}
              className={`transition-colors ${
                activeSection === "soo" ? "text-blue-400 font-semibold" : "text-slate-300 hover:text-blue-400"
              }`}
            >
              Statement of Objectives
            </a>
            <a
              href="#personal"
              onClick={(e) => handleNavClick(e, "personal")}
              className={`transition-colors ${
                activeSection === "personal" ? "text-blue-400 font-semibold" : "text-slate-300 hover:text-blue-400"
              }`}
            >
              Personal Statement
            </a>
          </div>
        </nav>
      </header>

      {/* Hero Section / About */}
      <section id="about" className="max-w-7xl mx-auto px-6 lg:px-8 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 items-start">
          <div className="lg:col-span-2">
            <h2 className="text-6xl lg:text-7xl font-bold mb-8 text-balance leading-tight">
              Designer, <span className="text-blue-400">Problem Solver</span>, Artist
            </h2>
            <p className="text-lg text-slate-300 mb-6 leading-relaxed">
              I am a UX designer, product thinker, and self-taught artist who blends analytical problem-solving with
              creative exploration. My work focuses on turning complex systems into intuitive, human-centered
              experiences while bringing an artistic sensitivity to form, narrative, and interaction.
            </p>
            <p className="text-lg text-slate-400 mb-12 leading-relaxed">
              This portfolio highlights projects where design, technology, and art intersect — reflecting my curiosity
              and my drive to build expressive, transparent, and meaningful systems.
            </p>
          </div>

          <div className="lg:col-span-1">
            <div className="sticky top-32">
              <h3 className="text-xl font-bold mb-6 text-blue-400">Profile</h3>
              <div className="flex flex-col gap-3">
                <a
                  href="https://sanketkamblein.github.io/sanketux/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors text-sm"
                >
                  UX Work
                  <ExternalLink className="w-4 h-4" />
                </a>
                <a
                  href="https://sanketkamblein.github.io/productspace/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors text-sm"
                >
                  Product Work
                  <ExternalLink className="w-4 h-4" />
                </a>
                <a
                  href="https://www.linkedin.com/in/kamble-sanket-a5997a7b/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors text-sm"
                >
                  LinkedIn
                  <ExternalLink className="w-4 h-4" />
                </a>
                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg transition-colors text-sm"
                >
                  Resume
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <a
          href="#experience"
          onClick={(e) => handleNavClick(e, "experience")}
          className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors mt-12"
        >
          View My Work
          <ChevronRight className="w-4 h-4" />
        </a>
      </section>

      <section id="experience" className="max-w-7xl mx-auto px-6 lg:px-8 py-24 border-t border-slate-700">
        <h2 className="text-5xl font-bold mb-12 text-balance">Experience & Projects</h2>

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
                    <div className="flex flex-wrap gap-4 text-sm text-slate-500">
                      <span>{project.role}</span>
                      {project.institution && <span>{project.institution}</span>}
                      {project.company && <span>{project.company}</span>}
                      <span>{project.duration}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 flex-shrink-0">
                    {project.link && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded transition-colors text-sm whitespace-nowrap"
                        onClick={(e) => e.stopPropagation()}
                      >
                        View Project
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                    <ChevronRight
                      className={`w-5 h-5 text-blue-400 flex-shrink-0 transition-transform ${
                        expandedProject === project.id ? "rotate-90" : ""
                      }`}
                    />
                  </div>
                </div>
              </button>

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

      <section id="shapes" className="max-w-7xl mx-auto px-6 lg:px-8 py-24 border-t border-slate-700">
        <h2 className="text-5xl font-bold mb-12 text-balance">Shapes & Reality</h2>
        <div className="max-w-4xl mb-16">
          <p className="text-xl text-slate-300 leading-relaxed mb-6">
            I'm a realist artist who loves sketching and drawing shapes, proportions, and the quiet truth of what
            already exists. I'm drawn more to form than color — to the geometry behind everything we see. Hip-hop,
            especially popping, shaped my eye early on: the rhythms, the patterns, the robotic precision all felt like
            moving geometry.
          </p>
          <p className="text-xl text-slate-300 leading-relaxed">
            I grew up clearing Maharashtra's Elementary and Intermediate Art exams simply because geometry came
            naturally to me. Later, studying computer science and HCI only deepened my fascination with structure and
            interaction. My work is grounded in reality, not to idealize it, but to explore how its patterns play,
            shift, and speak.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {artisticLinks.map((link) => (
            <a
              key={link.name}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group p-8 bg-slate-900 hover:bg-slate-800 rounded-lg border border-slate-700 hover:border-slate-600 transition-all"
            >
              <div className="flex items-start justify-between mb-4">
                <h3 className="text-2xl font-bold text-slate-100 group-hover:text-blue-400 transition-colors">
                  {link.name}
                </h3>
                <ExternalLink className="w-4 h-4 text-slate-500 group-hover:text-blue-400 transition-colors" />
              </div>
              <p className="text-slate-400">{link.description}</p>
            </a>
          ))}
        </div>
      </section>

      <section id="soo" className="max-w-7xl mx-auto px-6 lg:px-8 py-24 border-t border-slate-700">
        <h2 className="text-5xl font-bold mb-12 text-balance">Statement of Objectives</h2>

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

      <section id="personal" className="max-w-7xl mx-auto px-6 lg:px-8 py-24 border-t border-slate-700">
        <h2 className="text-5xl font-bold mb-12 text-balance">Personal Statement</h2>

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
