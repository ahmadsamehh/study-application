import { type NextRequest, NextResponse } from "next/server"

// In a real application, you would use a database
// For now, we'll use a simple in-memory storage that matches the admin API
const submissions: any[] = []

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { firstName, lastName, email, phone, major } = body

    const submission = {
      id: Date.now().toString(),
      name: `${firstName} ${lastName}`,
      email: email,
      phone: phone,
      field: major,
      message: `طلب استشارة للتخصص: ${major}`,
      submittedAt: new Date().toISOString(),
    }

    // Add to submissions array (shared with admin API)
    submissions.push(submission)

    try {
      await fetch(`${request.nextUrl.origin}/api/admin/submissions`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(submission),
      })
    } catch (error) {
      console.error("Error saving to admin submissions:", error)
    }

    // إنشاء محتوى الإيميل
    const emailContent = `
      طلب استشارة جديد من موقع ZAD Edugate
      
      بيانات الطالب:
      - الاسم: ${firstName} ${lastName}
      - البريد الإلكتروني: ${email}
      - رقم الهاتف: ${phone}
      - التخصص المرغوب: ${major}
      
      تاريخ الطلب: ${new Date().toLocaleString("ar-EG")}
      
      يرجى التواصل مع الطالب في أقرب وقت ممكن.
    `

    const whatsappMessage = `🎓 *طلب استشارة جديد - ZAD Edugate*

📝 *بيانات الطالب:*
👤 الاسم: ${firstName} ${lastName}
📧 الإيميل: ${email}
📱 الهاتف: ${phone}
🎯 التخصص: ${major}

📅 التاريخ: ${new Date().toLocaleString("ar-EG")}

⚡ يرجى التواصل مع الطالب في أقرب وقت ممكن.`

    const sendWhatsAppMessage = async (message: string) => {
      try {
        // يمكنك استخدام WhatsApp Business API أو خدمة مثل Twilio
        // هذا مثال باستخدام WhatsApp Web API (يتطلب إعداد خدمة خارجية)

        const whatsappNumber = "201080360400" // رقم الواتساب

        // مؤقتاً سنطبع الرسالة في الكونسول
        console.log("WhatsApp Message to", whatsappNumber, ":", message)

        // يمكنك إضافة كود الإرسال الفعلي هنا
        // مثال باستخدام خدمة خارجية:
        /*
        const response = await fetch('https://api.whatsapp-service.com/send', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': 'Bearer YOUR_API_KEY'
          },
          body: JSON.stringify({
            to: whatsappNumber,
            message: message
          })
        })
        */

        return true
      } catch (error) {
        console.error("Error sending WhatsApp message:", error)
        return false
      }
    }

    const sendEmailToBothAddresses = async (content: string) => {
      try {
        const emailAddresses = ["zadedugatez@gmail.com", "asaadm96@gmail.com"]

        console.log("Sending email to:", emailAddresses)
        console.log("Email content:", content)

        // يمكنك هنا إضافة كود إرسال الإيميل الفعلي
        // مثال باستخدام خدمة إرسال الإيميلات:
        /*
        for (const emailAddress of emailAddresses) {
          await sendEmail({
            to: emailAddress,
            subject: 'طلب استشارة جديد - ZAD Edugate',
            text: content
          })
        }
        */

        return true
      } catch (error) {
        console.error("Error sending emails:", error)
        return false
      }
    }

    console.log("New contact form submission:", {
      firstName,
      lastName,
      email,
      phone,
      major,
      timestamp: new Date().toISOString(),
    })

    // Send WhatsApp message
    await sendWhatsAppMessage(whatsappMessage)

    await sendEmailToBothAddresses(emailContent)

    return NextResponse.json({
      success: true,
      message: "تم إرسال طلبك بنجاح! سنتواصل معك خلال 24 ساعة.",
    })
  } catch (error) {
    console.error("Error processing contact form:", error)
    return NextResponse.json(
      { success: false, message: "حدث خطأ في إرسال الطلب. يرجى المحاولة مرة أخرى." },
      { status: 500 },
    )
  }
}
