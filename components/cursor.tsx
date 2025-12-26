"use client"

import { useEffect, useState, useRef } from "react"
import { motion, useMotionValue, useSpring, AnimatePresence } from "framer-motion"
import { useMousePosition } from "@/hooks/use-mouse-position"

type CursorVariant = "default" | "link" | "magnetic" | "text"

interface CursorProps {
  variant: CursorVariant
}

export function Cursor({ variant }: CursorProps) {
  const mousePosition = useMousePosition()
  const [isVisible, setIsVisible] = useState(false)
  const [isHovering, setIsHovering] = useState(false)
  const [trail, setTrail] = useState<Array<{ x: number; y: number; id: number }>>([])
  const trailId = useRef(0)
  
  // Smooth cursor movement with spring physics
  const cursorX = useSpring(mousePosition.x, { stiffness: 500, damping: 28, mass: 0.1 })
  const cursorY = useSpring(mousePosition.y, { stiffness: 500, damping: 28, mass: 0.1 })
  
  // Magnetic effect values
  const magneticX = useMotionValue(0)
  const magneticY = useMotionValue(0)
  const magneticSpringX = useSpring(magneticX, { stiffness: 300, damping: 30 })
  const magneticSpringY = useSpring(magneticY, { stiffness: 300, damping: 30 })

  // Show cursor after delay
  useEffect(() => {
    const timeout = setTimeout(() => setIsVisible(true), 1000)
    return () => clearTimeout(timeout)
  }, [])

  // Hide default cursor
  useEffect(() => {
    document.body.style.cursor = "none"
    return () => { document.body.style.cursor = "auto" }
  }, [])

  // Trail effect
  useEffect(() => {
    const interval = setInterval(() => {
      setTrail(prev => {
        const newTrail = [
          { x: mousePosition.x, y: mousePosition.y, id: trailId.current++ },
          ...prev.slice(0, 8)
        ]
        return newTrail
      })
    }, 16)
    
    return () => clearInterval(interval)
  }, [mousePosition.x, mousePosition.y])

  // Magnetic effect for hoverable elements
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      const magneticElement = target.closest('[data-magnetic]')
      
      if (magneticElement && variant === "magnetic") {
        const rect = magneticElement.getBoundingClientRect()
        const centerX = rect.left + rect.width / 2
        const centerY = rect.top + rect.height / 2
        const distance = Math.sqrt(
          Math.pow(e.clientX - centerX, 2) + Math.pow(e.clientY - centerY, 2)
        )
        
        if (distance < 100) {
          const strength = (100 - distance) / 100
          magneticX.set((e.clientX - centerX) * strength * 0.3)
          magneticY.set((e.clientY - centerY) * strength * 0.3)
          setIsHovering(true)
        } else {
          magneticX.set(0)
          magneticY.set(0)
          setIsHovering(false)
        }
      } else {
        magneticX.set(0)
        magneticY.set(0)
        setIsHovering(false)
      }
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [variant, magneticX, magneticY])

  const variants = {
    default: {
      scale: 1,
      backgroundColor: "rgba(255, 0, 0, 0.1)",
      border: "2px solid #ff0000",
      width: 32,
      height: 32,
    },
    link: {
      scale: 1.5,
      backgroundColor: "rgba(255, 0, 0, 0.2)",
      border: "2px solid #ff0000",
      width: 48,
      height: 48,
    },
    magnetic: {
      scale: isHovering ? 2 : 1,
      backgroundColor: isHovering ? "rgba(255, 0, 0, 0.3)" : "rgba(255, 0, 0, 0.1)",
      border: "2px solid #ff0000",
      width: isHovering ? 64 : 32,
      height: isHovering ? 64 : 32,
    },
    text: {
      scale: 0.5,
      backgroundColor: "rgba(255, 0, 0, 0.8)",
      border: "none",
      width: 8,
      height: 8,
    }
  }

  return (
    <>
      {/* Trail effect */}
      <AnimatePresence>
        {trail.map((point, index) => (
          <motion.div
            key={point.id}
            className="fixed top-0 left-0 rounded-full pointer-events-none z-40 bg-red-500/20"
            style={{
              x: point.x - 4,
              y: point.y - 4,
              width: 8,
              height: 8,
            }}
            initial={{ opacity: 0.8, scale: 1 }}
            animate={{ 
              opacity: 0.8 - (index * 0.1), 
              scale: 1 - (index * 0.1) 
            }}
            exit={{ opacity: 0, scale: 0 }}
            transition={{ duration: 0.3 }}
          />
        ))}
      </AnimatePresence>

      {/* Main cursor */}
      <motion.div
        className="fixed top-0 left-0 rounded-full pointer-events-none z-50 mix-blend-difference"
        style={{
          x: cursorX,
          y: cursorY,
          translateX: "-50%",
          translateY: "-50%",
          opacity: isVisible ? 1 : 0,
        }}
        animate={variants[variant]}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
      />

      {/* Magnetic cursor overlay */}
      {variant === "magnetic" && (
        <motion.div
          className="fixed top-0 left-0 rounded-full pointer-events-none z-49 bg-red-500/10 border border-red-500/30"
          style={{
            x: magneticSpringX,
            y: magneticSpringY,
            translateX: "-50%",
            translateY: "-50%",
            width: 100,
            height: 100,
            opacity: isHovering ? 0.5 : 0,
          }}
          transition={{ type: "spring", stiffness: 200, damping: 20 }}
        />
      )}

      {/* Center dot */}
      <motion.div
        className="fixed top-0 left-0 rounded-full pointer-events-none z-51 bg-red-600"
        style={{
          x: cursorX,
          y: cursorY,
          translateX: "-50%",
          translateY: "-50%",
          width: 4,
          height: 4,
          opacity: isVisible ? 1 : 0,
        }}
      />
    </>
  )
}
        style={{
          height: 8,
          width: 8,
          x: mousePosition.x - 4,
          y: mousePosition.y - 4,
          opacity: isVisible ? 1 : 0,
        }}
        transition={{ type: "spring", stiffness: 1000, damping: 28, mass: 0.1 }}
      />
    </>
  )
}
