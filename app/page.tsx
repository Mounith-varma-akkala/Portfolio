"use client"

import { useState, useEffect, useRef } from "react"
import { motion, AnimatePresence, useScroll, useTransform, useSpring, useMotionValue, useVelocity, useInView } from "framer-motion"
import { useMousePosition } from "@/hooks/use-mouse-position"
import Image from "next/image"
import Link from "next/link"
import { cn } from "@/lib/utils"
import { Menu, X, ArrowRight, ExternalLink, Github, Instagram, Linkedin, Download, Award } from 'lucide-react'
import { Cursor } from "@/components/cursor"
import { TextReveal, CharReveal, LineReveal } from "@/components/text-reveal"
import { MagneticElement } from "@/components/magnetic-element"
import { ProjectCard } from "@/components/project-card"
import Aurora from "@/components/Aurora"

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState("home")
  const [cursorVariant, setCursorVariant] = useState("default")
  const [isLoaded, setIsLoaded] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const mousePosition = useMousePosition()
  const { scrollY, scrollYProgress } = useScroll()
  
  // Advanced scroll physics
  const smoothScrollY = useSpring(scrollY, { stiffness: 100, damping: 30, mass: 0.8 })
  const scrollVelocity = useVelocity(scrollY)
  const smoothVelocity = useSpring(scrollVelocity, { stiffness: 300, damping: 40 })
  
  // Parallax transforms
  const heroY = useTransform(smoothScrollY, [0, 1000], [0, -200])
  const heroScale = useTransform(scrollYProgress, [0, 0.3], [1, 0.8])
  const heroOpacity = useTransform(scrollYProgress, [0, 0.4], [1, 0])
  
  // Background morphing
  const backgroundY = useTransform(smoothScrollY, [0, 2000], [0, -400])
  const backgroundRotate = useTransform(smoothScrollY, [0, 2000], [0, 360])
  
  // Velocity-based effects
  const velocityFactor = useTransform(smoothVelocity, [-1000, 1000], [0.5, 2])
  const skewY = useTransform(smoothVelocity, [-1000, 1000], [-5, 5])

  // Handle initial load animation
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoaded(true)
    }, 500)

    return () => clearTimeout(timer)
  }, [])

  // Handle cursor hover states
  const handleLinkHover = () => setCursorVariant("link")
  const handleLinkLeave = () => setCursorVariant("default")

  // Handle section detection
  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "projects", "design", "work", "connect"]
      const currentSection = sections.find((section) => {
        const element = document.getElementById(section)
        if (!element) return false

        const rect = element.getBoundingClientRect()
        return rect.top <= 100 && rect.bottom >= 100
      })

      if (currentSection) {
        setActiveSection(currentSection)
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <>
      <Cursor variant={cursorVariant} />

      {/* Initial loader */}
      <AnimatePresence>
        {!isLoaded && (
          <motion.div
            className="fixed inset-0 bg-background z-50 flex items-center justify-center"
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.2 }}
              transition={{ duration: 0.5 }}
              className="text-[200px] font-black text-primary"
            >
              M
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main content */}
      <div className="relative bg-background min-h-screen overflow-hidden" ref={containerRef}>
        {/* Aurora Background Effect */}
        <div className="fixed inset-0 w-full h-full pointer-events-none z-0">
          <Aurora
            colorStops={["#ff0000", "#ff6b6b", "#ffaa00"]}
            blend={0.2}
            amplitude={0.8}
            speed={0.3}
          />
        </div>

        {/* Gradient overlay for better text readability */}
        <div className="fixed inset-0 bg-gradient-to-b from-white/90 via-white/70 to-white/90 pointer-events-none z-1" />
        {/* Navigation */}
        <header className="fixed top-0 left-0 right-0 z-50 mix-blend-difference">
          <div className="container mx-auto px-4 py-6 flex justify-between items-center">
            <Link
              href="/"
              className="text-white font-bold text-2xl hover:text-primary transition-colors"
              onMouseEnter={handleLinkHover}
              onMouseLeave={handleLinkLeave}
            >
              Me!
            </Link>

            <div className="hidden md:flex items-center gap-8">
              {["Projects?", "Design?", "Work?", "Connect?"].map((item) => (
                <Link
                  key={item}
                  href={`#${item.toLowerCase().replace("?", "")}`}
                  className={cn(
                    "text-white hover:text-primary hover:opacity-70 transition-all",
                    activeSection === item.toLowerCase().replace("?", "") && "font-bold text-primary",
                  )}
                  onMouseEnter={handleLinkHover}
                  onMouseLeave={handleLinkLeave}
                >
                  {item}
                </Link>
              ))}
            </div>

            <button
              className="md:hidden text-white"
              onClick={() => setIsMenuOpen(true)}
              onMouseEnter={handleLinkHover}
              onMouseLeave={handleLinkLeave}
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </header>

        {/* Mobile menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
              className="fixed inset-0 bg-black z-60 p-6 flex flex-col"
            >
              <div className="flex justify-end">
                <button
                  className="text-white"
                  onClick={() => setIsMenuOpen(false)}
                  onMouseEnter={handleLinkHover}
                  onMouseLeave={handleLinkLeave}
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="flex flex-col items-center justify-center flex-1 gap-8">
                {["Projects?", "Design?", "Work?", "Connect?"].map((item) => (
                  <Link
                    key={item}
                    href={`#${item.toLowerCase().replace("?", "")}`}
                    className="text-white text-3xl font-bold hover:text-primary transition-colors"
                    onClick={() => setIsMenuOpen(false)}
                    onMouseEnter={handleLinkHover}
                    onMouseLeave={handleLinkLeave}
                  >
                    {item}
                  </Link>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Hero section with advanced animations */}
        <motion.section 
          id="home" 
          className="min-h-screen relative flex items-center justify-center overflow-hidden z-10"
          style={{
            y: heroY,
            scale: heroScale,
            opacity: heroOpacity,
          }}
        >
          {/* Enhanced background elements that work with Aurora */}
          <motion.div
            className="absolute inset-0 z-0"
            style={{
              y: backgroundY,
              rotate: backgroundRotate,
            }}
          >
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-red-500/5 to-yellow-500/5 rounded-full blur-3xl" />
            <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gradient-to-l from-blue-500/5 to-red-500/5 rounded-full blur-3xl" />
          </motion.div>

          {/* Scattered elements with enhanced visibility */}
          <ScatteredElements />

          {/* Main content with enhanced contrast */}
          <div className="container mx-auto px-4 text-center relative z-20">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 1 }}
              className="mb-8"
            >
              {/* Animated name with enhanced visibility */}
              <motion.div
                className="relative"
                style={{ skewY }}
              >
                <TextReveal 
                  className="text-6xl md:text-8xl lg:text-9xl font-black leading-none text-black drop-shadow-lg"
                  delay={1.2}
                  staggerDelay={0.1}
                >
                  Mounith Varma
                </TextReveal>
                
                <CharReveal
                  className="text-6xl md:text-8xl lg:text-9xl font-black leading-none text-red-500 absolute top-0 left-0 opacity-30 drop-shadow-lg"
                  delay={1.5}
                  staggerDelay={0.05}
                >
                  Mounith Varma
                </CharReveal>
              </motion.div>

              <LineReveal 
                className="text-6xl md:text-8xl lg:text-9xl font-black leading-none mt-4 text-red-500 drop-shadow-lg"
                delay={1.8}
              >
                Akkala
              </LineReveal>
            </motion.div>

            {/* Enhanced subtitle with better contrast */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2.2, duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
              className="max-w-2xl mx-auto mb-12"
            >
              <p className="text-lg md:text-xl text-black/80 leading-relaxed bg-white/20 backdrop-blur-sm rounded-2xl p-6 border border-white/30">
                Graphic Designer & Creative Developer crafting{" "}
                <motion.span
                  className="text-red-600 font-semibold"
                  animate={{ 
                    textShadow: [
                      "0 0 0px rgba(255,0,0,0)",
                      "0 0 20px rgba(255,0,0,0.5)",
                      "0 0 0px rgba(255,0,0,0)"
                    ]
                  }}
                  transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
                >
                  peak experiences
                </motion.span>{" "}
                through design-first development
              </p>
            </motion.div>

            {/* Enhanced CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2.6, duration: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              <MagneticElement className="group">
                <Link
                  href="#projects"
                  className="px-8 py-4 bg-red-500 text-white rounded-full font-semibold hover:bg-red-600 transition-all duration-300 flex items-center gap-2 group-hover:shadow-2xl group-hover:shadow-red-500/25 backdrop-blur-sm border border-red-500/20"
                  onMouseEnter={() => setCursorVariant("magnetic")}
                  onMouseLeave={() => setCursorVariant("default")}
                >
                  View My Work
                  <motion.div
                    animate={{ x: [0, 5, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    <ArrowRight className="w-5 h-5" />
                  </motion.div>
                </Link>
              </MagneticElement>

              <MagneticElement className="group">
                <Link
                  href="#connect"
                  className="px-8 py-4 border-2 border-red-500 text-red-500 rounded-full font-semibold hover:bg-red-500 hover:text-white transition-all duration-300 group-hover:shadow-2xl group-hover:shadow-red-500/25 backdrop-blur-sm bg-white/10"
                  onMouseEnter={() => setCursorVariant("magnetic")}
                  onMouseLeave={() => setCursorVariant("default")}
                >
                  Let's Connect
                </Link>
              </MagneticElement>
            </motion.div>
          </div>

          {/* Enhanced scroll indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 3, duration: 1 }}
            className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center z-20"
          >
            <motion.p 
              className="text-sm mb-4 text-black/70 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full"
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              Scroll to explore
            </motion.p>
            <motion.div 
              animate={{ 
                y: [0, 15, 0],
                scale: [1, 1.1, 1]
              }} 
              transition={{ 
                repeat: Infinity, 
                duration: 2,
                ease: "easeInOut"
              }}
              className="relative"
            >
              <ArrowRight className="w-6 h-6 transform rotate-90 text-red-500 drop-shadow-lg" />
              <motion.div
                className="absolute inset-0 border-2 border-red-500 rounded-full"
                animate={{
                  scale: [1, 2, 1],
                  opacity: [1, 0, 1]
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeOut"
                }}
              />
            </motion.div>
          </motion.div>
        </motion.section>

        {/* Projects section with enhanced animations */}
        <motion.section 
          id="projects" 
          className="min-h-screen relative py-24 overflow-hidden z-10"
          style={{
            background: "linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,0,0,0.05) 100%)"
          }}
        >
          {/* Enhanced animated background elements */}
          <motion.div
            className="absolute top-20 left-20 w-32 h-32 bg-red-500/5 rounded-full blur-xl"
            animate={{
              scale: [1, 1.2, 1],
              rotate: [0, 180, 360],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "linear"
            }}
          />
          <motion.div
            className="absolute bottom-20 right-20 w-48 h-48 border-2 border-red-500/10 rounded-lg"
            animate={{
              rotate: [0, -180, -360],
              scale: [1, 0.8, 1],
            }}
            transition={{
              duration: 15,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />

          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-6xl mx-auto">
              {/* Enhanced section title with better contrast */}
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="mb-16"
              >
                <TextReveal
                  className="text-5xl md:text-7xl font-bold mb-8 relative text-black drop-shadow-lg"
                  delay={0.2}
                  staggerDelay={0.1}
                >
                  Projects?
                </TextReveal>
                
                <motion.div
                  className="absolute -left-12 top-0 text-9xl opacity-10 text-red-500 drop-shadow-lg"
                  animate={{
                    rotate: [0, 5, -5, 0],
                    scale: [1, 1.1, 1],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  P
                </motion.div>
              </motion.div>

              <LineReveal
                className="text-lg md:text-xl mb-16 max-w-3xl text-black/80 bg-white/20 backdrop-blur-sm rounded-2xl p-6 border border-white/30"
                delay={0.6}
              >
                These projects are vibe coded with design imagined in Figma. Each project combines thoughtful design principles with functional development, creating cohesive digital experiences.
              </LineReveal>

              {/* Enhanced project grid */}
              <motion.div 
                className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.8, duration: 0.6 }}
              >
                {[
                  {
                    name: "Rearrare",
                    url: "rearrare.vercel.app",
                    description: "Modern e-commerce platform with intuitive design and seamless user experience",
                    tools: ["figma", "css3", "react"],
                    category: "E-commerce",
                  },
                  {
                    name: "SkillQuest95",
                    url: "skillquest95.vercel.app",
                    description: "Interactive learning platform with engaging visual design",
                    tools: ["figma", "react", "nodejs"],
                    category: "Education",
                  },
                  {
                    name: "TEDx Web Design",
                    url: "tedx-web-design.vercel.app",
                    description: "Event website with artistic layout and dynamic animations",
                    tools: ["figma", "css3", "react"],
                    category: "Event",
                  },
                  {
                    name: "CloseIn",
                    url: "closein.vercel.app",
                    description: "Social networking platform for local communities",
                    tools: ["figma", "react", "nodejs"],
                    category: "Social",
                  },
                  {
                    name: "Animaker22",
                    url: "animaker22.vercel.app",
                    description: "Creative animation tool with thoughtful UI design",
                    tools: ["figma", "css3", "react"],
                    category: "Creative Tool",
                  },
                  {
                    name: "GrooveFitness",
                    url: "groovefitness.in",
                    description: "Fitness platform with modern design and UX focus",
                    tools: ["figma", "react", "nodejs"],
                    category: "Health & Fitness",
                  },
                ].map((project, index) => (
                  <ProjectCard key={index} project={project} index={index} />
                ))}
              </motion.div>

              {/* Enhanced design philosophy section */}
              <motion.div
                initial={{ opacity: 0, y: 50, rotateX: -15 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 1.2, duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
                className="mt-20 text-center perspective-1000"
              >
                <MagneticElement className="group">
                  <div className="bg-gradient-to-br from-white/20 via-red-500/10 to-white/20 backdrop-blur-sm border border-red-500/20 rounded-2xl p-8 hover:border-red-500 transition-all duration-500 group-hover:shadow-2xl group-hover:shadow-red-500/20">
                    <motion.h3 
                      className="text-3xl font-bold mb-6 text-black drop-shadow-lg"
                      animate={{
                        backgroundImage: [
                          "linear-gradient(45deg, #000000, #ff0000)",
                          "linear-gradient(45deg, #ff0000, #000000)",
                          "linear-gradient(45deg, #000000, #ff0000)"
                        ]
                      }}
                      transition={{ duration: 3, repeat: Infinity }}
                      style={{
                        backgroundClip: "text",
                        WebkitBackgroundClip: "text",
                        color: "transparent"
                      }}
                    >
                      Design-First Approach
                    </motion.h3>
                    <p className="text-lg text-black/80 max-w-2xl mx-auto leading-relaxed">
                      Every project begins with careful design thinking in Figma, ensuring that aesthetics and functionality work in perfect harmony.
                    </p>
                  </div>
                </MagneticElement>
              </motion.div>
            </div>
          </div>
        </motion.section>

        {/* Design section */}
        <section id="design" className="min-h-screen relative py-24 bg-black text-white">
          <div className="container mx-auto px-4 relative z-10">
            <motion.h2
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-5xl md:text-7xl font-bold mb-16 relative"
            >
              <span className="text-primary absolute -left-12 top-0 text-9xl opacity-20">D</span>
              Design?
            </motion.h2>

            <div className="max-w-6xl mx-auto">
              {/* Design Philosophy */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="mb-20"
              >
                <div className="grid md:grid-cols-2 gap-12 items-center">
                  <div>
                    <h3 className="text-3xl font-bold mb-6">My Design Philosophy</h3>
                    <p className="text-lg leading-relaxed text-gray-300">
                      Design, for me, is more than just visuals — it's a way to express emotions, tell stories, and
                      create experiences. I'm drawn to how colors, typography, and layout can influence perception and
                      bring a concept to life. My interest lies in capturing the mood and theme of an idea through
                      thoughtful design choices, paying attention to even the smallest details that make a big impact.
                      I'm constantly learning and exploring how design can connect, inspire, and communicate with people
                      on a deeper level.
                    </p>
                  </div>

                  <div className="relative">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="aspect-square bg-primary"></div>
                      <div className="aspect-square bg-white"></div>
                      <div className="aspect-square bg-yellow-400"></div>
                      <div className="aspect-square bg-white"></div>
                    </div>
                    <div className="absolute -bottom-6 -right-6 bg-white text-black p-4 w-32 h-32 flex items-center justify-center">
                      <div className="text-center">
                        <p className="text-lg font-bold">Creative</p>
                        <p className="text-sm">Design</p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Canva Certificate Section */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="mb-20"
              >
                <div className="bg-white/5 backdrop-blur-sm border border-primary/20 rounded-xl p-8 hover:border-primary transition-colors">
                  <div className="grid md:grid-cols-2 gap-8 items-center">
                    <div>
                      <div className="flex items-center gap-4 mb-4">
                        <Award className="w-8 h-8 text-primary" />
                        <h3 className="text-2xl font-bold">Canva Design School</h3>
                      </div>
                      <p className="text-lg text-gray-300 mb-6">
                        Certified in graphic design principles, color theory, typography, and visual communication
                        through Canva Design School's comprehensive program.
                      </p>
                      <div className="flex gap-4">
                        <button
                          className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-3 rounded-lg transition-colors"
                          onMouseEnter={handleLinkHover}
                          onMouseLeave={handleLinkLeave}
                        >
                          <Download className="w-4 h-4" />
                          Download Certificate
                        </button>
                        <div className="flex items-center gap-2 bg-white/10 px-6 py-3 rounded-lg">
                          <Image src="/canva-badge.png" alt="Canva Badge" width={32} height={32} className="rounded" />
                          <span>Verified Badge</span>
                        </div>
                      </div>
                    </div>

                    <div className="relative">
                      <div className="space-y-4">
                        <div className="aspect-[4/3] bg-background rounded-xl p-4 flex items-center justify-center">
                          <div className="text-center text-foreground">
                            <h4 className="text-2xl font-bold mb-2">CERTIFICATE OF COMPLETION</h4>
                            <h3 className="text-3xl font-bold mb-4">Graphic Design Essentials</h3>
                            <p className="text-xl font-semibold mb-4">Mounith Varma Akkala</p>
                            <p className="text-sm mb-4">
                              The certificate holder has completed the Graphic Design Essentials course, which is the
                              equivalent to 45 minutes of training.
                            </p>
                            <div className="flex justify-between text-sm">
                              <div>
                                <p className="font-bold">Issue Date</p>
                                <p>August 4, 2025</p>
                              </div>
                              <div>
                                <p className="font-bold">Credential ID</p>
                                <p>37c14b</p>
                              </div>
                            </div>
                            <p className="text-sm mt-4 font-bold">Presented by Canva</p>
                          </div>
                        </div>

                        <div className="flex justify-center">
                          <Image
                            src="/canva-badge.png"
                            alt="Canva Graphic Design 101 Badge"
                            width={150}
                            height={150}
                            className="rounded-2xl"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Design Portfolio - Image Grid */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                <h3 className="text-3xl font-bold mb-8">Design Portfolio</h3>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {[
                    { src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/poster-5.png-phLfd5957BMq0riHW717Y02DdTPh5y.jpeg", title: "Poster Design 1", category: "Digital Art" },
                    { src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/poster-2.png-XOlc3wfxXiDNif2ALgdT7zY3iK9MWf.jpeg", title: "Formula 1 Poster", category: "Sports Design" },
                    { src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/poster-3.png-NEzS95pUOHboTU5bmlyOWQfRYPDY7A.jpeg", title: "Anime Poster", category: "Pop Culture" },
                    { src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/poster-d4ICunLbuEY8t6iFaSU4LC5qFjMT3F.png", title: "Minimalist Design", category: "Art Direction" },
                    { src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/poster-6-Rhfd3jLGA1DvZGwE3Zns5lpxG5GTD8.png", title: "Luxury Poster", category: "Premium Design" },
                    { src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/poster-1.png-sWwmId8Xo6N8QEyOQqKE4TDAW8zQxJ.jpeg", title: "F1 Champion", category: "Sports Design" },
                  ].map((design, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.1 * index, duration: 0.6 }}
                      className="group relative overflow-hidden rounded-xl bg-white/5 border border-primary/20 hover:border-primary transition-all duration-300"
                      onMouseEnter={handleLinkHover}
                      onMouseLeave={handleLinkLeave}
                    >
                      <div className="relative aspect-[3/4] overflow-hidden">
                        <Image
                          src={design.src || "/placeholder.svg"}
                          alt={design.title}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                          <h4 className="text-xl font-bold text-white mb-2">{design.title}</h4>
                          <span className="text-sm text-primary font-medium">{design.category}</span>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>

          {/* Background elements */}
          <div className="absolute top-20 right-10 w-20 h-20 bg-primary"></div>
          <div className="absolute bottom-20 left-10 w-40 h-40 border-2 border-primary"></div>
        </section>

        {/* Work section */}
        <section id="work" className="min-h-screen relative py-24">
          <div className="container mx-auto px-4 relative z-10">
            <motion.h2
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-5xl md:text-7xl font-bold mb-16 relative"
            >
              <span className="text-primary absolute -left-12 top-0 text-9xl opacity-20">W</span>
              Work?
            </motion.h2>

            <div className="max-w-4xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="grid md:grid-cols-2 gap-12 items-center"
              >
                <div>
                  <h3 className="text-3xl font-bold mb-6">Graphic Designer</h3>
                  <p className="text-lg leading-relaxed mb-6 font-medium text-primary">
                    Centre for Innovation and Entrepreneurship (CIE)
                    <br />
                    <span className="text-foreground text-base">MLRIT</span>
                  </p>
                  <p className="text-lg leading-relaxed mb-6">
                    I work as a Graphic Designer at CIE MLRIT, where I create compelling visual designs and brand identities. My role involves transforming concepts into beautiful, functional designs using industry-standard tools.
                  </p>
                  <p className="text-lg leading-relaxed mb-8">
                    I specialize in designing eye-catching graphics, posters, and visual content that tells stories and engages audiences across multiple mediums.
                  </p>

                  <div className="space-y-4 mb-8">
                    <div className="flex items-center">
                      <div className="w-4 h-4 bg-primary mr-3"></div>
                      <p>Figma - Design & Prototyping</p>
                    </div>
                    <div className="flex items-center">
                      <div className="w-4 h-4 bg-primary mr-3"></div>
                      <p>Adobe Photoshop - Photo Editing</p>
                    </div>
                    <div className="flex items-center">
                      <div className="w-4 h-4 bg-primary mr-3"></div>
                      <p>Canva - Quick Design Solutions</p>
                    </div>
                    <div className="flex items-center">
                      <div className="w-4 h-4 bg-primary mr-3"></div>
                      <p>Premiere Pro - Video Editing</p>
                    </div>
                  </div>

                  <h4 className="text-xl font-bold mb-4">Design Tools & Skills</h4>
                  <div className="flex flex-wrap gap-3">
                    {["Figma", "Photoshop", "Canva", "Premiere Pro"].map((tool) => (
                      <div
                        key={tool}
                        className="bg-primary/10 border border-primary/30 rounded-lg px-4 py-2 text-sm font-medium hover:bg-primary/20 transition-colors"
                      >
                        {tool}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="relative">
                  <motion.div
                    initial={{ y: 0 }}
                    animate={{ y: [-10, 10, -10] }}
                    transition={{ repeat: Number.POSITIVE_INFINITY, duration: 6 }}
                    className="grid grid-cols-2 gap-4"
                  >
                    <div className="aspect-square bg-gradient-to-br from-primary to-primary/60 rounded-lg flex items-center justify-center hover:shadow-2xl transition-shadow">
                      <span className="text-4xl font-bold text-white">FIG</span>
                    </div>
                    <div className="aspect-square bg-gradient-to-br from-blue-600 to-blue-400 rounded-lg flex items-center justify-center hover:shadow-2xl transition-shadow">
                      <span className="text-2xl font-bold text-white">PS</span>
                    </div>
                    <div className="aspect-square bg-gradient-to-br from-purple-600 to-purple-400 rounded-lg flex items-center justify-center hover:shadow-2xl transition-shadow">
                      <span className="text-2xl font-bold text-white">CVA</span>
                    </div>
                    <div className="aspect-square bg-gradient-to-br from-red-600 to-purple-600 rounded-lg flex items-center justify-center hover:shadow-2xl transition-shadow">
                      <span className="text-2xl font-bold text-white">PPro</span>
                    </div>
                  </motion.div>

                  <div className="absolute -bottom-8 -right-8 bg-black text-white p-6 w-48 h-48 flex items-center justify-center rounded-lg border-2 border-primary">
                    <div className="text-center">
                      <p className="text-2xl font-bold">CIE MLRIT</p>
                      <p className="text-sm mt-2">Graphic Designer</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Background elements */}
          <div className="absolute top-1/4 left-10 w-20 h-20 bg-primary"></div>
          <div className="absolute bottom-1/4 right-10 w-40 h-40 border-2 border-foreground"></div>
        </section>

        {/* Connect section */}
        <section id="connect" className="min-h-screen relative py-24 bg-black text-white">
          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-4xl mx-auto">
              <motion.h2
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="text-5xl md:text-7xl font-bold mb-16 relative"
              >
                <span className="text-primary absolute -left-12 top-0 text-9xl opacity-20">C</span>
                Connect?
              </motion.h2>

              <div className="grid md:grid-cols-2 gap-12 items-center">
                <motion.div
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                >
                  <h3 className="text-3xl font-bold mb-4">Let's Connect</h3>
                  <p className="text-lg leading-relaxed mb-8">
                    I'm excited about collaborating on design projects and exploring creative opportunities. Let's connect and bring ideas to life together.
                  </p>

                  <div className="space-y-6">
                    <Link
                      href="https://www.instagram.com/mounith_varma_akkala/?next=%2Fp%2FC6t7qFgNIwx%2F%3Fimg_index%3D1%26igsh%3DdDNpYnlxOWU1NjFx"
                      target="_blank"
                      className="flex items-center gap-4 p-4 border border-primary/20 rounded-lg hover:border-primary transition-colors group"
                      onMouseEnter={handleLinkHover}
                      onMouseLeave={handleLinkLeave}
                    >
                      <Instagram className="w-6 h-6 text-primary" />
                      <div>
                        <h4 className="font-bold">Instagram</h4>
                        <p className="text-gray-400">@mounith_varma_akkala</p>
                      </div>
                      <ExternalLink className="w-4 h-4 ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
                    </Link>

                    <Link
                      href="https://github.com/Mounith-varma-akkala"
                      target="_blank"
                      className="flex items-center gap-4 p-4 border border-primary/20 rounded-lg hover:border-primary transition-colors group"
                      onMouseEnter={handleLinkHover}
                      onMouseLeave={handleLinkLeave}
                    >
                      <Github className="w-6 h-6 text-primary" />
                      <div>
                        <h4 className="font-bold">GitHub</h4>
                        <p className="text-gray-400">Mounith-varma-akkala</p>
                      </div>
                      <ExternalLink className="w-4 h-4 ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
                    </Link>

                    <Link
                      href="https://www.linkedin.com/in/mounith-varma-akkala-in"
                      target="_blank"
                      className="flex items-center gap-4 p-4 border border-primary/20 rounded-lg hover:border-primary transition-colors group"
                      onMouseEnter={handleLinkHover}
                      onMouseLeave={handleLinkLeave}
                    >
                      <Linkedin className="w-6 h-6 text-primary" />
                      <div>
                        <h4 className="font-bold">LinkedIn</h4>
                        <p className="text-gray-400">mounith-varma-akkala-in</p>
                      </div>
                      <ExternalLink className="w-4 h-4 ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
                    </Link>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="relative"
                >
                  <div className="grid grid-cols-2 gap-4">
                    <div className="aspect-square bg-primary"></div>
                    <div className="aspect-square bg-white"></div>
                    <div className="aspect-square bg-white"></div>
                    <div className="aspect-square bg-yellow-400"></div>
                  </div>

                  <div className="absolute -bottom-8 -right-8 bg-white text-black p-6 w-48 h-48 flex items-center justify-center rounded-lg border-2 border-primary">
                    <div className="text-center">
                      <p className="text-2xl font-bold">Let's</p>
                      <p className="text-2xl font-bold">Connect</p>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>

          {/* Background elements */}
          <div className="absolute top-1/4 left-10 w-16 h-16 bg-primary"></div>
          <div className="absolute bottom-1/4 right-10 w-32 h-32 border-2 border-primary"></div>
        </section>

        {/* Footer */}
        <footer className="bg-black text-white py-12 border-t border-primary/20">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-3 gap-8">
              <div>
                <h3 className="text-2xl font-bold mb-4">Mounith Varma Akkala</h3>
                <p className="text-gray-400 mb-4">
                  Graphic Designer & Creative Developer specializing in design-first development with Figma, Canva, Photoshop, and Premiere Pro.
                </p>
                <p className="text-gray-400">© 2025 Mounith Varma Akkala. All rights reserved.</p>
              </div>

              <div>
                <h3 className="text-xl font-bold mb-4">Expertise</h3>
                <p className="text-gray-400 mb-2">Graphic Design</p>
                <p className="text-gray-400 mb-2">Web Design (Figma)</p>
                <p className="text-gray-400 mb-2">Photo Editing (Photoshop)</p>
                <p className="text-gray-400">Video Editing (Premiere Pro)</p>
              </div>

              <div>
                <h3 className="text-xl font-bold mb-4">Design Tools</h3>
                <div className="flex flex-wrap gap-3">
                  {["Figma", "Photoshop", "Canva", "Premiere Pro"].map((tool) => (
                    <div key={tool} className="px-3 py-1 bg-primary/20 border border-primary rounded text-sm font-medium">
                      {tool}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </>
  )
}

// Component for scattered elements in hero section with advanced physics
function ScatteredElements() {
  const { scrollY } = useScroll()
  const mousePosition = useMousePosition()
  
  const elements = [
    { top: "10%", left: "5%", width: "80px", height: "80px", bg: "bg-red-500", delay: 0.2, shape: "square" },
    { top: "15%", left: "20%", width: "40px", height: "40px", bg: "bg-black", delay: 0.3, shape: "circle" },
    { top: "30%", left: "15%", width: "60px", height: "60px", bg: "bg-red-500", delay: 0.4, shape: "triangle" },
    { top: "50%", left: "8%", width: "100px", height: "100px", bg: "bg-black", delay: 0.5, shape: "square" },
    { top: "70%", left: "12%", width: "50px", height: "50px", bg: "bg-red-500", delay: 0.6, shape: "circle" },
    { top: "85%", left: "5%", width: "70px", height: "70px", bg: "bg-black", delay: 0.7, shape: "square" },
    { top: "5%", right: "10%", width: "60px", height: "60px", bg: "bg-black", delay: 0.8, shape: "circle" },
    { top: "25%", right: "5%", width: "90px", height: "90px", bg: "bg-red-500", delay: 0.9, shape: "square" },
    { top: "45%", right: "15%", width: "40px", height: "40px", bg: "bg-black", delay: 1.0, shape: "triangle" },
    { top: "65%", right: "8%", width: "70px", height: "70px", bg: "bg-red-500", delay: 1.1, shape: "circle" },
    { top: "85%", right: "15%", width: "50px", height: "50px", bg: "bg-black", delay: 1.2, shape: "square" },
    { top: "20%", left: "40%", width: "30px", height: "30px", bg: "bg-yellow-400", delay: 1.3, shape: "circle" },
    { top: "60%", left: "35%", width: "25px", height: "25px", bg: "bg-yellow-400", delay: 1.4, shape: "triangle" },
    { top: "30%", right: "30%", width: "35px", height: "35px", bg: "bg-yellow-400", delay: 1.5, shape: "circle" },
    { top: "75%", right: "40%", width: "20px", height: "20px", bg: "bg-yellow-400", delay: 1.6, shape: "square" },
  ]

  return (
    <div className="absolute inset-0 overflow-hidden">
      {elements.map((el, i) => {
        // Parallax effect based on scroll
        const yOffset = useTransform(scrollY, [0, 1000], [0, -100 - (i * 10)])
        const rotation = useTransform(scrollY, [0, 1000], [0, 360 + (i * 45)])
        
        // Mouse interaction effect
        const distance = Math.sqrt(
          Math.pow(mousePosition.x - (window.innerWidth * (el.left ? parseFloat(el.left) / 100 : 1 - parseFloat(el.right || "0") / 100)), 2) +
          Math.pow(mousePosition.y - (window.innerHeight * parseFloat(el.top) / 100), 2)
        )
        
        const magneticStrength = Math.max(0, 1 - distance / 200)
        
        const getShapeStyles = (shape: string) => {
          switch (shape) {
            case "circle":
              return "rounded-full"
            case "triangle":
              return "rounded-none transform rotate-45"
            default:
              return "rounded-lg"
          }
        }

        return (
          <motion.div
            key={i}
            className={`absolute ${el.bg} ${getShapeStyles(el.shape)} backdrop-blur-sm`}
            style={{
              top: el.top,
              left: el.left,
              right: el.right,
              width: el.width,
              height: el.height,
              y: yOffset,
              rotate: rotation,
            }}
            initial={{ 
              opacity: 0, 
              scale: 0, 
              rotate: -180,
              filter: "blur(10px)"
            }}
            animate={{ 
              opacity: 0.8, 
              scale: 1, 
              rotate: 0,
              filter: "blur(0px)"
            }}
            whileHover={{
              scale: 1.2,
              rotate: 45,
              opacity: 1,
              transition: { duration: 0.3 }
            }}
            transition={{
              delay: el.delay,
              duration: 1.2,
              ease: [0.76, 0, 0.24, 1],
            }}
          >
            {/* Inner glow effect */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent rounded-inherit"
              animate={{
                opacity: [0.2, 0.5, 0.2],
              }}
              transition={{
                duration: 3 + (i * 0.5),
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
          </motion.div>
        )
      })}
    </div>
  )
}
