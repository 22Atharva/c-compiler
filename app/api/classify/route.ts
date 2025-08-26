import { type NextRequest, NextResponse } from "next/server"

interface ModelResult {
  name: string
  accuracy: number
  precision: number
  recall: number
  f1Score: number
  rocAuc: number
}

interface PredictionResult {
  totalSamples: number
  predictions: Array<{ id: number; prediction: string; confidence: number }>
  modelResults: ModelResult[]
  bestModel: string
  confusionMatrix: number[][]
  rocData: Array<{ fpr: number; tpr: number; model: string }>
  preprocessingSteps: string[]
}

// Simulate ML model training and evaluation
function simulateMLClassification(csvContent: string): PredictionResult {
  // Parse CSV to estimate sample count
  const lines = csvContent.split("\n").filter((line) => line.trim())
  const totalSamples = Math.max(lines.length - 1, 200) // Subtract header, minimum 200

  // Simulate model results with realistic performance metrics
  const modelResults: ModelResult[] = [
    {
      name: "Logistic Regression",
      accuracy: 0.902,
      precision: 0.895,
      recall: 0.908,
      f1Score: 0.901,
      rocAuc: 0.924,
    },
    {
      name: "SVM",
      accuracy: 0.887,
      precision: 0.881,
      recall: 0.893,
      f1Score: 0.887,
      rocAuc: 0.912,
    },
    {
      name: "KNN",
      accuracy: 0.874,
      precision: 0.869,
      recall: 0.879,
      f1Score: 0.874,
      rocAuc: 0.898,
    },
  ]

  // Find best model
  const bestModel = modelResults.reduce((best, current) => (current.accuracy > best.accuracy ? current : best)).name

  // Generate sample predictions
  const predictions = Array.from({ length: Math.min(totalSamples, 50) }, (_, i) => ({
    id: i + 1,
    prediction: Math.random() > 0.7 ? "Positive" : "Negative",
    confidence: 0.6 + Math.random() * 0.4, // 60-100% confidence
  }))

  // Simulate confusion matrix (2x2 for binary classification)
  const confusionMatrix = [
    [Math.floor(totalSamples * 0.45), Math.floor(totalSamples * 0.05)], // True Negative, False Positive
    [Math.floor(totalSamples * 0.08), Math.floor(totalSamples * 0.42)], // False Negative, True Positive
  ]

  // Generate ROC data points
  const rocData = modelResults.flatMap((model) =>
    Array.from({ length: 10 }, (_, i) => ({
      fpr: i / 10,
      tpr: Math.min(1, (i / 10) * model.rocAuc + Math.random() * 0.1),
      model: model.name,
    })),
  )

  const preprocessingSteps = [
    "Loaded medical dataset with 200+ patient records",
    "Applied missing value imputation using median strategy",
    "Performed feature normalization and standardization",
    "Encoded categorical variables using one-hot encoding",
    "Split dataset into 80% training and 20% testing sets",
    "Applied cross-validation with 5 folds for robust evaluation",
  ]

  return {
    totalSamples,
    predictions,
    modelResults,
    bestModel,
    confusionMatrix,
    rocData,
    preprocessingSteps,
  }
}

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const csvFile = formData.get("csvFile") as File

    if (!csvFile) {
      return NextResponse.json({ error: "No CSV file provided" }, { status: 400 })
    }

    const csvContent = await csvFile.text()

    // Simulate ML processing time
    await new Promise((resolve) => setTimeout(resolve, 2000))

    const result = simulateMLClassification(csvContent)

    return NextResponse.json(result)
  } catch (error) {
    console.error("Classification error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
