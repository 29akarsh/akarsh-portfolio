"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Brain, Database, Bot, Code } from "lucide-react"

const highlights = [
  {
    icon: Brain,
    title: "Generative AI & LLMs",
    description: "Building with GPT-4, Claude, and open-source models",
  },
  {
    icon: Database,
    title: "RAG & Vector Databases",
    description: "Semantic search and retrieval augmented generation",
  },
  {
    icon: Bot,
    title: "AI Agents & Automation",
    description: "Multi-agent systems and intelligent workflows",
  },
  {
    icon: Code,
    title: "Python • PyTorch • LangChain • FastAPI",
    description: "Full-stack AI development toolkit",
  },
]

export function AboutSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="about" className="relative py-20 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center"
        >
          {/* Left side - Profile visual */}
          <div className="relative order-2 lg:order-1">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative mx-auto w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96"
            >
              {/* Glowing border */}
              <div className="absolute inset-0 rounded-2xl neon-glow" />
              
              {/* Image container */}
              <div className="absolute inset-2 rounded-xl overflow-hidden glass-card">
                <div className="w-full h-full bg-gradient-to-br from-[oklch(0.65_0.25_280_/_0.2)] to-[oklch(0.55_0.2_230_/_0.2)] flex items-center justify-center">
                  {/* AI Avatar placeholder */}
                  <svg
                    viewBox="0 0 200 200"
                    className="w-3/4 h-3/4"
                  >
                    {/* Stylized AI head silhouette */}
                    <defs>
                      <linearGradient id="avatarGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="oklch(0.65 0.25 280)" />
                        <stop offset="50%" stopColor="oklch(0.55 0.2 230)" />
                        <stop offset="100%" stopColor="oklch(0.7 0.2 200)" />
                      </linearGradient>
                    </defs>
                    
                    {/* Head outline */}
                    <motion.ellipse
                      cx="100"
                      cy="85"
                      rx="50"
                      ry="60"
                      fill="none"
                      stroke="url(#avatarGradient)"
                      strokeWidth="2"
                      animate={{
                        strokeDashoffset: [0, 360],
                      }}
                      style={{
                        strokeDasharray: 360,
                      }}
                      transition={{
                        duration: 4,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                    />
                    
                    {/* Circuit lines on face */}
                    {[...Array(5)].map((_, i) => (
                      <motion.line
                        key={i}
                        x1={60 + i * 20}
                        y1={60}
                        x2={60 + i * 20}
                        y2={110}
                        stroke="url(#avatarGradient)"
                        strokeWidth="1"
                        opacity={0.5}
                        animate={{
                          opacity: [0.2, 0.6, 0.2],
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          delay: i * 0.2,
                        }}
                      />
                    ))}
                    
                    {/* Eyes */}
                    <motion.circle
                      cx="80"
                      cy="75"
                      r="8"
                      fill="oklch(0.7 0.2 200)"
                      animate={{
                        opacity: [0.6, 1, 0.6],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                      }}
                    />
                    <motion.circle
                      cx="120"
                      cy="75"
                      r="8"
                      fill="oklch(0.7 0.2 200)"
                      animate={{
                        opacity: [0.6, 1, 0.6],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        delay: 0.5,
                      }}
                    />
                    
                    {/* Neural connections below */}
                    <motion.path
                      d="M 50 150 Q 100 170 150 150"
                      fill="none"
                      stroke="url(#avatarGradient)"
                      strokeWidth="1.5"
                      animate={{
                        pathLength: [0, 1, 0],
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                      }}
                    />
                    <motion.path
                      d="M 60 160 Q 100 180 140 160"
                      fill="none"
                      stroke="url(#avatarGradient)"
                      strokeWidth="1"
                      animate={{
                        pathLength: [0, 1, 0],
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        delay: 0.5,
                      }}
                    />
                  </svg>
                </div>
              </div>
              
              {/* Floating decorations */}
              <motion.div
                className="absolute -top-4 -right-4 w-8 h-8 rounded-full bg-gradient-to-br from-[oklch(0.65_0.25_280)] to-[oklch(0.55_0.2_230)]"
                animate={{ scale: [1, 1.2, 1], opacity: [0.6, 1, 0.6] }}
                transition={{ duration: 3, repeat: Infinity }}
              />
              <motion.div
                className="absolute -bottom-2 -left-2 w-6 h-6 rounded-full bg-gradient-to-br from-[oklch(0.55_0.2_230)] to-[oklch(0.7_0.2_200)]"
                animate={{ scale: [1.2, 1, 1.2], opacity: [0.8, 0.5, 0.8] }}
                transition={{ duration: 4, repeat: Infinity }}
              />
            </motion.div>
          </div>

          {/* Right side - Content */}
          <div className="order-1 lg:order-2 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 }}
            >
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 text-balance">
                About <span className="text-gradient">Me</span>
              </h2>
              <div className="w-20 h-1 bg-gradient-to-r from-[oklch(0.65_0.25_280)] to-[oklch(0.55_0.2_230)] rounded-full" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 }}
              className="space-y-4 text-muted-foreground text-pretty"
            >
              <p className="text-base lg:text-lg">
                MCA AI/ML student passionate about Generative AI and intelligent automation systems. 
                I thrive on building cutting-edge AI solutions that bridge the gap between research and production.
              </p>
              <p className="text-base lg:text-lg">
                Strong interest in AI agents, RAG pipelines, and LLM-powered applications. 
                My rapid learning mindset drives me to constantly explore new technologies and build 
                real-world AI products that create meaningful impact.
              </p>
            </motion.div>

            {/* Highlight cards */}
            <div className="grid sm:grid-cols-2 gap-4 pt-4">
              {highlights.map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.4 + index * 0.1 }}
                  whileHover={{ scale: 1.02, y: -5 }}
                  className="group p-4 glass-card hover:bg-white/10 transition-all cursor-default"
                >
                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-lg bg-gradient-to-br from-[oklch(0.65_0.25_280_/_0.2)] to-[oklch(0.55_0.2_230_/_0.2)] group-hover:from-[oklch(0.65_0.25_280_/_0.3)] group-hover:to-[oklch(0.55_0.2_230_/_0.3)] transition-colors">
                      <item.icon className="w-5 h-5 text-[oklch(0.7_0.2_200)]" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground text-sm">{item.title}</h3>
                      <p className="text-xs text-muted-foreground mt-1">{item.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
