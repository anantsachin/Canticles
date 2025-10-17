"use client"

import { motion } from "framer-motion"
import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Play } from "lucide-react"

export function HeroSection() {
  const videos = ["/hero.mp4", "/hero2.mp4", "/hero3.mp4"]
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const id = setInterval(() => {
      setCurrent((prev) => (prev + 1) % videos.length)
    }, 10000) // change video every 10s
    return () => clearInterval(id)
  }, [])

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Video Slideshow */}
      {videos.map((src, i) => (
        <motion.video
          key={src}
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
          poster="/elegant-wedding-event-decoration-with-lights-and-f.jpg"
          style={{ willChange: "opacity" }}
          initial={{ opacity: i === current ? 1 : 0 }}
          animate={{ opacity: i === current ? 1 : 0 }}
          transition={{ duration: 1.2, ease: [0.25, 0.4, 0.25, 1] }}
        >
          <source src={src} type="video/mp4" />
        </motion.video>
      ))}

      {/* Premium Dark Overlay with Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/70 to-black/90" />
      <div className="absolute inset-0 bg-gradient-radial from-transparent via-black/50 to-black" />

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.2 }}
        className="relative z-10 text-center text-white max-w-4xl mx-auto px-4"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mb-6"
        >
          <div className="inline-flex items-center space-x-3 mb-4">
            <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center premium-glow shadow-xl">
              <span className="text-primary-foreground font-serif font-bold text-2xl">C</span>
            </div>
            <div className="text-left">
              <div className="font-serif font-bold text-2xl leading-none text-white drop-shadow-lg">Canticle</div>
              <div className="text-sm opacity-90 text-primary">The Event Company • Est. 2023</div>
            </div>
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="font-serif text-4xl md:text-6xl lg:text-7xl font-bold mb-6 text-balance"
        >
          We Create Moments That Last Forever
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-lg md:text-xl mb-8 text-pretty max-w-2xl mx-auto opacity-90"
        >
          From weddings to corporate events, we bring your celebrations to life with unmatched elegance and attention to
          detail.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <Button
            size="lg"
            className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-4 text-lg font-semibold premium-glow shadow-2xl hover:scale-105 transition-all duration-300"
          >
            Book Now
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-2 border-primary/50 text-white hover:bg-primary/20 hover:border-primary px-8 py-4 text-lg font-semibold bg-black/30 backdrop-blur-sm hover:scale-105 transition-all duration-300"
          >
            <Play className="w-5 h-5 mr-2" />
            Explore Services
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.75 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="mt-12 text-sm"
        >
          <p>Based in Gwalior • Delivering Unforgettable Experiences</p>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white animate-bounce">
        <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white rounded-full mt-2 animate-pulse" />
        </div>
      </div>
    </section>
  )
}
