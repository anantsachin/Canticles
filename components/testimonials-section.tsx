"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ScrollAnimation, FadeIn } from "@/components/scroll-animation"

export function TestimonialsSection() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0)

  const testimonials = [
    {
      name: "Priya & Arjun Sharma",
      event: "Wedding Celebration",
      rating: 5,
      text: "Canticle made our dream wedding come true! From the stunning mandap decoration to the seamless coordination, every detail was perfect. Our guests are still talking about how beautiful everything looked.",
      image: "/happy-indian-couple-wedding-photo.jpg",
    },
    {
      name: "Rajesh Kumar",
      event: "Corporate Annual Function",
      rating: 5,
      text: "Professional, creative, and reliable - Canticle exceeded our expectations for our company's annual function. The stage setup and lighting created the perfect ambiance for our 500+ guests.",
      image: "/professional-businessman-portrait.png",
    },
    {
      name: "Meera Gupta",
      event: "Baby Shower Celebration",
      rating: 5,
      text: "The team at Canticle transformed our venue into a magical wonderland for my baby shower. The attention to detail and creative decorations made it an unforgettable celebration.",
      image: "/happy-indian-woman-portrait.jpg",
    },
  ]

  const partners = [
    { name: "The Yatra Fusion", logo: "/travel-company-logo.png" },
    { name: "Change It Up", logo: "/modern-business-logo.png" },
    { name: "Maa Sharda Industries", logo: "/industrial-logo.png" },
    { name: "Luxe Ride", logo: "/luxury-transport-logo.jpg" },
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [testimonials.length])

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section id="testimonials" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Testimonials */}
          <ScrollAnimation className="text-center mb-16">
            <h2 className="font-serif text-3xl md:text-5xl font-bold text-foreground mb-6 text-balance">
              What Our Clients Say
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto text-pretty">
              Don't just take our word for it - hear from the families and businesses who trusted us to make their
              special moments unforgettable.
            </p>
          </ScrollAnimation>

          <FadeIn delay={0.2} className="relative mb-20">
            <Card className="max-w-4xl mx-auto bg-card/80 backdrop-blur-sm border border-primary/30 hover:border-primary/50 transition-colors duration-300">
              <CardContent className="p-8 md:p-12">
                <div className="text-center">
                  <Quote className="w-12 h-12 text-primary mx-auto mb-6" />
                  <div className="flex justify-center mb-4">
                    {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-primary fill-current" />
                    ))}
                  </div>
                  <blockquote className="text-lg md:text-xl text-foreground mb-8 text-pretty font-medium">
                    "{testimonials[currentTestimonial].text}"
                  </blockquote>
                  <div className="flex items-center justify-center space-x-4">
                    <img
                      src={testimonials[currentTestimonial].image || "/placeholder.svg"}
                      alt={testimonials[currentTestimonial].name}
                      className="w-16 h-16 rounded-full object-cover"
                    />
                    <div className="text-left">
                      <div className="font-semibold text-foreground">{testimonials[currentTestimonial].name}</div>
                      <div className="text-sm text-muted-foreground">{testimonials[currentTestimonial].event}</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Navigation Buttons */}
            <Button
              variant="outline"
              size="icon"
              className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-background/80 backdrop-blur-sm border-primary/30 hover:border-primary hover:bg-primary/20 transition-all duration-300"
              onClick={prevTestimonial}
            >
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-background/80 backdrop-blur-sm border-primary/30 hover:border-primary hover:bg-primary/20 transition-all duration-300"
              onClick={nextTestimonial}
            >
              <ChevronRight className="w-4 h-4" />
            </Button>

            {/* Dots Indicator */}
            <div className="flex justify-center space-x-2 mt-6">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  className={`w-3 h-3 rounded-full transition-colors duration-200 ${
                    index === currentTestimonial ? "bg-primary" : "bg-muted-foreground/30"
                  }`}
                  onClick={() => setCurrentTestimonial(index)}
                />
              ))}
            </div>
          </FadeIn>

          {/* Partners */}
          <ScrollAnimation className="text-center" delay={0.4}>
            <h3 className="font-serif text-2xl md:text-3xl font-bold text-foreground mb-8">Our Trusted Partners</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center">
              {partners.map((partner, index) => (
                <div key={index} className="flex items-center justify-center">
                  <img
                    src={partner.logo || "/placeholder.svg"}
                    alt={partner.name}
                    className="max-h-12 w-auto opacity-60 hover:opacity-100 transition-opacity duration-200 filter grayscale hover:grayscale-0"
                  />
                </div>
              ))}
            </div>
          </ScrollAnimation>
        </div>
      </div>
    </section>
  )
}
