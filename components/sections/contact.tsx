import { Button } from "@/components/ui/button"
import { Mail, Github, Linkedin, ArrowUpRight } from "lucide-react"

const contactLinks = [
  {
    name: "Email",
    icon: Mail,
    href: "mailto:rudraprataprana152@gmail.com",
    label: "rudraprataprana152@gmail.com",
  },
  {
    name: "GitHub",
    icon: Github,
    href: "https://github.com/rudra-pratap-singh-rana",
    label: "github.com/rudra-pratap-singh-rana",
  },
  {
    name: "LinkedIn",
    icon: Linkedin,
    href: "https://www.linkedin.com/in/rudra-pratap-singh-rana-5ba05637b/",
    label: "linkedin.com/in/rudra-pratap-singh-rana",
  },
]

export function ContactSection() {
  return (
    <section id="contact" className="py-24 md:py-32">
      <div className="max-w-5xl mx-auto px-4 md:px-6">
        <div className="max-w-2xl mx-auto text-center space-y-8">
          {/* Section Header */}
          <div className="space-y-4">
            <span className="text-xs font-mono text-muted-foreground bg-muted px-2 py-1 rounded">
              Get in Touch
            </span>
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">
              Let&apos;s build something impactful
            </h2>
            <p className="text-muted-foreground">
              I&apos;m currently open to internship opportunities in AI/ML and software engineering. 
              If you&apos;re looking for someone who can ship fast and think deeply, let&apos;s talk.
            </p>
          </div>

          {/* CTA Button */}
          <div>
            <Button
              size="lg"
              className="bg-foreground text-background hover:bg-foreground/90 group"
              asChild
            >
              <a href="mailto:rudraprataprana152@gmail.com">
                Send me an email
                <ArrowUpRight className="ml-2 w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
            </Button>
          </div>

          {/* Social Links */}
          <div className="flex items-center justify-center gap-4 pt-8">
            {contactLinks.map((link) => {
              const Icon = link.icon
              return (
                <a
                  key={link.name}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 rounded-lg border border-border bg-card hover:border-muted-foreground/50 hover:bg-muted/50 transition-all duration-200 group"
                >
                  <Icon className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors" />
                  <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                    {link.name}
                  </span>
                </a>
              )
            })}
          </div>

          {/* Availability Status */}
          <div className="pt-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-emerald-500/30 bg-emerald-500/10">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-sm text-emerald-400">
                Available for internships starting Summer 2026
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
