"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Code, Play, FileText, AlertCircle, CheckCircle, Home } from "lucide-react"

interface ParseResult {
  tokens: Array<{ type: string; value: string; line: number }>
  ast: any
  typeInference: Array<{ variable: string; type: string; line: number }>
  errors: Array<{ type: string; message: string; line: number }>
  success: boolean
}

export default function CCompilerDemo() {
  const [code, setCode] = useState(`int main() {
    int x = 10;
    float y = 3.14;
    char name[] = "Hello";
    
    if (x > 5) {
        printf("x is greater than 5");
    }
    
    return 0;
}`)

  const [result, setResult] = useState<ParseResult | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  const handleParse = async () => {
    setIsLoading(true)
    try {
      const response = await fetch("/api/parse", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code }),
      })
      const data = await response.json()
      setResult(data)
    } catch (error) {
      console.error("Parse error:", error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <Code className="h-5 w-5 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">C Compiler Demo</h1>
                <p className="text-sm text-muted-foreground">Gradually Typed C Language Parser</p>
              </div>
            </div>
            <Button variant="outline" size="sm" asChild>
              <a href="https://atharva-portfolio.vercel.app" target="_blank" rel="noopener noreferrer">
                <Home className="h-4 w-4 mr-2" />
                Portfolio
              </a>
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <section className="text-center py-8 mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Gradually Typed <span className="text-primary">C Compiler</span>
          </h1>
          <p className="text-lg text-muted-foreground mb-6 max-w-2xl mx-auto">
            A compiler front-end built with Flex and Bison supporting gradual typing, lexical parsing, AST generation,
            and type inference with comprehensive error handling.
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            <Badge variant="secondary">Flex & Bison</Badge>
            <Badge variant="secondary">Lexical Analysis</Badge>
            <Badge variant="secondary">AST Generation</Badge>
            <Badge variant="secondary">Type Inference</Badge>
            <Badge variant="secondary">Error Handling</Badge>
          </div>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Code Input */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5" />C Code Input
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Textarea
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="Enter your C code here..."
                className="min-h-[300px] font-mono text-sm"
              />
              <Button onClick={handleParse} disabled={isLoading} className="w-full mt-4">
                <Play className="h-4 w-4 mr-2" />
                {isLoading ? "Parsing..." : "Parse Code"}
              </Button>
            </CardContent>
          </Card>

          {/* Results */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                {result?.success ? (
                  <CheckCircle className="h-5 w-5 text-green-500" />
                ) : result && !result.success ? (
                  <AlertCircle className="h-5 w-5 text-red-500" />
                ) : (
                  <Code className="h-5 w-5" />
                )}
                Parse Results
              </CardTitle>
            </CardHeader>
            <CardContent>
              {result ? (
                <Tabs defaultValue="tokens" className="w-full">
                  <TabsList className="grid w-full grid-cols-4">
                    <TabsTrigger value="tokens">Tokens</TabsTrigger>
                    <TabsTrigger value="ast">AST</TabsTrigger>
                    <TabsTrigger value="types">Types</TabsTrigger>
                    <TabsTrigger value="errors">Errors</TabsTrigger>
                  </TabsList>

                  <TabsContent value="tokens" className="mt-4">
                    <div className="max-h-[250px] overflow-y-auto">
                      {result.tokens.map((token, i) => (
                        <div key={i} className="flex items-center gap-2 py-1 text-sm">
                          <Badge variant="outline" className="text-xs">
                            {token.type}
                          </Badge>
                          <code className="bg-muted px-2 py-1 rounded text-xs">{token.value}</code>
                          <span className="text-muted-foreground text-xs">Line {token.line}</span>
                        </div>
                      ))}
                    </div>
                  </TabsContent>

                  <TabsContent value="ast" className="mt-4">
                    <pre className="bg-muted p-4 rounded text-xs overflow-auto max-h-[250px]">
                      {JSON.stringify(result.ast, null, 2)}
                    </pre>
                  </TabsContent>

                  <TabsContent value="types" className="mt-4">
                    <div className="max-h-[250px] overflow-y-auto">
                      {result.typeInference.map((type, i) => (
                        <div key={i} className="flex items-center gap-2 py-1 text-sm">
                          <code className="bg-muted px-2 py-1 rounded text-xs">{type.variable}</code>
                          <Badge variant="secondary" className="text-xs">
                            {type.type}
                          </Badge>
                          <span className="text-muted-foreground text-xs">Line {type.line}</span>
                        </div>
                      ))}
                    </div>
                  </TabsContent>

                  <TabsContent value="errors" className="mt-4">
                    <div className="max-h-[250px] overflow-y-auto">
                      {result.errors.length > 0 ? (
                        result.errors.map((error, i) => (
                          <div key={i} className="flex items-start gap-2 py-2 text-sm">
                            <AlertCircle className="h-4 w-4 text-red-500 mt-0.5" />
                            <div>
                              <Badge variant="destructive" className="text-xs mb-1">
                                {error.type}
                              </Badge>
                              <p className="text-muted-foreground text-xs">
                                {error.message} (Line {error.line})
                              </p>
                            </div>
                          </div>
                        ))
                      ) : (
                        <div className="flex items-center gap-2 text-green-600">
                          <CheckCircle className="h-4 w-4" />
                          <span className="text-sm">No errors found!</span>
                        </div>
                      )}
                    </div>
                  </TabsContent>
                </Tabs>
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  <Code className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>Enter C code and click "Parse Code" to see results</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Features Section */}
        <section className="mt-16">
          <h2 className="text-2xl font-bold text-center mb-8">Compiler Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Lexical Analysis</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Tokenizes C source code using Flex, identifying keywords, operators, literals, and identifiers.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">AST Generation</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Builds Abstract Syntax Trees using Bison parser with proper precedence and associativity rules.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Type Inference</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Supports gradual typing with automatic type inference for variables and expressions.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Error Handling</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Comprehensive syntax error detection with detailed error messages and line numbers.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-card/50 mt-16">
        <div className="container mx-auto px-4 py-6">
          <div className="text-center text-sm text-muted-foreground">
            <p>© 2025 Atharva Thapa. Part of my Computer Science portfolio.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
