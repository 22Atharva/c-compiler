"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ExternalLink, Linkedin, Mail, GraduationCap, Briefcase, Code, Brain, FileText, Server } from "lucide-react"

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <Code className="h-5 w-5 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">Atharva Thapa</h1>
                <p className="text-sm text-muted-foreground">Full Stack Developer</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" asChild>
                <a href="https://linkedin.com/in/atharva-thapa" target="_blank" rel="noopener noreferrer">
                  <Linkedin className="h-4 w-4 mr-2" />
                  LinkedIn
                </a>
              </Button>
              <Button variant="outline" size="sm" asChild>
                <a href="mailto:thapaatharva0@gmail.com">
                  <Mail className="h-4 w-4 mr-2" />
                  Contact
                </a>
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <section className="text-center py-12 mb-16">
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
            Hi, I'm <span className="text-primary">Atharva Thapa</span>
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            Computer Science Engineering student at Graphic Era University with expertise in full-stack development and
            machine learning. Currently maintaining a CGPA of 8.65.
          </p>
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            <Badge variant="secondary">React.js</Badge>
            <Badge variant="secondary">Node.js</Badge>
            <Badge variant="secondary">Python</Badge>
            <Badge variant="secondary">MySQL</Badge>
            <Badge variant="secondary">Learning ML</Badge>
          </div>
        </section>

        {/* Work Experience */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-8">Work Experience</h2>
          <Card className="max-w-4xl mx-auto">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <Briefcase className="h-5 w-5" />
                    Web Development Intern
                  </CardTitle>
                  <p className="text-lg font-semibold text-primary">Oil And Natural Gas Corporation (ONGC)</p>
                  <p className="text-muted-foreground">May 2025 – June 2025 • Remote</p>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-muted-foreground">
                <li>• Configured role-based authentication using LDAP for Admin, Manager, and User access levels</li>
                <li>
                  • Built and deployed dynamic dashboards using Node.js, Express.js, and MySQL, reducing report
                  generation time by 30%
                </li>
                <li>• Authored RESTful APIs supporting 5+ budget workflows with modular integration potential</li>
              </ul>
            </CardContent>
          </Card>
        </section>

        {/* Projects */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-8">Featured Projects</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="group hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Server className="h-5 w-5" />
                  BERMS - Budget Management System
                </CardTitle>
                <p className="text-muted-foreground">
                  Enterprise budget and expense reporting system built during ONGC internship
                </p>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="outline">Node.js</Badge>
                    <Badge variant="outline">Express.js</Badge>
                    <Badge variant="outline">MySQL</Badge>
                    <Badge variant="outline">LDAP Auth</Badge>
                  </div>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Role-based authentication with LDAP integration</li>
                    <li>• Dynamic dashboards with real-time reporting</li>
                    <li>• RESTful APIs for budget workflow management</li>
                  </ul>
                  <Button asChild className="w-full">
                    <a href="https://berms-app.vercel.app" target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="h-4 w-4 mr-2" />
                      View Live Demo
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Code className="h-5 w-5" />
                  Gradually Typed C Compiler
                </CardTitle>
                <p className="text-muted-foreground">
                  Compiler front-end with lexical parsing, AST generation, and type inference
                </p>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="outline">Flex</Badge>
                    <Badge variant="outline">Bison</Badge>
                    <Badge variant="outline">C</Badge>
                    <Badge variant="outline">Parsing</Badge>
                  </div>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Lexical parsing with 40+ test cases</li>
                    <li>• AST generation and type inference</li>
                    <li>• Custom syntax error handlers</li>
                  </ul>
                  <Button asChild className="w-full">
                    <a href="https://c-compiler-ten.vercel.app/" target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="h-4 w-4 mr-2" />
                      View Live Demo
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5" />
                  File Management Automation
                </CardTitle>
                <p className="text-muted-foreground">
                  Python-based file organization tool with intelligent categorization
                </p>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="outline">Python</Badge>
                    <Badge variant="outline">File System</Badge>
                    <Badge variant="outline">Automation</Badge>
                  </div>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Automated organization of 500+ files</li>
                    <li>• Exception handling for edge cases</li>
                    <li>• Saves 3+ hours per week for users</li>
                  </ul>
                  <Button asChild className="w-full">
                    <a href="https://file-automation-app-inky.vercel.app" target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="h-4 w-4 mr-2" />
                      View Live Demo
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Brain className="h-5 w-5" />
                  Lung Cancer Classifier
                </CardTitle>
                <p className="text-muted-foreground">
                  Machine learning model with 90% accuracy using multiple algorithms
                </p>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="outline">Python</Badge>
                    <Badge variant="outline">Scikit-learn</Badge>
                    <Badge variant="outline">ML</Badge>
                    <Badge variant="outline">Data Analysis</Badge>
                  </div>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• 90% accuracy with cross-validation</li>
                    <li>• ROC-AUC curves and confusion matrices</li>
                    <li>• Logistic Regression, SVM, KNN comparison</li>
                  </ul>
                  <Button asChild className="w-full">
                    <a href="https://ml-lung-cancer-classifier.vercel.app" target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="h-4 w-4 mr-2" />
                      View Live Demo
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Education */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-8">Education</h2>
          <div className="max-w-4xl mx-auto space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <GraduationCap className="h-5 w-5" />
                  BTech in Computer Science and Engineering
                </CardTitle>
                <p className="text-lg font-semibold text-primary">Graphic Era University, Dehradun</p>
                <p className="text-muted-foreground">2022 – Present • CGPA: 8.65</p>
              </CardHeader>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>I.S.C. (Class XII)</CardTitle>
                  <p className="text-primary">Seven Oaks School, Dehradun</p>
                  <p className="text-muted-foreground">2022 • 87.2%</p>
                </CardHeader>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>I.C.S.E. (Class X)</CardTitle>
                  <p className="text-primary">Seven Oaks School, Dehradun</p>
                  <p className="text-muted-foreground">2020 • 85.33%</p>
                </CardHeader>
              </Card>
            </div>
          </div>
        </section>

        {/* Technical Skills */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-8">Technical Skills</h2>
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Languages</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="secondary">C++</Badge>
                    <Badge variant="secondary">C</Badge>
                    <Badge variant="secondary">Java</Badge>
                    <Badge variant="secondary">JavaScript</Badge>
                    <Badge variant="secondary">Python</Badge>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Frontend</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="secondary">HTML5</Badge>
                    <Badge variant="secondary">CSS3</Badge>
                    <Badge variant="secondary">TailwindCSS</Badge>
                    <Badge variant="secondary">Bootstrap</Badge>
                    <Badge variant="secondary">React.js</Badge>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Backend</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="secondary">Node.js</Badge>
                    <Badge variant="secondary">Express.js</Badge>
                    <Badge variant="secondary">REST APIs</Badge>
                    <Badge variant="secondary">JWT Auth</Badge>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Tools & DB</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="secondary">MySQL</Badge>
                    <Badge variant="secondary">MongoDB</Badge>
                    <Badge variant="secondary">Git</Badge>
                    <Badge variant="secondary">VS Code</Badge>
                    <Badge variant="secondary">GDB</Badge>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Achievements */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-8">Achievements & Leadership</h2>
          <div className="max-w-4xl mx-auto">
            <Card>
              <CardContent className="pt-6">
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                    Solved over 100+ LeetCode questions, including 70+ medium and 15+ hard questions
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                    Managed Grafest Hackathon operations
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                    Facilitated workshops as Technical Club Coordinator on Git, Web Dev, and APIs
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Contact */}
        <section className="text-center">
          <h2 className="text-3xl font-bold mb-8">Let's Connect</h2>
          <div className="flex flex-wrap justify-center gap-4">
            <Button size="lg" asChild>
              <a href="mailto:thapaatharva0@gmail.com">
                <Mail className="h-5 w-5 mr-2" />
                Email Me
              </a>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <a href="https://linkedin.com/in/atharva-thapa" target="_blank" rel="noopener noreferrer">
                <Linkedin className="h-5 w-5 mr-2" />
                LinkedIn
              </a>
            </Button>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-card/50 mt-16">
        <div className="container mx-auto px-4 py-6">
          <div className="text-center text-sm text-muted-foreground">
            <p>© 2025 Atharva Thapa. Computer Science Engineering Student at Graphic Era University.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
