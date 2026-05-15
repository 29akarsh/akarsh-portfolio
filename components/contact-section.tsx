"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { Mail, Github, Linkedin, MapPin, Send, ArrowUpRight } from "lucide-react"

const socialLinks = [
  {
    name: "Email",
    href: "mailto:akarshmishra87@gmail.com",
    icon: Mail,
    label: "akarshmishra87@gmail.com",
  },
  {
    name: "GitHub",
    href: "https://github.com/29akarsh",
    icon: Github,
    label: "github.com/29akarsh",
  },
  {
    name: "LinkedIn",
    href: "https://linkedin.com/in/akarsh",
    icon: Linkedin,
    label: "linkedin.com/in/akarsh",
  },
]

export function ContactSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="contact" className="relative py-20 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          {/* Main contact card */}
          <div className="relative glass-card p-8 lg:p-12 overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-[oklch(0.65_0.25_280_/_0.1)] to-transparent rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-gradient-to-tr from-[oklch(0.55_0.2_230_/_0.1)] to-transparent rounded-full blur-3xl" />
            
            <div className="relative grid lg:grid-cols-2 gap-12">
              {/* Left side - CTA */}
              <div className="space-y-6">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.2 }}
                >
                  <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 text-balance">
                    {"Let's Build Something"}{" "}
                    <span className="text-gradient">Intelligent</span>{" "}
                    Together
                  </h2>
                  <p className="text-muted-foreground text-base lg:text-lg text-pretty">
                    {"I'm"} always excited to collaborate on innovative AI projects, 
                    discuss new ideas, or explore opportunities. {"Let's"} connect and create impact.
                  </p>
                </motion.div>

                {/* Location */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.3 }}
                  className="flex items-center gap-3 text-muted-foreground"
                >
                  <MapPin className="w-5 h-5 text-[oklch(0.7_0.2_200)]" />
                  <span>India</span>
                </motion.div>

                {/* CTA Button */}
                <motion.a
                  href="mailto:akarshmishra87@gmail.com"
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.4 }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex items-center gap-3 px-6 py-3 rounded-lg bg-gradient-to-r from-[oklch(0.65_0.25_280)] to-[oklch(0.55_0.2_230)] text-white font-medium shadow-lg shadow-[oklch(0.65_0.25_280_/_0.3)] hover:shadow-[oklch(0.65_0.25_280_/_0.5)] transition-all"
                >
                  <Send className="w-5 h-5" />
                  Get in Touch
                </motion.a>
              </div>

              {/* Right side - Social links */}
              <div className="space-y-6">
                <motion.h3
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.3 }}
                  className="text-xl font-semibold text-foreground"
                >
                  Connect With Me
                </motion.h3>
                
                <div className="space-y-4">
                  {socialLinks.map((link, index) => (
                    <motion.a
                      key={link.name}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      initial={{ opacity: 0, x: 20 }}
                      animate={isInView ? { opacity: 1, x: 0 } : {}}
                      transition={{ delay: 0.4 + index * 0.1 }}
                      whileHover={{ x: 5 }}
                      className="group flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/10 hover:border-[oklch(0.65_0.25_280_/_0.5)] hover:bg-white/10 transition-all"
                    >
                      <div className="p-2 rounded-lg bg-gradient-to-br from-[oklch(0.65_0.25_280_/_0.2)] to-[oklch(0.55_0.2_230_/_0.2)] group-hover:from-[oklch(0.65_0.25_280_/_0.3)] group-hover:to-[oklch(0.55_0.2_230_/_0.3)] transition-colors">
                        <link.icon className="w-5 h-5 text-[oklch(0.7_0.2_200)]" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-foreground">{link.name}</p>
                        <p className="text-xs text-muted-foreground">{link.label}</p>
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors" />
                    </motion.a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
