import { Card } from "@/components/ui/card"
import { MapPin, Calendar, Users, Award } from "lucide-react"
import { ScrollAnimation, SlideIn } from "@/components/scroll-animation"

export function AboutSection() {
  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <ScrollAnimation className="text-center mb-16">
            <h2 className="font-serif text-3xl md:text-5xl font-bold text-foreground mb-6 text-balance">
              Crafting Unforgettable Moments Since 2023
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto text-pretty">
              At Canticle, we believe every celebration deserves to be extraordinary. Founded in 2023 with a passion for
              creating lasting memories, we specialize in transforming your special occasions into magical experiences
              that you and your guests will treasure forever.
            </p>
          </ScrollAnimation>

          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <SlideIn from="left">
              <h3 className="font-serif text-2xl md:text-3xl font-bold text-foreground mb-6">Our Story</h3>
              <p className="text-muted-foreground mb-6 text-pretty">
                Born from a vision to redefine event planning in Gwalior, Canticle emerged as a beacon of creativity and
                excellence. We understand that every event tells a unique story, and our mission is to bring that story
                to life with meticulous attention to detail and innovative design.
              </p>
              <p className="text-muted-foreground text-pretty">
                From intimate gatherings to grand celebrations, we approach each project with fresh eyes and boundless
                creativity, ensuring that your event reflects your personality and exceeds your expectations.
              </p>
            </SlideIn>

            <SlideIn from="right" className="grid grid-cols-2 gap-4">
              <Card className="p-6 text-center glass-effect hover:border-primary/50 transition-all duration-300 hover:scale-105 border border-primary/20">
                <Calendar className="w-8 h-8 text-primary mx-auto mb-4" />
                <div className="font-serif text-2xl font-bold text-primary mb-2">500+</div>
                <div className="text-sm text-muted-foreground">Events Planned</div>
              </Card>
              <Card className="p-6 text-center glass-effect hover:border-primary/50 transition-all duration-300 hover:scale-105 border border-primary/20">
                <Users className="w-8 h-8 text-primary mx-auto mb-4" />
                <div className="font-serif text-2xl font-bold text-primary mb-2">1000+</div>
                <div className="text-sm text-muted-foreground">Happy Clients</div>
              </Card>
              <Card className="p-6 text-center glass-effect hover:border-primary/50 transition-all duration-300 hover:scale-105 border border-primary/20">
                <MapPin className="w-8 h-8 text-primary mx-auto mb-4" />
                <div className="font-serif text-2xl font-bold text-primary mb-2">Gwalior</div>
                <div className="text-sm text-muted-foreground">Based In</div>
              </Card>
              <Card className="p-6 text-center glass-effect hover:border-primary/50 transition-all duration-300 hover:scale-105 border border-primary/20">
                <Award className="w-8 h-8 text-primary mx-auto mb-4" />
                <div className="font-serif text-2xl font-bold text-primary mb-2">2023</div>
                <div className="text-sm text-muted-foreground">Established</div>
              </Card>
            </SlideIn>
          </div>

          <ScrollAnimation className="text-center" delay={0.2}>
            <div className="inline-flex items-center space-x-2 bg-primary/10 px-6 py-3 rounded-full">
              <MapPin className="w-5 h-5 text-primary" />
              <span className="text-foreground font-medium">
                Based in Gwalior, delivering unforgettable experiences
              </span>
            </div>
          </ScrollAnimation>
        </div>
      </div>
    </section>
  )
}
