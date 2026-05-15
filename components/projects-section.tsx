"use client"

import { motion, useInView, useMotionValue, useSpring, useTransform } from "framer-motion"
import { useRef } from "react"
import { Github, ExternalLink } from "lucide-react"

const projects = [
  {
    title: "RAG-Based Document Intelligence System",
    description: "Advanced document processing system using RAG architecture for intelligent question-answering over large document collections with semantic search capabilities.",
    tech: ["LangChain", "Pinecone", "OpenAI", "FastAPI", "Python"],
    github: "https://github.com",
    image: "rag",
  },
  {
    title: "Multi-Agent Resume Screening Workflow",
    description: "Automated resume screening system using multi-agent architecture with specialized agents for different aspects of candidate evaluation.",
    tech: ["CrewAI", "GPT-4", "Python", "FastAPI", "PostgreSQL"],
    github: "https://github.com",
    image: "agents",
  },
  {
    title: "LLM-Powered AI Chatbot",
    description: "Intelligent conversational AI chatbot with context awareness, memory management, and multi-turn dialogue capabilities.",
    tech: ["LangChain", "OpenAI", "React", "FastAPI", "Redis"],
    github: "https://github.com",
    image: "chatbot",
  },
  {
    title: "GenAI Log Classification System",
    description: "Automated log classification and analysis system using generative AI for real-time anomaly detection and categorization.",
    tech: ["GPT-3.5", "TensorFlow", "Python", "Docker", "Kafka"],
    github: "https://github.com",
    image: "logs",
  },
  {
    title: "Voice Assistant Hackathon Project",
    description: "Award-winning voice-powered AI assistant with natural language understanding and multi-modal interaction capabilities.",
    tech: ["Whisper", "GPT-4", "ElevenLabs", "Python", "WebSocket"],
    github: "https://github.com",
    image: "voice",
  },
]

function ProjectCard({ project, index }: { project: typeof projects[0]; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(cardRef, { once: true, margin: "-50px" })
  
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  
  const mouseXSpring = useSpring(x)
  const mouseYSpring = useSpring(y)
  
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"])
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"])

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const width = rect.width
    const height = rect.height
    const mouseX = e.clientX - rect.left
    const mouseY = e.clientY - rect.top
    const xPct = mouseX / width - 0.5
    const yPct = mouseY / height - 0.5
    x.set(xPct)
    y.set(yPct)
  }

  const handleMouseLeave = () => {
    x.set(0)
    y.set(0)
  }

  const gradientColors: Record<string, string> = {
    rag: "from-[oklch(0.65_0.25_280)] to-[oklch(0.55_0.2_230)]",
    agents: "from-[oklch(0.55_0.2_230)] to-[oklch(0.7_0.2_200)]",
    chatbot: "from-[oklch(0.7_0.2_200)] to-[oklch(0.65_0.25_280)]",
    logs: "from-[oklch(0.6_0.22_310)] to-[oklch(0.65_0.25_280)]",
    voice: "from-[oklch(0.55_0.2_180)] to-[oklch(0.55_0.2_230)]",
  }

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      className="relative group cursor-pointer"
    >
      {/* Glow effect */}
      <div className="absolute -inset-0.5 bg-gradient-to-r from-[oklch(0.65_0.25_280)] to-[oklch(0.55_0.2_230)] rounded-xl opacity-0 group-hover:opacity-40 blur-xl transition-opacity duration-500" />
      
      <div className="relative glass-card overflow-hidden">
        {/* Project image/visual */}
        <div className={`h-48 bg-gradient-to-br ${gradientColors[project.image]} relative overflow-hidden`}>
          {/* Abstract visualization */}
          <div className="absolute inset-0 flex items-center justify-center">
            <svg
              viewBox="0 0 200 100"
              className="w-full h-full opacity-30"
            >
              {/* Neural network style visualization */}
              {[...Array(8)].map((_, i) => (
                <motion.circle
                  key={i}
                  cx={25 + i * 22}
                  cy={50}
                  r={8 + (i % 3) * 3}
                  fill="white"
                  opacity={0.3}
                  animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.2, 0.5, 0.2],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    delay: i * 0.2,
                  }}
                />
              ))}
              {/* Connecting lines */}
              {[...Array(7)].map((_, i) => (
                <motion.line
                  key={`line-${i}`}
                  x1={25 + i * 22}
                  y1={50}
                  x2={47 + i * 22}
                  y2={50}
                  stroke="white"
                  strokeWidth="1"
                  opacity={0.3}
                  animate={{
                    opacity: [0.1, 0.4, 0.1],
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    delay: i * 0.15,
                  }}
                />
              ))}
            </svg>
          </div>
          
          {/* Overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-[oklch(0.12_0.02_260)] to-transparent" />
        </div>
        
        {/* Content */}
        <div className="p-6 space-y-4">
          <h3 className="text-xl font-semibold text-foreground group-hover:text-gradient transition-colors">
            {project.title}
          </h3>
          
          <p className="text-sm text-muted-foreground line-clamp-3">
            {project.description}
          </p>
          
          {/* Tech stack */}
          <div className="flex flex-wrap gap-2">
            {project.tech.map((tech) => (
              <span
                key={tech}
                className="px-2 py-1 text-xs rounded-md bg-white/5 border border-white/10 text-muted-foreground"
              >
                {tech}
              </span>
            ))}
          </div>
          
          {/* Links */}
          <div className="flex items-center gap-4 pt-2">
            <motion.a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 border border-white/10 hover:border-[oklch(0.65_0.25_280_/_0.5)] hover:bg-white/10 transition-all text-sm text-foreground"
            >
              <Github className="w-4 h-4" />
              GitHub
            </motion.a>
            <motion.a
              href="#"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              <ExternalLink className="w-4 h-4" />
              Live Demo
            </motion.a>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export function ProjectsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="projects" className="relative py-20 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 lg:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 text-balance">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-[oklch(0.65_0.25_280)] to-[oklch(0.55_0.2_230)] rounded-full mx-auto mb-6" />
          <p className="text-muted-foreground text-base lg:text-lg max-w-2xl mx-auto text-pretty">
            Real-world AI solutions showcasing my expertise in LLMs, RAG systems, and intelligent automation
          </p>
        </motion.div>

        {/* Projects grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8" style={{ perspective: "1000px" }}>
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
