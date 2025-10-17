import { Button } from "@/components/ui/button"
import { Sparkles, Calendar, Phone } from "lucide-react"
import { ScrollAnimation, ScaleIn } from "@/components/scroll-animation"

export function CTASection() {
  return (
    <section className="py-20 relative overflow-hidden">
      {/* Premium Jet Black Background with Gold Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-black/95 to-black/90" />
      <div className="absolute inset-0 bg-[url('/elegant-event-decoration-background.jpg')] bg-cover bg-center opacity-5" />
      <div className="absolute inset-0 gold-gradient opacity-30" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <ScrollAnimation className="mb-8">
            <Sparkles className="w-16 h-16 text-primary mx-auto mb-6" />
            <h2 className="font-serif text-3xl md:text-5xl font-bold text-white mb-6 text-balance">
              Ready to Create Magic?
            </h2>
            <p className="text-lg md:text-xl text-white/90 max-w-3xl mx-auto text-pretty">
              Book your event with Canticle today and let us handle the magic. From concept to execution, we'll
              transform your vision into an unforgettable celebration.
            </p>
          </ScrollAnimation>

          <ScrollAnimation delay={0.2} className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Button
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-4 text-lg font-semibold premium-glow shadow-2xl hover:scale-105 transition-all duration-300"
            >
              <Calendar className="w-5 h-5 mr-2" />
              Book Now
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-2 border-primary/60 text-white hover:bg-primary/20 hover:border-primary px-8 py-4 text-lg font-semibold bg-black/30 backdrop-blur-sm hover:scale-105 transition-all duration-300"
            >
              <Phone className="w-5 h-5 mr-2" />
              Call Us Today
            </Button>
          </ScrollAnimation>

          <div className="grid md:grid-cols-3 gap-8 text-white">
            <ScaleIn delay={0.3}>
              <div className="text-center p-6 rounded-xl bg-white/5 backdrop-blur-sm border border-primary/20 hover:border-primary/50 transition-colors duration-300">
                <div className="font-serif text-3xl font-bold mb-2 text-primary">24/7</div>
                <div className="text-white/80">Support Available</div>
              </div>
            </ScaleIn>
            <ScaleIn delay={0.4}>
              <div className="text-center p-6 rounded-xl bg-white/5 backdrop-blur-sm border border-primary/20 hover:border-primary/50 transition-colors duration-300">
                <div className="font-serif text-3xl font-bold mb-2 text-primary">500+</div>
                <div className="text-white/80">Events Completed</div>
              </div>
            </ScaleIn>
            <ScaleIn delay={0.5}>
              <div className="text-center p-6 rounded-xl bg-white/5 backdrop-blur-sm border border-primary/20 hover:border-primary/50 transition-colors duration-300">
                <div className="font-serif text-3xl font-bold mb-2 text-primary">100%</div>
                <div className="text-white/80">Client Satisfaction</div>
              </div>
            </ScaleIn>
          </div>
        </div>
      </div>
    </section>
  )
}
