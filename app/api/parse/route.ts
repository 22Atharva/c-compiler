import { type NextRequest, NextResponse } from "next/server"

interface Token {
  type: string
  value: string
  line: number
}

interface ASTNode {
  type: string
  value?: string
  children?: ASTNode[]
  line?: number
}

interface TypeInference {
  variable: string
  type: string
  line: number
}

interface ParseError {
  message: string
  line: number
  type: "error" | "warning"
}

// Simulated lexical analyzer
function tokenize(code: string): Token[] {
  const tokens: Token[] = []
  const lines = code.split("\n")

  const tokenPatterns = [
    { type: "KEYWORD", pattern: /\b(int|float|char|if|else|while|for|return|printf)\b/ },
    { type: "IDENTIFIER", pattern: /\b[a-zA-Z_][a-zA-Z0-9_]*\b/ },
    { type: "NUMBER", pattern: /\b\d+(\.\d+)?\b/ },
    { type: "STRING", pattern: /"[^"]*"/ },
    { type: "OPERATOR", pattern: /[+\-*/%=<>!&|]/ },
    { type: "PUNCTUATION", pattern: /[(){};,]/ },
    { type: "WHITESPACE", pattern: /\s+/ },
  ]

  lines.forEach((line, lineIndex) => {
    let position = 0
    while (position < line.length) {
      let matched = false

      for (const { type, pattern } of tokenPatterns) {
        const match = line.slice(position).match(pattern)
        if (match && match.index === 0) {
          if (type !== "WHITESPACE") {
            tokens.push({
              type,
              value: match[0],
              line: lineIndex + 1,
            })
          }
          position += match[0].length
          matched = true
          break
        }
      }

      if (!matched) {
        position++
      }
    }
  })

  return tokens
}

// Simulated AST generator
function generateAST(tokens: Token[]): ASTNode {
  const ast: ASTNode = {
    type: "Program",
    children: [],
  }

  let i = 0
  while (i < tokens.length) {
    if (tokens[i]?.type === "KEYWORD" && tokens[i]?.value === "int" && tokens[i + 1]?.value === "main") {
      const functionNode: ASTNode = {
        type: "FunctionDeclaration",
        value: "main",
        line: tokens[i]?.line,
        children: [],
      }

      // Skip to function body
      while (i < tokens.length && tokens[i]?.value !== "{") {
        i++
      }
      i++ // Skip opening brace

      // Parse function body
      while (i < tokens.length && tokens[i]?.value !== "}") {
        if (tokens[i]?.type === "KEYWORD" && ["int", "float", "char"].includes(tokens[i]?.value || "")) {
          const varDecl: ASTNode = {
            type: "VariableDeclaration",
            value: tokens[i + 1]?.value,
            line: tokens[i]?.line,
            children: [
              {
                type: "Type",
                value: tokens[i]?.value,
              },
            ],
          }
          functionNode.children?.push(varDecl)
        }
        i++
      }

      ast.children?.push(functionNode)
    }
    i++
  }

  return ast
}

// Simulated type inference
function inferTypes(tokens: Token[]): TypeInference[] {
  const typeInferences: TypeInference[] = []

  for (let i = 0; i < tokens.length - 1; i++) {
    if (tokens[i]?.type === "KEYWORD" && ["int", "float", "char"].includes(tokens[i]?.value || "")) {
      const nextToken = tokens[i + 1]
      if (nextToken?.type === "IDENTIFIER") {
        let inferredType = tokens[i]?.value || ""

        // Check if it's a pointer
        if (i + 2 < tokens.length && tokens[i + 2]?.value === "*") {
          inferredType += "*"
        }

        typeInferences.push({
          variable: nextToken.value,
          type: inferredType,
          line: nextToken.line,
        })
      }
    }
  }

  return typeInferences
}

// Simulated error checking
function checkErrors(tokens: Token[], code: string): ParseError[] {
  const errors: ParseError[] = []
  const lines = code.split("\n")

  // Check for missing semicolons
  lines.forEach((line, index) => {
    const trimmed = line.trim()
    if (
      trimmed &&
      !trimmed.endsWith(";") &&
      !trimmed.endsWith("{") &&
      !trimmed.endsWith("}") &&
      !trimmed.startsWith("//") &&
      !trimmed.includes("if") &&
      !trimmed.includes("else") &&
      trimmed !== ""
    ) {
      errors.push({
        message: "Missing semicolon at end of statement",
        line: index + 1,
        type: "warning",
      })
    }
  })

  // Check for undefined variables (simplified)
  const declaredVars = new Set<string>()
  const usedVars = new Set<string>()

  tokens.forEach((token, index) => {
    if (token.type === "KEYWORD" && ["int", "float", "char"].includes(token.value)) {
      const nextToken = tokens[index + 1]
      if (nextToken?.type === "IDENTIFIER") {
        declaredVars.add(nextToken.value)
      }
    } else if (token.type === "IDENTIFIER" && !["main", "printf"].includes(token.value)) {
      usedVars.add(token.value)
    }
  })

  usedVars.forEach((varName) => {
    if (!declaredVars.has(varName)) {
      errors.push({
        message: `Undefined variable '${varName}'`,
        line: 1, // Simplified line detection
        type: "error",
      })
    }
  })

  return errors
}

export async function POST(request: NextRequest) {
  try {
    const { code } = await request.json()

    if (!code || typeof code !== "string") {
      return NextResponse.json({ error: "Invalid code input" }, { status: 400 })
    }

    // Simulate processing time
    await new Promise((resolve) => setTimeout(resolve, 500))

    const tokens = tokenize(code)
    const ast = generateAST(tokens)
    const typeInference = inferTypes(tokens)
    const errors = checkErrors(tokens, code)

    return NextResponse.json({
      tokens,
      ast,
      typeInference,
      errors,
    })
  } catch (error) {
    console.error("Parse API error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
