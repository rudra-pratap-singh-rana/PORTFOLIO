import { Lightbulb, Target, Zap } from "lucide-react"

export function AboutSection() {
  return (
    <section id="about" className="py-24 md:py-32">
      <div className="max-w-5xl mx-auto px-4 md:px-6">
        {/* Section Header */}
        <div className="space-y-4 mb-12">
          <span className="text-xs font-mono text-muted-foreground bg-muted px-2 py-1 rounded">
            About
          </span>
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">
            Building the future with AI
          </h2>
        </div>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-3 space-y-6">
            <p className="text-lg text-muted-foreground leading-relaxed">
              I&apos;m <span className="text-foreground font-medium">Rudra Pratap Singh Rana</span>, 
              a B.Tech Computer Science student with a deep passion for artificial intelligence 
              and machine learning.
            </p>
            
            <p className="text-muted-foreground leading-relaxed">
              My journey in tech started early, and I&apos;ve spent the last <span className="text-foreground">4+ years</span> building 
              projects that solve real problems. From developing AI-powered safety systems using 
              computer vision to creating applications that leverage the latest in 
              generative AI, I&apos;m driven by the impact technology can create.
            </p>

            <p className="text-muted-foreground leading-relaxed">
              I approach every project with a <span className="text-foreground">builder&apos;s mindset</span>: 
              move fast, iterate based on feedback, and always focus on delivering value. 
              I believe the best engineers are the ones who can see the bigger picture while 
              still caring about the details.
            </p>

            <p className="text-muted-foreground leading-relaxed">
              Currently, I&apos;m focused on pushing the boundaries of what&apos;s possible with
              <span className="text-accent"> Computer Vision</span>, 
              <span className="text-accent"> LLM Applications</span>, and 
              <span className="text-accent"> Edge AI Deployment</span>. 
              I&apos;m actively seeking internship opportunities where I can contribute to 
              meaningful AI projects.
            </p>
          </div>

          {/* Values/Principles */}
          <div className="lg:col-span-2 space-y-6">
            <div className="p-5 rounded-xl border border-border bg-card">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                  <Lightbulb className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Problem-First Thinking</h3>
                  <p className="text-sm text-muted-foreground">
                    Technology is a tool. I focus on understanding the problem deeply 
                    before reaching for solutions.
                  </p>
                </div>
              </div>
            </div>

            <div className="p-5 rounded-xl border border-border bg-card">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                  <Zap className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Fast Learner</h3>
                  <p className="text-sm text-muted-foreground">
                    Quickly adapt to new technologies and frameworks. Always eager to 
                    learn and apply cutting-edge solutions.
                  </p>
                </div>
              </div>
            </div>

            <div className="p-5 rounded-xl border border-border bg-card">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                  <Target className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Impact-Driven</h3>
                  <p className="text-sm text-muted-foreground">
                    From AI safety systems to scalable platforms, I build things 
                    that create real-world impact.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
