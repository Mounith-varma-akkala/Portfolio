# 🚀 Peak Portfolio - Mounith Varma Akkala

A cutting-edge portfolio website featuring advanced Framer Motion animations, WebGL Aurora effects, and peak design aesthetics.

## ✨ Features

### 🌌 Aurora Background Effect
- **WebGL Shader Animation**: Real-time aurora borealis effect using OGL
- **Dynamic Color Gradients**: Customizable color stops with smooth transitions
- **Noise-Based Movement**: Perlin noise for organic, flowing motion
- **Performance Optimized**: GPU-accelerated rendering with transparent blending

### 🎨 Advanced Animations
- **Magnetic Cursor**: Custom cursor with trail effects and magnetic interactions
- **Text Reveal Animations**: Word-by-word and character-by-character reveals
- **3D Project Cards**: Interactive cards with perspective transforms
- **Scroll-Triggered Parallax**: Advanced scroll physics and velocity-based effects
- **Morphing Background Elements**: Dynamic shapes with continuous animations
- **Velocity-Based Skewing**: Elements respond to scroll velocity

### 🎯 Interactive Elements
- **Magnetic Elements**: Buttons and cards with magnetic hover effects
- **Gesture-Based Interactions**: Drag and hover responses
- **Advanced Hover States**: Multi-layer hover effects with spring physics
- **Floating Particles**: Animated background particles
- **Shine Effects**: Dynamic light reflections on cards

### 🎪 Visual Effects
- **Gradient Text Animations**: Animated color-shifting text
- **Backdrop Blur**: Enhanced glass morphism effects
- **Glow Effects**: Dynamic shadow and glow animations
- **Staggered Animations**: Coordinated entrance animations
- **Morphing Shapes**: Geometric elements with shape transitions

## 🛠️ Tech Stack

- **Next.js 15** - React framework
- **Framer Motion 12** - Advanced animations
- **OGL** - WebGL library for Aurora effect
- **TypeScript** - Type safety
- **Tailwind CSS 4** - Styling
- **shadcn/ui** - UI components
- **Lucide React** - Icons

## 🌟 Aurora Effect Details

The Aurora component uses WebGL shaders to create a realistic aurora borealis effect:

```tsx
<Aurora
  colorStops={["#ff0000", "#ff6b6b", "#ffaa00"]}
  blend={0.2}
  amplitude={0.8}
  speed={0.3}
/>
```

**Shader Features:**
- **Vertex Shader**: Simple fullscreen triangle rendering
- **Fragment Shader**: Complex noise-based aurora simulation
- **Color Interpolation**: Smooth gradient transitions between color stops
- **Noise Functions**: Simplex noise for organic movement patterns
- **Alpha Blending**: Transparent overlay with proper compositing

## 🎮 Animation Techniques Used

1. **Spring Physics**: Natural motion with stiffness and damping
2. **Scroll Transforms**: useTransform for scroll-linked animations
3. **Velocity Tracking**: useVelocity for speed-based effects
4. **Intersection Observer**: Optimized scroll triggers
5. **Layout Animations**: Smooth layout shifts
6. **Gesture Recognition**: Mouse and touch interactions
7. **3D Transforms**: Perspective and rotation effects
8. **WebGL Rendering**: GPU-accelerated background effects

## 🚀 Getting Started

```bash
# Install dependencies
npm install --legacy-peer-deps

# Start development server
npm run dev

# Open http://localhost:3000
```

## 📱 Sections

- **Hero**: Animated name reveal with Aurora background and scattered elements
- **Projects**: 3D project cards with hover effects over Aurora
- **Design**: Portfolio showcase with image animations
- **Work**: Current role with floating tool animations
- **Connect**: Social links with magnetic effects

## 🎨 Design Philosophy

This portfolio follows a **design-first approach** where every animation serves a purpose:
- Enhances user experience without overwhelming
- Guides attention to important content
- Creates memorable interactions with Aurora backdrop
- Maintains performance with optimized animations and WebGL rendering

## 🔧 Performance Optimizations

- **Viewport-based animations**: Only animate when visible
- **Spring physics**: Smooth, natural motion
- **Optimized transforms**: GPU-accelerated animations
- **WebGL rendering**: Hardware-accelerated Aurora effect
- **Reduced motion support**: Respects user preferences
- **Efficient re-renders**: Minimal React re-renders
- **Shader optimization**: Efficient fragment shader calculations

## 🌈 Aurora Customization

The Aurora effect can be customized with various parameters:

- **colorStops**: Array of hex colors for gradient
- **amplitude**: Wave height intensity (0-2)
- **blend**: Alpha blending factor (0-1)
- **speed**: Animation speed multiplier (0-2)

---

Built with ❤️, peak animations, and stunning Aurora effects by Mounith Varma Akkala