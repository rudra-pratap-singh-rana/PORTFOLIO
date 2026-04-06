import { Badge } from "@/components/ui/badge"
import { Building2, GraduationCap, School } from "lucide-react"

const experiences = [
  {
    type: "education",
    icon: GraduationCap,
    title: "B.Tech Computer Science",
    organization: "GLA University",
    period: "2022 - 2026",
    description:
      "Specializing in Artificial Intelligence and Machine Learning. Active in research projects and technical communities.",
    highlights: [
      "AI/ML Specialization",
      "Research in Computer Vision",
      "Technical Club Lead",
    ],
  },
  {
    type: "schooling",
    icon: School,
    title: "Higher Secondary Education",
    organization: "Baluni Public School",
    period: "2015 - 2022",
    description:
      "Completed schooling with focus on Science and Mathematics. Developed early interest in programming and technology.",
    highlights: [
      "Science Stream",
      "Computer Science",
      "Mathematics",
    ],
  },
  {
    type: "project",
    icon: Building2,
    title: "Independent Builder",
    organization: "Open Source & Personal Projects",
    period: "Ongoing",
    description:
      "Continuously building and shipping projects in AI/ML, web development, and systems design. Contributing to open source and learning in public.",
    highlights: [
      "10+ completed projects",
      "Open source contributions",
      "Technical writing",
    ],
  },
]

export function ExperienceSection() {
  return (
    <section className="py-24 md:py-32 bg-card/30">
      <div className="max-w-5xl mx-auto px-4 md:px-6">
        {/* Section Header */}
        <div className="space-y-4 mb-12">
          <span className="text-xs font-mono text-muted-foreground bg-muted px-2 py-1 rounded">
            Journey
          </span>
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">
            Experience & Education
          </h2>
          <p className="text-muted-foreground max-w-xl">
            From building projects to pursuing formal education in CS, 
            here&apos;s what shaped my journey as a builder.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-4 md:left-6 top-0 bottom-0 w-px bg-border" />

          <div className="space-y-8">
            {experiences.map((exp, index) => {
              const Icon = exp.icon
              return (
                <div key={index} className="relative pl-12 md:pl-16">
                  {/* Timeline dot */}
                  <div className="absolute left-0 md:left-2 w-8 h-8 rounded-full bg-card border border-border flex items-center justify-center">
                    <Icon className="w-4 h-4 text-accent" />
                  </div>

                  {/* Content */}
                  <div className="p-6 rounded-xl border border-border bg-card hover:border-muted-foreground/50 transition-colors">
                    {/* Header */}
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-3">
                      <div>
                        <h3 className="font-semibold">{exp.title}</h3>
                        <p className="text-sm text-accent">{exp.organization}</p>
                      </div>
                      <span className="text-xs font-mono text-muted-foreground bg-muted px-2 py-1 rounded w-fit">
                        {exp.period}
                      </span>
                    </div>

                    {/* Description */}
                    <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                      {exp.description}
                    </p>

                    {/* Highlights */}
                    <div className="flex flex-wrap gap-2">
                      {exp.highlights.map((highlight) => (
                        <Badge
                          key={highlight}
                          variant="secondary"
                          className="text-xs bg-muted hover:bg-muted"
                        >
                          {highlight}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
