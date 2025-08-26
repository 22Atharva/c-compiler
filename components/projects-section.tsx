import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Github, ExternalLink } from "lucide-react"

const projects = [
  {
    title: "Gradually Typed C Compiler",
    description:
      "A compiler front-end using Flex and Bison for a C-like language supporting gradual typing with lexical parsing, AST generation, and type inference.",
    technologies: ["C", "Flex", "Bison", "React", "Node.js"],
    githubUrl: "https://github.com/atharva-thapa/c-compiler",
    liveUrl: "https://c-compiler-atharva.vercel.app",
    period: "Mar 2025 – Apr 2025",
  },
  {
    title: "File Management Automation",
    description:
      "Python-based automation tool that organizes 500+ files using os and shutil libraries, with intelligent categorization and exception handling.",
    technologies: ["Python", "Flask", "React", "File System APIs"],
    githubUrl: "https://github.com/atharva-thapa/file-manager",
    liveUrl: "https://file-manager-atharva.vercel.app",
    period: "Dec 2024 – Jan 2025",
  },
  {
    title: "Lung Cancer Classifier",
    description:
      "Machine learning application with 90% accuracy using Logistic Regression, SVM, and KNN models, featuring ROC-AUC curves and confusion matrices.",
    technologies: ["Python", "Scikit-learn", "Flask", "React", "Pandas"],
    githubUrl: "https://github.com/atharva-thapa/ml-classifier",
    liveUrl: "https://ml-classifier-atharva.vercel.app",
    period: "Jan 2024 – Feb 2024",
  },
  {
    title: "Notes Manager Web App",
    description:
      "Responsive notes application with localStorage persistence, optimized DOM manipulation, and sub-200ms load times.",
    technologies: ["HTML5", "CSS3", "JavaScript", "LocalStorage"],
    githubUrl: "https://github.com/atharva-thapa/notes-manager",
    liveUrl: "https://notes-manager-atharva.vercel.app",
    period: "Mar 2024 – May 2024",
  },
]

export function ProjectsSection() {
  return (
    <section id="projects" className="py-16 px-4 bg-muted/30">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Featured Projects</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A showcase of my technical projects spanning web development, compilers, machine learning, and automation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <Card key={index} className="group hover:shadow-lg transition-all duration-300">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-xl mb-2 group-hover:text-primary transition-colors">
                      {project.title}
                    </CardTitle>
                    <CardDescription className="text-sm text-muted-foreground mb-2">{project.period}</CardDescription>
                  </div>
                </div>
                <CardDescription className="text-base">{project.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="mb-4">
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, techIndex) => (
                      <span key={techIndex} className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="flex gap-3">
                  <Button variant="outline" size="sm" asChild>
                    <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                      <Github className="h-4 w-4 mr-2" />
                      View Code
                    </a>
                  </Button>
                  <Button size="sm" asChild>
                    <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="h-4 w-4 mr-2" />
                      Live Demo
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
