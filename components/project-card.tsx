"use client"

import { useState, useRef } from "react"
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion"
import Link from "next/link"
import { ExternalLink } from "lucide-react"

interface ProjectCardProps {
  project: {
    name: string
    url: string
    description: string
    tools: string[]
    category: string
  }
  index: number
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  const [isHovered, setIsHovered] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  
  const mouseXSpring = useSpring(x)
  const mouseYSpring = useSpring(y)
  
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["7.5deg", "-7.5deg"])
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-7.5deg", "7.5deg"])

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return
    
    const rect = ref.current.getBoundingClientRect()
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
    setIsHovered(false)
  }

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ 
        delay: 0.1 * index, 
        duration: 0.8,
        ease: [0.76, 0, 0.24, 1]
      }}
      className="relative group perspective-1000"
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{
        transformStyle: "preserve-3d",
      }}
    >
      <motion.div
        className="relative bg-white/10 backdrop-blur-md border border-red-500/20 rounded-2xl p-6 hover:border-red-500 transition-all duration-500 h-full overflow-hidden shadow-lg"
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        animate={{
          scale: isHovered ? 1.02 : 1,
          boxShadow: isHovered 
            ? "0 25px 50px -12px rgba(255, 0, 0, 0.25)" 
            : "0 10px 25px -5px rgba(0, 0, 0, 0.1)"
        }}
        transition={{ duration: 0.3 }}
      >
        {/* Animated background gradient */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-red-500/10 via-transparent to-yellow-500/10 rounded-2xl"
          animate={{
            opacity: isHovered ? 0.8 : 0.3,
            scale: isHovered ? 1.1 : 1,
          }}
          transition={{ duration: 0.5 }}
        />
        
        {/* Floating particles */}
        <div className="absolute inset-0 overflow-hidden rounded-2xl">
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-red-500/40 rounded-full"
              style={{
                left: `${20 + i * 15}%`,
                top: `${30 + i * 10}%`,
              }}
              animate={{
                y: [0, -20, 0],
                opacity: [0.2, 0.8, 0.2],
                scale: [0.5, 1, 0.5],
              }}
              transition={{
                duration: 3 + i,
                repeat: Infinity,
                ease: "easeInOut",
                delay: i * 0.5,
              }}
            />
          ))}
        </div>

        {/* Content */}
        <div className="relative z-10" style={{ transform: "translateZ(50px)" }}>
          <div className="flex items-start justify-between mb-4">
            <div>
              <motion.h3 
                className="text-xl font-bold mb-1 text-black drop-shadow-sm"
                animate={{
                  color: isHovered ? "#ff0000" : "#000000"
                }}
                transition={{ duration: 0.3 }}
              >
                {project.name}
              </motion.h3>
              <motion.span 
                className="text-sm font-medium px-3 py-1 rounded-full bg-red-500/20 text-red-400 border border-red-500/30"
                animate={{
                  scale: isHovered ? 1.05 : 1,
                  backgroundColor: isHovered ? "rgba(255, 0, 0, 0.3)" : "rgba(255, 0, 0, 0.2)"
                }}
                transition={{ duration: 0.3 }}
              >
                {project.category}
              </motion.span>
            </div>
            
            <motion.div
              animate={{
                rotate: isHovered ? 45 : 0,
                scale: isHovered ? 1.2 : 1,
              }}
              transition={{ duration: 0.3 }}
            >
              <Link
                href={`https://${project.url}`}
                target="_blank"
                className="text-gray-400 hover:text-red-500 transition-colors"
              >
                <ExternalLink className="w-5 h-5" />
              </Link>
            </motion.div>
          </div>

          <motion.p 
            className="text-black/80 mb-6 leading-relaxed"
            animate={{
              y: isHovered ? -2 : 0,
            }}
            transition={{ duration: 0.3 }}
          >
            {project.description}
          </motion.p>

          <div className="flex flex-wrap gap-2">
            {project.tools.map((tool, toolIndex) => (
              <motion.span
                key={tool}
                className="text-xs px-3 py-1 bg-white/20 border border-black/10 rounded-full text-black/70 backdrop-blur-sm"
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ 
                  delay: 0.1 * index + 0.05 * toolIndex,
                  duration: 0.3 
                }}
                whileHover={{
                  scale: 1.1,
                  backgroundColor: "rgba(255, 0, 0, 0.2)",
                  borderColor: "rgba(255, 0, 0, 0.5)",
                  color: "#ff0000"
                }}
              >
                {tool}
              </motion.span>
            ))}
          </div>
        </div>

        {/* Shine effect */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent rounded-2xl"
          style={{
            transform: "translateX(-100%)",
          }}
          animate={{
            transform: isHovered ? "translateX(100%)" : "translateX(-100%)",
          }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
        />
      </motion.div>
    </motion.div>
  )
}