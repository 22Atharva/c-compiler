"use client"

import { Button } from "@/components/ui/button"
import { Github, Linkedin, Mail, Phone } from "lucide-react"

export function HeroSection() {
  const scrollToProjects = () => {
    const element = document.getElementById("projects")
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section id="home" className="pt-24 pb-16 px-4">
      <div className="container mx-auto max-w-4xl text-center">
        <div className="mb-8">
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-4">
            Hi, I'm <span className="text-primary">Atharva Thapa</span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-6">
            Full-Stack Developer & Computer Science Student
          </p>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            Passionate about building innovative web applications, compilers, and ML solutions. Currently pursuing BTech
            in Computer Science at Graphic Era University with a CGPA of 8.75.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
          <Button onClick={scrollToProjects} size="lg" className="w-full sm:w-auto">
            View My Projects
          </Button>
          <Button variant="outline" size="lg" className="w-full sm:w-auto bg-transparent">
            <a href="mailto:thapaatharva0@gmail.com" className="flex items-center gap-2">
              <Mail className="h-4 w-4" />
              Get In Touch
            </a>
          </Button>
        </div>

        <div className="flex items-center justify-center gap-6">
          <a
            href="https://linkedin.com/in/atharva-thapa"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary transition-colors"
          >
            <Linkedin className="h-6 w-6" />
          </a>
          <a
            href="https://github.com/atharva-thapa"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary transition-colors"
          >
            <Github className="h-6 w-6" />
          </a>
          <a href="tel:+919759344550" className="text-muted-foreground hover:text-primary transition-colors">
            <Phone className="h-6 w-6" />
          </a>
        </div>
      </div>
    </section>
  )
}
