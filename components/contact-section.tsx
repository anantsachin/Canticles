"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { MapPin, Phone, Mail, Globe, Instagram, Facebook, MessageCircle } from "lucide-react"
import { ScrollAnimation, ScaleIn } from "@/components/scroll-animation"

export function ContactSection() {
  const contactInfo = [
    {
      icon: Phone,
      title: "Call Us",
      details: ["8815267446", "9753677201", "9302573617"],
      action: "tel:8815267446",
    },
    {
      icon: Mail,
      title: "Email Us",
      details: ["canticletheeventcompany@gmail.com"],
      action: "mailto:canticletheeventcompany@gmail.com",
    },
    {
      icon: Globe,
      title: "Visit Website",
      details: ["canticletheeventcompany.com"],
      action: "https://canticletheeventcompany.com",
    },
    {
      icon: MapPin,
      title: "Visit Us",
      details: ["T-13, 2nd Floor, Cosmo Tower", "Hanuman Chauraha, Lashkar", "Gwalior"],
      action: "https://maps.google.com/?q=Cosmo+Tower+Hanuman+Chauraha+Lashkar+Gwalior",
    },
  ]

  const socialLinks = [
    { icon: Instagram, name: "Instagram", href: "#", color: "hover:text-pink-500" },
    { icon: Facebook, name: "Facebook", href: "#", color: "hover:text-blue-500" },
    { icon: MessageCircle, name: "WhatsApp", href: "#", color: "hover:text-green-500" },
  ]

  return (
    <footer id="contact" className="py-20 bg-gradient-to-b from-black via-black/98 to-black text-secondary-foreground border-t border-primary/20">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <ScrollAnimation className="text-center mb-16">
            <h2 className="font-serif text-3xl md:text-5xl font-bold mb-6 text-balance">
              Let's Create Something Beautiful Together
            </h2>
            <p className="text-lg text-secondary-foreground/80 max-w-3xl mx-auto text-pretty">
              Ready to start planning your perfect event? Get in touch with us today and let's bring your vision to
              life.
            </p>
          </ScrollAnimation>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {contactInfo.map((info, index) => (
              <ScaleIn key={index} delay={index * 0.1}>
                <Card
                  className="bg-white/5 border-primary/20 hover:bg-white/10 hover:border-primary/50 transition-all duration-300 backdrop-blur-sm hover:scale-105"
                >
                <CardContent className="p-6 text-center">
                  <info.icon className="w-8 h-8 text-primary mx-auto mb-4" />
                  <h3 className="font-semibold text-secondary-foreground mb-3">{info.title}</h3>
                  <div className="space-y-1">
                    {info.details.map((detail, detailIndex) => (
                      <div key={detailIndex} className="text-sm text-secondary-foreground/80">
                        {detail}
                      </div>
                    ))}
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    className="mt-4 border-primary/50 text-primary hover:bg-primary hover:text-primary-foreground bg-transparent hover:scale-105 transition-all duration-300"
                    onClick={() => window.open(info.action, "_blank")}
                  >
                    Contact
                  </Button>
                </CardContent>
                </Card>
              </ScaleIn>
            ))}
          </div>

          <div className="border-t border-primary/20 pt-12">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
              {/* Logo and Company Info */}
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center premium-glow shadow-xl">
                  <span className="text-primary-foreground font-serif font-bold text-xl">C</span>
                </div>
                <div>
                  <div className="font-serif font-bold text-xl text-secondary-foreground">Canticle</div>
                  <div className="text-sm text-primary">The Event Company • Est. 2023</div>
                </div>
              </div>

              {/* Social Links */}
              <div className="flex items-center space-x-6">
                <span className="text-secondary-foreground/80 text-sm">Follow us:</span>
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    className={`text-secondary-foreground/60 ${social.color} transition-colors duration-200`}
                    aria-label={social.name}
                  >
                    <social.icon className="w-6 h-6" />
                  </a>
                ))}
              </div>
            </div>

            <div className="text-center mt-8 pt-8 border-t border-primary/20">
              <p className="text-secondary-foreground/60 text-sm">
                © 2023 Canticle – The Event Company. All rights reserved. | We Create Moments That Last Forever
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
