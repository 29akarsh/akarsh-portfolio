"use client"

import { motion } from "framer-motion"
import { TypeAnimation } from "react-type-animation"
import { Github, ArrowRight, Sparkles } from "lucide-react"

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-20"
      suppressHydrationWarning
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left side - Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="space-y-6 lg:space-y-8 text-center lg:text-left"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card"
            >
              <Sparkles className="w-4 h-4 text-[oklch(0.65_0.25_280)]" />
              <span className="text-sm font-medium text-gradient">AI Engineer</span>
            </motion.div>

            {/* Name */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-foreground text-balance"
            >
              Akarsh Kumar{" "}
              <span className="text-gradient">Mishra</span>
            </motion.h1>

            {/* Animated typing text */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-lg sm:text-xl lg:text-2xl text-muted-foreground font-light h-16 lg:h-20"
            >
              <TypeAnimation
                sequence={[
                  "Building intelligent systems with code, data, and creativity.",
                  3000,
                  "Crafting AI solutions that solve real-world problems.",
                  3000,
                  "Transforming ideas into scalable AI products.",
                  3000,
                ]}
                wrapper="span"
                speed={50}
                repeat={Infinity}
                className="inline-block"
              />
            </motion.div>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="text-base lg:text-lg text-muted-foreground max-w-xl mx-auto lg:mx-0 text-pretty"
            >
              AI Engineer specializing in Generative AI, LLMs, RAG systems, and AI Agents. 
              I build scalable real-world AI solutions that solve practical problems and create impact.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <motion.a
                href="#projects"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="group inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-gradient-to-r from-[oklch(0.65_0.25_280)] to-[oklch(0.55_0.2_230)] text-white font-medium shadow-lg shadow-[oklch(0.65_0.25_280_/_0.3)] hover:shadow-[oklch(0.65_0.25_280_/_0.5)] transition-all"
              >
                View My Work
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </motion.a>
              <motion.a
                href="https://github.com/akarsh"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg glass-card hover:bg-white/10 transition-colors font-medium text-foreground"
              >
                <Github className="w-5 h-5" />
                GitHub
              </motion.a>
            </motion.div>
          </motion.div>

          {/* Right side - AI Brain Visual */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
            className="relative flex items-center justify-center"
          >
            <div className="relative w-72 h-72 sm:w-80 sm:h-80 lg:w-[450px] lg:h-[450px]">
              {/* Outer glow ring */}
              <motion.div
                className="absolute inset-0 rounded-full"
                style={{
                  background: "conic-gradient(from 0deg, oklch(0.65 0.25 280 / 0.3), oklch(0.55 0.2 230 / 0.3), oklch(0.7 0.2 200 / 0.3), oklch(0.65 0.25 280 / 0.3))",
                }}
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              />
              
              {/* Inner dark circle */}
              <div className="absolute inset-4 rounded-full bg-background" />
              
              {/* Neural network visualization */}
              <div className="absolute inset-8 rounded-full overflow-hidden">
              <svg
                viewBox="0 0 200 200"
                className="w-full h-full"
                suppressHydrationWarning
              >
                  {/* Neural network nodes */}
                  {[...Array(12)].map((_, i) => {
                    const angle = (i * 30 * Math.PI) / 180
                    const x = 100 + 70 * Math.cos(angle)
                    const y = 100 + 70 * Math.sin(angle)
                    return (
                      <motion.circle
                        key={i}
                        cx={x}
                        cy={y}
                        r="4"
                        fill="url(#nodeGradient)"
                        animate={{
                          opacity: [0.4, 1, 0.4],
                          scale: [0.8, 1.2, 0.8],
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          delay: i * 0.1,
                        }}
                      />
                    )
                  })}
                  
                  {/* Inner ring nodes */}
                  {[...Array(6)].map((_, i) => {
                    const angle = (i * 60 * Math.PI) / 180
                    const x = 100 + 35 * Math.cos(angle)
                    const y = 100 + 35 * Math.sin(angle)
                    return (
                      <motion.circle
                        key={`inner-${i}`}
                        cx={x}
                        cy={y}
                        r="3"
                        fill="url(#nodeGradient2)"
                        animate={{
                          opacity: [0.6, 1, 0.6],
                        }}
                        transition={{
                          duration: 1.5,
                          repeat: Infinity,
                          delay: i * 0.15,
                        }}
                      />
                    )
                  })}
                  
                  {/* Center node */}
                  <motion.circle
                    cx="100"
                    cy="100"
                    r="8"
                    fill="url(#centerGradient)"
                    animate={{
                      scale: [1, 1.2, 1],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                    }}
                  />
                  
                  {/* Connection lines */}
                  {[...Array(12)].map((_, i) => {
                    const angle = (i * 30 * Math.PI) / 180
                    const x = 100 + 70 * Math.cos(angle)
                    const y = 100 + 70 * Math.sin(angle)
                    return (
                      <motion.line
                        key={`line-${i}`}
                        x1="100"
                        y1="100"
                        x2={x}
                        y2={y}
                        stroke="url(#lineGradient)"
                        strokeWidth="0.5"
                        animate={{
                          opacity: [0.2, 0.6, 0.2],
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          delay: i * 0.08,
                        }}
                      />
                    )
                  })}
                  
                  <defs>
                    <linearGradient id="nodeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="oklch(0.65 0.25 280)" />
                      <stop offset="100%" stopColor="oklch(0.55 0.2 230)" />
                    </linearGradient>
                    <linearGradient id="nodeGradient2" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="oklch(0.55 0.2 230)" />
                      <stop offset="100%" stopColor="oklch(0.7 0.2 200)" />
                    </linearGradient>
                    <radialGradient id="centerGradient">
                      <stop offset="0%" stopColor="oklch(0.7 0.2 200)" />
                      <stop offset="100%" stopColor="oklch(0.65 0.25 280)" />
                    </radialGradient>
                    <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="oklch(0.65 0.25 280 / 0.5)" />
                      <stop offset="100%" stopColor="oklch(0.7 0.2 200 / 0.5)" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
              
              {/* Floating code snippets */}
              <motion.div
                className="absolute -top-4 -right-4 px-3 py-2 glass-card text-xs font-mono text-[oklch(0.7_0.2_200)]"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
              >
                {'model.generate()'}
              </motion.div>
              <motion.div
                className="absolute -bottom-4 -left-4 px-3 py-2 glass-card text-xs font-mono text-[oklch(0.65_0.25_280)]"
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 5, repeat: Infinity }}
              >
                {'chain.invoke()'}
              </motion.div>
              <motion.div
                className="absolute top-1/4 -left-8 px-3 py-2 glass-card text-xs font-mono text-[oklch(0.55_0.2_230)]"
                animate={{ x: [0, -5, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                {'vectordb.query()'}
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex flex-col items-center gap-2"
        >
          <span className="text-xs text-muted-foreground">Scroll Down</span>
          <div className="w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex items-start justify-center p-2">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-1.5 h-1.5 rounded-full bg-gradient-to-b from-[oklch(0.65_0.25_280)] to-[oklch(0.55_0.2_230)]"
            />
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}
