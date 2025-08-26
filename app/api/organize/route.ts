import { type NextRequest, NextResponse } from "next/server"

interface FileCategory {
  name: string
  size: number
  type: string
  category: string
  lastModified: number
}

interface OrganizationResult {
  totalFiles: number
  categorizedFiles: FileCategory[]
  categories: Record<string, number>
  timeSaved: number
  errors: Array<{ file: string; error: string }>
}

// File categorization logic based on extensions
function categorizeFile(fileName: string, fileType: string): string {
  const extension = fileName.split(".").pop()?.toLowerCase() || ""

  const categories = {
    Documents: ["pdf", "doc", "docx", "txt", "rtf", "odt", "xls", "xlsx", "ppt", "pptx"],
    Images: ["jpg", "jpeg", "png", "gif", "bmp", "svg", "webp", "ico", "tiff"],
    Audio: ["mp3", "wav", "flac", "aac", "ogg", "wma", "m4a"],
    Video: ["mp4", "avi", "mkv", "mov", "wmv", "flv", "webm", "m4v"],
    Archives: ["zip", "rar", "7z", "tar", "gz", "bz2", "xz"],
    Code: ["js", "ts", "jsx", "tsx", "py", "java", "cpp", "c", "html", "css", "php", "rb", "go", "rs"],
  }

  for (const [category, extensions] of Object.entries(categories)) {
    if (extensions.includes(extension)) {
      return category
    }
  }

  return "Other"
}

// Simulate file processing with potential errors
function processFiles(files: File[]): OrganizationResult {
  const categorizedFiles: FileCategory[] = []
  const categories: Record<string, number> = {}
  const errors: Array<{ file: string; error: string }> = []

  files.forEach((file) => {
    try {
      // Simulate potential errors for certain file types
      if (file.name.includes("corrupted") || file.size === 0) {
        errors.push({
          file: file.name,
          error: "File appears to be corrupted or empty",
        })
        return
      }

      if (file.name.length > 255) {
        errors.push({
          file: file.name,
          error: "Filename too long (exceeds 255 characters)",
        })
        return
      }

      const category = categorizeFile(file.name, file.type)

      categorizedFiles.push({
        name: file.name,
        size: file.size,
        type: file.type,
        category,
        lastModified: file.lastModified,
      })

      categories[category] = (categories[category] || 0) + 1
    } catch (error) {
      errors.push({
        file: file.name,
        error: "Unexpected error during processing",
      })
    }
  })

  // Calculate time saved (approximately 1 minute per 10 files)
  const timeSaved = Math.round((files.length / 10) * 0.017 * 100) / 100 // Convert to hours

  return {
    totalFiles: files.length,
    categorizedFiles,
    categories,
    timeSaved,
    errors,
  }
}

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const files = formData.getAll("files") as File[]

    if (!files || files.length === 0) {
      return NextResponse.json({ error: "No files provided" }, { status: 400 })
    }

    // Simulate processing time
    await new Promise((resolve) => setTimeout(resolve, 1000))

    const result = processFiles(files)

    return NextResponse.json(result)
  } catch (error) {
    console.error("File organization error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
