"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"

interface TextRevealProps {
  children: string
  className?: string
  delay?: number
  duration?: number
  staggerDelay?: number
}

export function TextReveal({ 
  children, 
  className = "", 
  delay = 0, 
  duration = 0.8,
  staggerDelay = 0.05 
}: TextRevealProps) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-10%" })
  
  const words = children.split(" ")
  
  return (
    <div ref={ref} className={className}>
      {words.map((word, i) => (
        <motion.span
          key={i}
          className="inline-block overflow-hidden"
          initial={{ y: "100%" }}
          animate={isInView ? { y: 0 } : { y: "100%" }}
          transition={{
            delay: delay + (i * staggerDelay),
            duration,
            ease: [0.76, 0, 0.24, 1]
          }}
        >
          <motion.span
            className="inline-block"
            initial={{ y: "100%" }}
            animate={isInView ? { y: 0 } : { y: "100%" }}
            transition={{
              delay: delay + (i * staggerDelay) + 0.1,
              duration: duration * 0.8,
              ease: [0.76, 0, 0.24, 1]
            }}
          >
            {word}&nbsp;
          </motion.span>
        </motion.span>
      ))}
    </div>
  )
}

interface CharRevealProps {
  children: string
  className?: string
  delay?: number
  duration?: number
  staggerDelay?: number
}

export function CharReveal({ 
  children, 
  className = "", 
  delay = 0, 
  duration = 0.6,
  staggerDelay = 0.02 
}: CharRevealProps) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-10%" })
  
  const chars = children.split("")
  
  return (
    <div ref={ref} className={className}>
      {chars.map((char, i) => (
        <motion.span
          key={i}
          className="inline-block"
          initial={{ opacity: 0, y: 50, rotateX: -90 }}
          animate={isInView ? { 
            opacity: 1, 
            y: 0, 
            rotateX: 0 
          } : { 
            opacity: 0, 
            y: 50, 
            rotateX: -90 
          }}
          transition={{
            delay: delay + (i * staggerDelay),
            duration,
            ease: [0.76, 0, 0.24, 1]
          }}
          style={{ transformOrigin: "50% 100%" }}
        >
          {char === " " ? "\u00A0" : char}
        </motion.span>
      ))}
    </div>
  )
}

interface LineRevealProps {
  children: React.ReactNode
  className?: string
  delay?: number
  duration?: number
}

export function LineReveal({ 
  children, 
  className = "", 
  delay = 0, 
  duration = 0.8 
}: LineRevealProps) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-10%" })
  
  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <motion.div
        initial={{ y: "100%", skewY: 5 }}
        animate={isInView ? { y: 0, skewY: 0 } : { y: "100%", skewY: 5 }}
        transition={{
          delay,
          duration,
          ease: [0.76, 0, 0.24, 1]
        }}
      >
        {children}
      </motion.div>
    </div>
  )
}