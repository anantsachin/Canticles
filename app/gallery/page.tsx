"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Navigation } from "@/components/navigation"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { X, ZoomIn, ChevronLeft, ChevronRight } from "lucide-react"

type Category = "all" | "entrance" | "haldi" | "mandap" | "mehndi" | "stage" | "house" | "birthday" | "stairs"

interface GalleryImage {
  src: string
  alt: string
  category: Category
  description: string
}

export default function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState<Category>("all")
  const [selectedImage, setSelectedImage] = useState<number | null>(null)

  // Generate gallery images dynamically from all copied images
  const generateGalleryImages = (): GalleryImage[] => {
    const images: GalleryImage[] = []
    
    // Entrance decorations
    const entranceImages = [
      "entrance-058bca17-38b0-4879-92be-55993d383e3b.jfif",
      "entrance-21-Inspirational-Decor-Ideas-for-a-Picture-perfect-Mehndi.jpg",
      "entrance-7ae9d46a-57a8-4d71-af63-2c816e159dea.jfif",
      "entrance-Photo-From-MaDInLove---A-Bougainvillea-Affair-(Pre-wedding-events)---By-3X-Events-(1).jpg",
      "entrance-c920d06a-d784-4f33-9dea-846248bfec95.jfif",
      "entrance-decor-green-oaks.jpg",
      "entrance-decor-stylish.jpg",
      "entrance-download-(1).jpg",
      "entrance-download-(2).jpg",
      "entrance-download.jpg",
      "entrance-greenoaksevents-20250917-0003.jpg",
      "entrance-greenoaksevents-20250917-0004.jpg",
      "entrance-greenoaksevents-20250917-0005.jpg",
      "entrance-greenoaksevents-20250917-0007.jpg",
      "entrance-rv_light_designar_5871-20250918-0004.jpg",
      "entrance-weddinganswers-20250917-0013.jpg",
    ]
    entranceImages.forEach((img, idx) => {
      images.push({
        src: `/${img}`,
        alt: `Entrance Decoration ${idx + 1}`,
        category: "entrance",
        description: "Stunning entrance decoration with beautiful floral arrangements and elegant styling",
      })
    })

    // Haldi ceremony decorations
    const haldiImages = [
      "haldi-#decor-#haldi-#haldidecor-#themedecor….jpg",
      "haldi-256828c8-3112-4324-bd92-99097e24f713.jfif",
      "haldi-6b3d4819-43bf-4b8f-9dc8-284e54aef725.jfif",
      "haldi-73ebb962-f9de-4ebb-9a5d-d86e531cb9b6.jpg",
      "haldi-8000efae-b8ed-465f-9c7c-cfdf6d677601.jpg",
      "haldi-8c65e4c4-b4fa-44bd-9926-270bcba8d977.jfif",
      "haldi-913537b0-d55e-478f-88e2-8d5c2ce41c9d.jpg",
      "haldi-Flower-Border-Mehndi-Stage,-Orange,-Pink-🌸.jfif",
      "haldi-Flower-Haldi-Decor.jpg",
      "haldi-Home-Mehendi-backdrop-_-Leaf-decor-wedding,-Casual-wedding-decor,-Wedding-decor-elegant.jfif",
      "haldi-Mangalasnam-decor-insta-handle-@decorbydhanya.jfif.jpg",
      "haldi-Screenshot-2025-09-17-133740.jpg",
      "haldi-This-beautiful-flower-arch-is-like-a-magical….jpg",
      "haldi-ab1d3b7d-677e-47df-84f2-c67b5561c86c.jfif",
      "haldi-best-decoration-in-delhi.jfif",
      "haldi-ce94d867-e2ef-4663-b993-77dd09a81195.jfif",
      "haldi-ceremony-decoration-with-marigold-flowers.jpg",
      "haldi-ceremony-floral.jpg",
      "haldi-ceremony-vibrant.jpg",
      "haldi-dc204f45-f474-46bf-8f5d-98496a9755a3.jfif",
      "haldi-download-(1).jfif",
      "haldi-download-(10).jfif",
      "haldi-download-(15).jfif",
      "haldi-download-(19).jfif",
      "haldi-download-(2).jfif",
      "haldi-download-(21).jfif",
      "haldi-download-(24).jfif",
      "haldi-download-(25).jfif",
      "haldi-download-(3).jfif",
      "haldi-download-(4).jpg",
      "haldi-download-(5).jfif",
      "haldi-download-(6).jfif",
      "haldi-download-(8).jfif",
      "haldi-download-(9).jfif",
      "haldi-weddecor.in-20250917-0001.jpg",
      "haldi-weddecor.in-20250917-0003.jpg",
      "haldi-weddecor.in-20250917-0005.jpg",
    ]
    haldiImages.forEach((img, idx) => {
      images.push({
        src: `/${img}`,
        alt: `Haldi Ceremony ${idx + 1}`,
        category: "haldi",
        description: "Vibrant haldi ceremony decoration with marigold flowers and traditional elements",
      })
    })

    // Mandap decorations
    const mandapImages = [
      "mandap-16+-Elegant-Hindu-Wedding-Mandap-Decoration-Ideas.jpg",
      "mandap-58ba3659-5e5f-462e-91ce-8bdb9327f501.jpg",
      "mandap-Apurva-and-Nikhil,-Pluz-Resort,-Silvassa.jpg",
      "mandap-Trending_-Mandap-Designs-For-South-Indian-Weddings.jpg",
      "mandap-Vidhi-Mandap.jpg",
      "mandap-Wedding-Decor.jpg",
      "mandap-b47b713e-3fe8-4ff3-8646-804d57e095d6.jpg",
      "mandap-be418363-5e66-4e52-bd55-fc4a4a4b509f.jfif",
      "mandap-c5ce02a0-8f9d-470f-bec6-a8e5e3be6547.jfif",
      "mandap-de0fb354-c9ec-484f-bb2d-43c9041aa238.jpg",
      "mandap-de2e0b34-684c-4378-860b-428f1d49eafb.jpg",
      "mandap-decor-elegant.jpg",
      "mandap-decor-floral.jpg",
      "mandap-download-(1).jpg",
      "mandap-download-(17).jfif",
      "mandap-download-(2).jpg",
      "mandap-download-(3).jpg",
      "mandap-download.jfif",
      "mandap-download.jpg",
      "mandap-greenoaksevents-20250917-0001.jpg",
      "mandap-greenoaksevents-20250917-0006.jpg",
      "mandap-weddinganswers-20250917-0001.jpg",
      "mandap-weddinganswers-20250917-0002.jpg",
      "mandap-weddinganswers-20250917-0003.jpg",
      "mandap-weddinganswers-20250917-0004.jpg",
      "mandap-weddinganswers-20250917-0005.jpg",
      "mandap-weddinganswers-20250917-0006.jpg",
      "mandap-weddinganswers-20250917-0007.jpg",
      "mandap-weddinganswers-20250917-0008.jpg",
      "mandap-weddinganswers-20250917-0009.jpg",
      "mandap-weddinganswers-20250917-0011.jpg",
      "mandap-weddinganswers-20250917-0012.jpg",
      "mandap-weddinganswers-20250917-0014.jpg",
      "mandap-weddinganswers-20250917-0016.jpg",
      "mandap-weddinganswers-20250917-0017.jpg",
      "mandap-weddingbazaarofficial-20250917-0005.jpg",
    ]
    mandapImages.forEach((img, idx) => {
      images.push({
        src: `/${img}`,
        alt: `Mandap Decoration ${idx + 1}`,
        category: "mandap",
        description: "Elegant mandap decoration with premium flowers and traditional wedding elements",
      })
    })

    // Mehndi decorations
    const mehndiImages = [
      "mehndi-#wedding.jpg",
      "mehndi-17d2168b-bf18-474f-bc89-35d9ff8fde53.jfif",
      "mehndi-1d225f4e-bfb7-4015-a918-276e35d20d16.jpg",
      "mehndi-6053f0a7-eb1b-4ff3-8c7f-868c5605b7ce.jpg",
      "mehndi-797f2c72-2b00-48c3-8342-81f802cbd439.jfif",
      "mehndi-85c619cd-21e9-4ca7-9c82-dd722bc6187f.jfif",
      "mehndi-A-gorgeous-colorful-mehndi-stage-design-that…-(1).jfif",
      "mehndi-Another-Idea-for-Mayoon-Setup-with-Chauki!-=D.jpg",
      "mehndi-Discover-stunning-indoor-wedding-decoration-ideas….jpg",
      "mehndi-Flower-Haldi-Decor.jpg",
      "mehndi-Instagram.jpg",
      "mehndi-Intimate-Mehndi-Event-Decor.jfif",
      "mehndi-Mangalasnam-decor-insta-handle-@decorbydhanya.jfif.jpg",
      "mehndi-Nidhi-and-Sopan,-The-Ananta-Udaipur.jpg",
      "mehndi-Photo-From-MaDInLove---A-Bougainvillea-Affair-(Pre-wedding-events)---By-3X-Events.jpg",
      "mehndi-The-7-Most-Successful-Elegant-desert-wedding-themes-Companies-In-Region.jfif",
      "mehndi-ab1d3b7d-677e-47df-84f2-c67b5561c86c.jfif",
      "mehndi-b42154dd-a55c-4d4f-8c1a-3b8cf9baa9aa.jfif",
      "mehndi-download-(13).jfif",
      "mehndi-download-(16).jfif",
      "mehndi-download-(18).jfif",
      "mehndi-download-(20).jfif",
      "mehndi-download-(22).jfif",
      "mehndi-download-(23).jfif",
      "mehndi-download-(24).jfif",
      "mehndi-download-(26).jfif",
      "mehndi-download-(27).jfif",
      "mehndi-download-(28).jfif",
      "mehndi-download-(4).jfif",
      "mehndi-download-(5).jpg",
      "mehndi-download-(7).jfif",
      "mehndi-e7e9a694-e9e4-46d9-b2ce-5c0347e3183a.jpg",
      "mehndi-f81aa1ae-18c1-481f-9c72-64d382b00b3f.jfif",
      "mehndi-f91cc23e-9c8b-4d86-ad65-087522fc68e0.jfif",
      "mehndi-fc0072d4-1752-49e0-aef7-104d25a53563.jfif",
      "mehndi-pastel-mehendi-set-up.jfif",
    ]
    mehndiImages.forEach((img, idx) => {
      images.push({
        src: `/${img}`,
        alt: `Mehndi Decoration ${idx + 1}`,
        category: "mehndi",
        description: "Colorful mehndi ceremony decoration with vibrant flowers and traditional setup",
      })
    })

    // Stage decorations
    const stageImages = [
      "stage-51b22829-dd52-4a8f-85a3-52f716060558.jpg",
      "stage-decor-elegant.jpg",
      "stage-decor-modern.jpg",
      "stage-download-(11).jfif",
      "stage-download-(12).jfif",
      "stage-download-(14).jfif",
      "stage-f0cff331-248b-41c3-8b89-607d8e9f6cd6.jfif",
      "stage-greenoaksevents-20250917-0002.jpg",
      "stage-jdentertainment.decor-20250917-0001.jpg",
      "stage-weddinganswers-20250917-0010.jpg",
      "stage-weddinganswers-20250917-0015.jpg",
      "stage-weddingbazaarofficial-20250917-0010.jpg",
    ]
    stageImages.forEach((img, idx) => {
      images.push({
        src: `/${img}`,
        alt: `Stage Decoration ${idx + 1}`,
        category: "stage",
        description: "Elegant stage decoration with beautiful lighting and modern design elements",
      })
    })

    return images
  }

  const galleryImages = generateGalleryImages()

  const categories = [
    { value: "all", label: "All Decorations" },
    { value: "entrance", label: "Entrance" },
    { value: "haldi", label: "Haldi Ceremony" },
    { value: "mandap", label: "Mandap" },
    { value: "mehndi", label: "Mehndi" },
    { value: "stage", label: "Stage Decor" },
  ]

  const filteredImages =
    selectedCategory === "all"
      ? galleryImages
      : galleryImages.filter((img) => img.category === selectedCategory)

  const nextImage = () => {
    if (selectedImage !== null) {
      setSelectedImage((selectedImage + 1) % filteredImages.length)
    }
  }

  const prevImage = () => {
    if (selectedImage !== null) {
      setSelectedImage((selectedImage - 1 + filteredImages.length) % filteredImages.length)
    }
  }

  return (
    <main className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="relative pt-32 pb-20 overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black via-black/98 to-background" />
        <div className="absolute inset-0 gold-gradient opacity-20" />
        
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl font-bold mb-6 text-white">
              Our Portfolio
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8">
              Explore our collection of beautifully crafted events that showcase our passion for creating
              unforgettable experiences
            </p>
          </motion.div>
        </div>
      </motion.section>

      {/* Category Filter */}
      <section className="py-8 border-y border-primary/20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="flex flex-wrap justify-center gap-4"
          >
            {categories.map((category) => (
              <Button
                key={category.value}
                onClick={() => setSelectedCategory(category.value as Category)}
                variant={selectedCategory === category.value ? "default" : "outline"}
                className={`${
                  selectedCategory === category.value
                    ? "bg-primary text-primary-foreground premium-glow"
                    : "border-primary/30 hover:border-primary hover:bg-primary/20"
                } transition-all duration-300`}
              >
                {category.label}
              </Button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedCategory}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
            >
              {filteredImages.map((image, index) => {
                // Create varied heights for masonry effect
                const heightVariants = ['aspect-square', 'aspect-[4/5]', 'aspect-[3/4]', 'aspect-[4/3]']
                const randomHeight = heightVariants[index % heightVariants.length]
                
                return (
                  <motion.div
                    key={`${image.src}-${index}`}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: Math.min(index * 0.05, 1), duration: 0.5 }}
                    whileHover={{ scale: 1.02, y: -5 }}
                    className="h-full"
                  >
                    <Card
                      className="group overflow-hidden cursor-pointer border border-primary/20 hover:border-primary/60 transition-all duration-300 hover:shadow-2xl hover:shadow-primary/20 h-full"
                      onClick={() => setSelectedImage(index)}
                    >
                      <div className={`relative ${randomHeight} overflow-hidden`}>
                        <motion.img
                          src={image.src || "/placeholder.svg"}
                          alt={image.alt}
                          className="w-full h-full object-cover"
                          whileHover={{ scale: 1.15 }}
                          transition={{ duration: 0.6 }}
                        />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <div className="absolute inset-0 flex items-center justify-center">
                          <motion.div
                            initial={{ scale: 0 }}
                            whileHover={{ scale: 1 }}
                            transition={{ duration: 0.3 }}
                          >
                            <ZoomIn className="w-12 h-12 text-primary" />
                          </motion.div>
                        </div>
                        <div className="absolute bottom-0 left-0 right-0 p-4">
                          <Badge className="mb-2 bg-primary/80 backdrop-blur-sm">
                            {image.category}
                          </Badge>
                          <h3 className="text-white font-semibold mb-1">{image.alt}</h3>
                          <p className="text-white/80 text-sm line-clamp-2">{image.description}</p>
                        </div>
                      </div>
                      </div>
                    </Card>
                  </motion.div>
                )
              })}
            </motion.div>
          </AnimatePresence>

          {filteredImages.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <p className="text-muted-foreground text-lg">No images found in this category</p>
            </motion.div>
          )}
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-black/98 backdrop-blur-md z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="relative max-w-6xl max-h-full"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <Button
                variant="ghost"
                size="icon"
                className="absolute -top-12 right-0 text-white hover:bg-primary/30 hover:text-primary border border-primary/30 hover:border-primary transition-all duration-300"
                onClick={() => setSelectedImage(null)}
              >
                <X className="w-6 h-6" />
              </Button>

              {/* Navigation Buttons */}
              <Button
                variant="ghost"
                size="icon"
                className="absolute left-4 top-1/2 -translate-y-1/2 text-white hover:bg-primary/30 hover:text-primary border border-primary/30 hover:border-primary transition-all duration-300"
                onClick={prevImage}
              >
                <ChevronLeft className="w-6 h-6" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="absolute right-4 top-1/2 -translate-y-1/2 text-white hover:bg-primary/30 hover:text-primary border border-primary/30 hover:border-primary transition-all duration-300"
                onClick={nextImage}
              >
                <ChevronRight className="w-6 h-6" />
              </Button>

              {/* Image */}
              <motion.img
                key={selectedImage}
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.3 }}
                src={filteredImages[selectedImage].src || "/placeholder.svg"}
                alt={filteredImages[selectedImage].alt}
                className="max-w-full max-h-[80vh] object-contain rounded-lg border-2 border-primary/30"
              />

              {/* Image Info */}
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 to-transparent p-6 rounded-b-lg"
              >
                <div className="text-white text-center">
                  <Badge className="mb-2 bg-primary/80">
                    {filteredImages[selectedImage].category}
                  </Badge>
                  <h3 className="text-xl font-semibold mb-2">{filteredImages[selectedImage].alt}</h3>
                  <p className="text-white/80">{filteredImages[selectedImage].description}</p>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  )
}
