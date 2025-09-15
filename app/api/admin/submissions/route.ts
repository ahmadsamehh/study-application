import { type NextRequest, NextResponse } from "next/server"

// In a real application, you would use a database
// For now, we'll use a simple in-memory storage
const submissions: any[] = []

export async function GET(request: NextRequest) {
  try {
    // In a real app, you would verify admin authentication here
    return NextResponse.json({
      success: true,
      submissions: submissions.sort((a, b) => new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime()),
    })
  } catch (error) {
    console.error("Error fetching submissions:", error)
    return NextResponse.json({ success: false, error: "فشل في تحميل البيانات" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const data = await request.json()

    const submission = {
      id: Date.now().toString(),
      name: data.name,
      email: data.email,
      phone: data.phone,
      field: data.field,
      message: data.message,
      submittedAt: new Date().toISOString(),
    }

    submissions.push(submission)

    return NextResponse.json({ success: true, submission })
  } catch (error) {
    console.error("Error saving submission:", error)
    return NextResponse.json({ success: false, error: "فشل في حفظ البيانات" }, { status: 500 })
  }
}
