import { 
  Brain, 
  Code2, 
  Eye, 
  Database,
  Cloud,
  Layers
} from "lucide-react"

const skillCategories = [
  {
    title: "AI / Machine Learning",
    icon: Brain,
    skills: ["TensorFlow", "PyTorch", "Scikit-learn", "Keras", "HuggingFace"],
    color: "text-cyan-400",
  },
  {
    title: "Computer Vision",
    icon: Eye,
    skills: ["YOLOv8", "OpenCV", "MediaPipe", "ONNX", "TensorRT"],
    color: "text-emerald-400",
  },
  {
    title: "Languages",
    icon: Code2,
    skills: ["Python", "JavaScript", "TypeScript", "C++", "SQL"],
    color: "text-amber-400",
  },
  {
    title: "Web Development",
    icon: Layers,
    skills: ["React", "Next.js", "Node.js", "FastAPI", "Express"],
    color: "text-violet-400",
  },
  {
    title: "Databases",
    icon: Database,
    skills: ["MongoDB", "PostgreSQL", "Redis", "Pinecone", "ChromaDB"],
    color: "text-rose-400",
  },
  {
    title: "Cloud & Tools",
    icon: Cloud,
    skills: ["AWS", "Docker", "Git", "Linux", "LangChain"],
    color: "text-sky-400",
  },
]

export function SkillsSection() {
  return (
    <section id="skills" className="py-24 md:py-32 bg-card/30">
      <div className="max-w-5xl mx-auto px-4 md:px-6">
        {/* Section Header */}
        <div className="space-y-4 mb-12">
          <span className="text-xs font-mono text-muted-foreground bg-muted px-2 py-1 rounded">
            Tech Stack
          </span>
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">
            Skills & Technologies
          </h2>
          <p className="text-muted-foreground max-w-xl">
            Focused on AI/ML and full-stack development. These are the tools I use to build 
            intelligent, scalable products.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category) => {
            const Icon = category.icon
            return (
              <div
                key={category.title}
                className="p-6 rounded-xl border border-border bg-card hover:border-muted-foreground/50 transition-all duration-300 group"
              >
                {/* Category Header */}
                <div className="flex items-center gap-3 mb-4">
                  <div className={`${category.color}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-semibold text-sm">{category.title}</h3>
                </div>

                {/* Skills List */}
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="text-xs font-mono text-muted-foreground bg-muted px-2 py-1 rounded hover:text-foreground transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )
          })}
        </div>

        {/* DSA Highlight */}
        <div className="mt-8 p-6 rounded-xl border border-border bg-card">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="space-y-1">
              <h3 className="font-semibold">Data Structures & Algorithms</h3>
              <p className="text-sm text-muted-foreground">
                Strong foundation in problem-solving with 500+ problems solved on LeetCode and Codeforces.
              </p>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-center">
                <p className="text-2xl font-semibold text-accent">500+</p>
                <p className="text-xs text-muted-foreground">Problems</p>
              </div>
              <div className="w-px h-10 bg-border" />
              <div className="text-center">
                <p className="text-2xl font-semibold text-accent">Top 15%</p>
                <p className="text-xs text-muted-foreground">LeetCode</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
