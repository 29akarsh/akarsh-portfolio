"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { Award, ExternalLink } from "lucide-react"

const certifications = [
  {
    title: "Samsung Innovation Campus – Artificial Intelligence Program",
    issuer: "Samsung",
    description: "Comprehensive AI program covering machine learning, deep learning, and practical AI applications.",
    color: "from-[oklch(0.55_0.2_230)] to-[oklch(0.65_0.25_280)]",
  },
  {
    title: "AWS Academy Graduate – Machine Learning Foundations",
    issuer: "Amazon Web Services",
    description: "Foundation course covering ML concepts, AWS ML services, and building scalable ML solutions.",
    color: "from-[oklch(0.65_0.2_50)] to-[oklch(0.6_0.2_30)]",
  },
  {
    title: "Oracle Cloud Infrastructure AI Foundations Associate",
    issuer: "Oracle",
    description: "Certification covering OCI AI services, machine learning fundamentals, and cloud-based AI solutions.",
    color: "from-[oklch(0.6_0.25_25)] to-[oklch(0.55_0.2_350)]",
  },
]

export function CertificationsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="certifications" className="relative py-20 lg:py-32">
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
            <span className="text-gradient">Certifications</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-[oklch(0.65_0.25_280)] to-[oklch(0.55_0.2_230)] rounded-full mx-auto mb-6" />
          <p className="text-muted-foreground text-base lg:text-lg max-w-2xl mx-auto text-pretty">
            Professional certifications validating my expertise in AI and cloud technologies
          </p>
        </motion.div>

        {/* Certifications grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert, index) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="group relative"
            >
              {/* Glow effect on hover */}
              <div className={`absolute -inset-0.5 bg-gradient-to-r ${cert.color} rounded-xl opacity-0 group-hover:opacity-30 blur transition-opacity duration-300`} />
              
              <div className="relative glass-card p-6 h-full flex flex-col">
                {/* Icon and badge */}
                <div className="flex items-start justify-between mb-4">
                  <div className={`p-3 rounded-xl bg-gradient-to-br ${cert.color} bg-opacity-20`}>
                    <Award className="w-6 h-6 text-white" />
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="p-2 rounded-lg hover:bg-white/10 transition-colors"
                  >
                    <ExternalLink className="w-4 h-4 text-muted-foreground" />
                  </motion.button>
                </div>
                
                {/* Content */}
                <div className="flex-1 space-y-3">
                  <h3 className="text-lg font-semibold text-foreground text-balance leading-tight">
                    {cert.title}
                  </h3>
                  <p className="text-sm text-[oklch(0.7_0.2_200)] font-medium">
                    {cert.issuer}
                  </p>
                  <p className="text-sm text-muted-foreground text-pretty">
                    {cert.description}
                  </p>
                </div>
                
                {/* Verified badge */}
                <div className="mt-4 pt-4 border-t border-white/10">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                    <span className="text-xs text-muted-foreground">Verified Credential</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
