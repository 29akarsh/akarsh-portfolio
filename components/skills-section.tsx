"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { 
  Sparkles, 
  Brain, 
  MessageSquare, 
  Cpu, 
  Layers, 
  Search, 
  Bot,
  Code,
  Container,
  GitBranch,
  Database,
  Workflow
} from "lucide-react"

const skillCategories = [
  {
    title: "Generative AI",
    skills: [
      { name: "Generative AI", icon: Sparkles },
      { name: "OpenAI APIs", icon: Brain },
      { name: "Claude", icon: MessageSquare },
      { name: "Gemini", icon: Cpu },
      { name: "Prompt Engineering", icon: Layers },
    ],
  },
  {
    title: "LLMs & Fine-Tuning",
    skills: [
      { name: "GPT-4 / GPT-3.5", icon: Brain },
      { name: "Llama 2", icon: Cpu },
      { name: "Fine-Tuning", icon: Layers },
      { name: "LangChain", icon: Workflow },
    ],
  },
  {
    title: "RAG & Search",
    skills: [
      { name: "Vector Databases", icon: Database },
      { name: "Embeddings", icon: Layers },
      { name: "Semantic Search", icon: Search },
      { name: "Pinecone", icon: Database },
      { name: "ChromaDB", icon: Database },
    ],
  },
  {
    title: "AI Agents",
    skills: [
      { name: "AI Agents", icon: Bot },
      { name: "AutoGen", icon: Workflow },
      { name: "CrewAI", icon: Bot },
      { name: "Tool Use & Planning", icon: Layers },
    ],
  },
  {
    title: "Development",
    skills: [
      { name: "Python", icon: Code },
      { name: "FastAPI", icon: Code },
      { name: "Docker", icon: Container },
      { name: "Git", icon: GitBranch },
    ],
  },
  {
    title: "ML & Automation",
    skills: [
      { name: "TensorFlow", icon: Brain },
      { name: "Scikit-learn", icon: Cpu },
      { name: "n8n", icon: Workflow },
      { name: "Zapier", icon: Workflow },
    ],
  },
]

export function SkillsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="skills" className="relative py-20 lg:py-32">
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
            Skills & <span className="text-gradient">Technologies</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-[oklch(0.65_0.25_280)] to-[oklch(0.55_0.2_230)] rounded-full mx-auto mb-6" />
          <p className="text-muted-foreground text-base lg:text-lg max-w-2xl mx-auto text-pretty">
            My technical toolkit for building intelligent AI systems and solutions
          </p>
        </motion.div>

        {/* Skills grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
              whileHover={{ y: -5 }}
              className="group relative"
            >
              {/* Glow effect on hover */}
              <div className="absolute -inset-0.5 bg-gradient-to-r from-[oklch(0.65_0.25_280)] to-[oklch(0.55_0.2_230)] rounded-xl opacity-0 group-hover:opacity-30 blur transition-opacity duration-300" />
              
              <div className="relative glass-card p-6 h-full">
                <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-gradient-to-r from-[oklch(0.65_0.25_280)] to-[oklch(0.55_0.2_230)]" />
                  {category.title}
                </h3>
                
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={isInView ? { opacity: 1, scale: 1 } : {}}
                      transition={{ delay: categoryIndex * 0.1 + skillIndex * 0.05 }}
                      whileHover={{ scale: 1.05 }}
                      className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 hover:border-[oklch(0.65_0.25_280_/_0.5)] hover:bg-white/10 transition-all cursor-default"
                    >
                      <skill.icon className="w-3.5 h-3.5 text-[oklch(0.7_0.2_200)]" />
                      <span className="text-sm text-muted-foreground">{skill.name}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
