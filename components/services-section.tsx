import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Heart, Building, PartyPopper, Sparkles, Users } from "lucide-react"
import { ScrollAnimation, ScaleIn } from "@/components/scroll-animation"

export function ServicesSection() {
  const services = [
    {
      icon: Heart,
      title: "Weddings",
      description: "Creating magical moments for your special day",
      features: [
        "Balloon Decoration",
        "Bride-Groom Entry",
        "Haldi & Engagement Décor",
        "Stage & Varmala Stage",
        "Mandap Design",
        "Pre-wedding Management",
      ],
      color: "text-accent",
    },
    {
      icon: Building,
      title: "Corporate Events",
      description: "Professional events that make lasting impressions",
      features: [
        "Corporate Events",
        "Conference Management",
        "Inaugurations",
        "Launch Events",
        "Government Functions",
        "Annual Functions",
      ],
      color: "text-secondary",
    },
    {
      icon: PartyPopper,
      title: "Celebrations",
      description: "Bringing joy to every celebration",
      features: [
        "Birthday Parties",
        "Baby Showers",
        "Theme-based Parties",
        "College Festivals",
        "Musical Events",
        "Custom Celebrations",
      ],
      color: "text-primary",
    },
  ]

  return (
    <section id="services" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <ScrollAnimation className="text-center mb-16">
            <h2 className="font-serif text-3xl md:text-5xl font-bold text-foreground mb-6 text-balance">
              Our Services
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto text-pretty">
              From intimate gatherings to grand celebrations, we offer comprehensive event planning services tailored to
              your unique vision and requirements.
            </p>
          </ScrollAnimation>

          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <ScaleIn key={index} delay={index * 0.2}>
                <Card
                  className="group hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 bg-card/80 backdrop-blur-sm border border-primary/20 hover:border-primary/50"
                >
                <CardHeader className="text-center pb-4">
                  <div
                    className={`w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center group-hover:scale-110 transition-transform duration-300 group-hover:shadow-lg group-hover:shadow-primary/50`}
                  >
                    <service.icon className={`w-8 h-8 ${service.color}`} />
                  </div>
                  <CardTitle className="font-serif text-2xl text-foreground">{service.title}</CardTitle>
                  <p className="text-muted-foreground text-pretty">{service.description}</p>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center space-x-3">
                        <Sparkles className="w-4 h-4 text-primary flex-shrink-0" />
                        <span className="text-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
                </Card>
              </ScaleIn>
            ))}
          </div>

          <ScrollAnimation className="text-center mt-16" delay={0.3}>
            <p className="text-muted-foreground mb-6 text-pretty">
              Don't see what you're looking for? We specialize in custom events tailored to your unique vision.
            </p>
            <div className="inline-flex items-center space-x-2 bg-primary/10 px-6 py-3 rounded-full border border-primary/30 hover:border-primary/50 transition-colors duration-300">
              <Users className="w-5 h-5 text-primary" />
              <span className="text-foreground font-medium">Custom solutions for every celebration</span>
            </div>
          </ScrollAnimation>
        </div>
      </div>
    </section>
  )
}
