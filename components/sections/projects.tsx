"use client"

import Link from "next/link"
import { ArrowRight } from "lucide-react"

const projects = [
  {
    title: "Driver Safety System",
    description:
      "AI-powered real-time safety system using computer vision for collision detection and drowsiness monitoring.",
    image: "/images/project-driver-safety.jpg",
  },
  {
    title: "LangSmith Dashboard",
    description:
      "Comprehensive monitoring and evaluation dashboard for LLM applications with real-time tracing.",
    image: "/images/project-langsmith.jpg",
  },
  {
    title: "Computer Vision Pipeline",
    description:
      "Scalable image processing pipeline for real-time object detection optimized for edge deployment.",
    image: "/images/project-cv-pipeline.jpg",
  },
  {
    title: "AI Recommendation Engine",
    description:
      "Machine learning-based content recommendation system with collaborative filtering and NLP.",
    image: "/images/project-recommendation.jpg",
  },
]

export function ProjectsSection() {
  return (
    <section id="projects" className="py-16 md:py-24">
      <div className="max-w-5xl mx-auto px-4 md:px-6">
        {/* Section Label */}
        <span className="inline-block text-xs font-mono text-muted-foreground bg-muted/80 px-3 py-1.5 rounded mb-8">
          Recent projects
        </span>

        {/* Projects Grid - 2 columns */}
        <div className="grid md:grid-cols-2 gap-6">
          {projects.slice(0, 2).map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>

        {/* More Projects Link */}
        <Link
          href="https://github.com/rudra-pratap-singh-rana"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 mt-10 text-accent hover:underline underline-offset-4 font-medium group"
        >
          More projects
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </section>
  )
}

interface Project {
  title: string
  description: string
  image: string
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <div className="group">
      {/* Project Screenshot */}
      <div className="relative overflow-hidden rounded-xl bg-card border border-border/50 aspect-[16/10] mb-4">
        {/* Placeholder for project screenshot */}
        <div className="absolute inset-0 bg-gradient-to-br from-zinc-800 to-zinc-900 flex items-center justify-center">
          <div className="w-3/4 h-3/4 rounded-lg bg-zinc-800/50 border border-zinc-700/50 flex items-center justify-center">
            <span className="text-3xl font-semibold text-zinc-600">
              {project.title.charAt(0)}
            </span>
          </div>
        </div>
      </div>

      {/* Project Info */}
      <h3 className="text-base font-semibold text-foreground mb-1">
        {project.title}
      </h3>
      <p className="text-sm text-muted-foreground leading-relaxed">
        {project.description}
      </p>
    </div>
  )
}
