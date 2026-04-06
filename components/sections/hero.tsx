import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ArrowRight, MapPin } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent/3 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-5xl mx-auto px-4 md:px-6 py-20 md:py-32">
        <div className="flex flex-col items-center text-center gap-8">
          {/* Location Badge */}
          <div className="flex items-center gap-2 px-4 py-2 rounded-full border border-border bg-card/50 backdrop-blur-sm">
            <MapPin className="w-4 h-4 text-muted-foreground" />
            <span className="text-sm text-muted-foreground">India</span>
          </div>

          {/* Avatar with Status */}
          <div className="relative">
            <div className="w-28 h-28 rounded-full bg-gradient-to-br from-accent/20 to-accent/5 p-1">
              <div className="w-full h-full rounded-full overflow-hidden">
                <Image
                  src="/images/profile.png"
                  alt="Rudra Pratap Singh Rana"
                  width={112}
                  height={112}
                  className="w-full h-full object-cover"
                  priority
                />
              </div>
            </div>
            {/* Availability Status */}
            <div className="absolute -bottom-1 -right-1 flex items-center gap-2 px-3 py-1 rounded-full bg-card border border-border">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs text-muted-foreground">Available</span>
            </div>
          </div>

          {/* Name and Headline */}
          <div className="space-y-4 max-w-2xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight text-balance">
              Hey, I&apos;m Rudra
            </h1>
            <p className="text-xl md:text-2xl text-accent font-medium">
              AI Engineer building intelligent systems
            </p>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed max-w-xl mx-auto">
              B.Tech Computer Science student passionate about AI/ML, Computer Vision, 
              and building scalable products. Currently seeking internship opportunities.
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center gap-4 mt-4">
            <Button
              size="lg"
              className="bg-foreground text-background hover:bg-foreground/90 group"
              asChild
            >
              <a href="#projects">
                View Projects
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-border hover:bg-card"
              asChild
            >
              <a href="#contact">Contact Me</a>
            </Button>
          </div>

          {/* Quick Stats */}
          <div className="flex items-center gap-8 mt-8 pt-8 border-t border-border/50">
            <div className="text-center">
              <p className="text-2xl font-semibold">4th Year</p>
              <p className="text-sm text-muted-foreground">Student</p>
            </div>
            <div className="w-px h-10 bg-border" />
            <div className="text-center">
              <p className="text-2xl font-semibold">4</p>
              <p className="text-sm text-muted-foreground">Projects</p>
            </div>
            <div className="w-px h-10 bg-border" />
            <div className="text-center">
              <p className="text-2xl font-semibold">AI/ML</p>
              <p className="text-sm text-muted-foreground">Focus</p>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <span className="text-xs text-muted-foreground">Scroll</span>
        <div className="w-px h-8 bg-gradient-to-b from-muted-foreground to-transparent" />
      </div>
    </section>
  )
}
