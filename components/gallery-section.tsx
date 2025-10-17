"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { X, ZoomIn, ArrowRight } from "lucide-react"
import { ScrollAnimation, ScaleIn } from "@/components/scroll-animation"
import Link from "next/link"

export function GallerySection() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null)

  const galleryImages = [
    {
      src: "/elegant-wedding-mandap-decoration-with-flowers.jpg",
      alt: "Wedding Mandap Decoration",
      category: "Wedding",
    },
    {
      src: "/corporate-event-stage-setup-with-lighting.jpg",
      alt: "Corporate Event Setup",
      category: "Corporate",
    },
    {
      src: "/birthday-party-balloon-decoration-colorful.jpg",
      alt: "Birthday Party Decoration",
      category: "Celebration",
    },
    {
      src: "/haldi-ceremony-decoration-with-marigold-flowers.jpg",
      alt: "Haldi Ceremony Decoration",
      category: "Wedding",
    },
    {
      src: "/conference-hall-setup-with-modern-lighting.jpg",
      alt: "Conference Setup",
      category: "Corporate",
    },
    {
      src: "/baby-shower-decoration-with-pastel-colors.jpg",
      alt: "Baby Shower Decoration",
      category: "Celebration",
    },
    {
      src: "/engagement-stage-decoration-with-roses.jpg",
      alt: "Engagement Stage",
      category: "Wedding",
    },
    {
      src: "/musical-event-stage-with-colorful-lights.jpg",
      alt: "Musical Event Stage",
      category: "Celebration",
    },
  ]

  return (
    <section id="gallery" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <ScrollAnimation className="text-center mb-16">
            <h2 className="font-serif text-3xl md:text-5xl font-bold text-foreground mb-6 text-balance">
              Featured Events
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto text-pretty">
              Explore our portfolio of beautifully crafted events that showcase our commitment to excellence and
              attention to detail.
            </p>
          </ScrollAnimation>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {galleryImages.map((image, index) => (
              <ScaleIn key={index} delay={index * 0.1}>
                <Card
                  className="group overflow-hidden cursor-pointer hover:shadow-2xl transition-all duration-300 border border-primary/20 hover:border-primary/60 hover:scale-105"
                  onClick={() => setSelectedImage(index)}
                >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={image.src || "/placeholder.svg"}
                    alt={image.alt}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-300 flex items-center justify-center">
                    <ZoomIn className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4">
                    <div className="text-white">
                      <div className="text-sm font-medium">{image.category}</div>
                      <div className="text-xs opacity-90">{image.alt}</div>
                    </div>
                  </div>
                </div>
                </Card>
              </ScaleIn>
            ))}
          </div>

          {/* View More Button */}
          <ScrollAnimation className="text-center mt-12" delay={0.4}>
            <Link href="/gallery">
              <Button
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90 premium-glow shadow-xl hover:scale-105 transition-all duration-300"
              >
                View Full Gallery
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
          </ScrollAnimation>

          {/* Lightbox */}
          {selectedImage !== null && (
            <div className="fixed inset-0 bg-black/95 backdrop-blur-sm z-50 flex items-center justify-center p-4">
              <div className="relative max-w-4xl max-h-full">
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute -top-12 right-0 text-white hover:bg-primary/30 hover:text-primary border border-primary/30 hover:border-primary transition-all duration-300"
                  onClick={() => setSelectedImage(null)}
                >
                  <X className="w-6 h-6" />
                </Button>
                <img
                  src={galleryImages[selectedImage].src || "/placeholder.svg"}
                  alt={galleryImages[selectedImage].alt}
                  className="max-w-full max-h-full object-contain rounded-lg"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-6 rounded-b-lg">
                  <div className="text-white text-center">
                    <div className="text-lg font-medium">{galleryImages[selectedImage].category}</div>
                    <div className="text-sm opacity-90">{galleryImages[selectedImage].alt}</div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
