"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const faqs = [
  {
    question: "ما هي تكلفة الدراسة في مصر للطلاب الوافدين؟",
    answer: "تتراوح تكلفة الدراسة في الجامعات المصرية الحكومية من 1500 إلى 6000 دولار سنوياً حسب التخصص. الجامعات الخاصة تتراوح من 3000 إلى 15000 دولار سنوياً. نحن في ZAD Edugate نساعدك في اختيار الجامعة المناسبة لميزانيتك.",
  },
  {
    question: "كيف يمكنني التسجيل في الجامعات المصرية؟",
    answer: "عملية التسجيل تتم من خلال تقديم المستندات المطلوبة (الشهادة الثانوية، جواز السفر، صور شخصية) إلى الجامعة المختارة. نحن نقدم خدمة التسجيل الكاملة ونضمن قبولك في الجامعة المناسبة.",
  },
  {
    question: "هل الشهادات المصرية معترف بها دولياً؟",
    answer: "نعم، الشهادات من الجامعات المصرية الحكومية معترف بها دولياً من قبل معظم الدول العربية والأفريقية. جامعات مثل القاهرة وعين شمس والإسكندرية معتمدة عالمياً.",
  },
  {
    question: "ما هي المستندات المطلوبة للدراسة في مصر؟",
    answer: "المستندات الأساسية: شهادة الثانوية العامة مصدقة، جواز سفر ساري، صور شخصية، شهادة ميلاد، شهادة صحية. نحن نساعدك في توثيق جميع المستندات المطلوبة.",
  },
  {
    question: "كم تستغرق عملية القبول في الجامعات المصرية؟",
    answer: "عادة تستغرق عملية القبول من 2 إلى 4 أسابيع بعد تقديم المستندات الكاملة. مع خدماتنا، نضمن تسريع العملية والمتابعة المستمرة حتى الحصول على القبول.",
  }
]

export default function FAQSchema() {
  // SEO Keywords for better search visibility
  const seoKeywords = [
    "ادرس في مصر",
    "منصة ادرس في مصر",
    "كيفية الدراسة في مصر",
    "الجامعات المتاحة للدراسة في مصر",
    "المدارس المتاحة للوافدين للدراسة في مصر",
    "التقديم للدراسة في الجامعات المصرية للوافدين",
    "شروط القبول في الجامعات المصرية للطلاب الأجانب",
    "أفضل الجامعات في مصر للوافدين",
    "الدراسة في مصر معترف بها دوليًا",
    "الدراسة في مصر للوافدين 2025/2026",
    "رسوم الدراسة في الجامعات المصرية للأجانب",
    "الأوراق المطلوبة للتقديم في جامعة القاهرة للوافدين",
    "تأشيرة دراسة في مصر",
    "متطلبات القبول في كليات الطب والهندسة للوافدين",
    "تنسيق الوافدين في مصر",
    "رسوم دراسة الطب في الجامعات المصرية للوافدين",
    "أرخص الجامعات في مصر للطلاب الأجانب",
    "منح دراسية للوافدين في مصر",
    "تكلفة المعيشة للطلاب في القاهرة",
    "دراسة الطب في مصر للوافدين",
    "الكليات المتاحة للوافدين في مصر",
    "دراسة الصيدلة والهندسة باللغة الإنجليزية في مصر",
    "الجامعات الحكومية والخاصة في مصر",
    "ترتيب الجامعات المصرية عالميًا",
    "جامعة عين شمس للوافدين",
    "إقامة دراسية في مصر",
    "الدراسة في مصر للسودانيين",
    "الدراسة في مصر لليمنيين",
    "الدراسة في مصر للسوريين",
    "الدراسة في مصر للفلسطينيين",
    "الدراسة في مصر للعراقيين",
    "الدراسة في مصر لليبيين",
    "شروط التقديم للدكتوراه في جامعة القاهرة",
    "الموافقة الأمنية للدراسة في مصر",
    "البورد العربي في مصر",
    "الزمالة المصرية",
    "دراسة الذكاء الاصطناعي في مصر",
    "مدة دراسة بكالوريوس طب في مصر",
    "شروط القبول لثانوية IGCSE في الجامعات المصرية",
    "شروط القبول للثانوية الأمريكية في مصر",
    "شروط القبول للثانوية البريطانية في مصر",
    "التسجيل في مدارس لغات بمصر",
    "التقديم للمدارس الدولية في مصر",
    "جامعة الملك سلمان الدولية"
  ]

  // Generate FAQ Schema for SEO
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    about: {
      "@type": "Thing",
      name: "الدراسة في مصر للطلاب الوافدين",
      description: "معلومات شاملة عن الدراسة في مصر للطلاب الأجانب والوافدين، التسجيل في الجامعات المصرية، الرسوم الدراسية، والإقامة"
    },
    keywords: seoKeywords.join(", "),
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  }

  return (
    <section id="faq" className="py-20 px-4 bg-white" aria-labelledby="faq-heading">
      {/* FAQ Schema for Google */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="container mx-auto max-w-4xl">
        <header className="text-center mb-12">
          <h2 id="faq-heading" className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
            الأسئلة الشائعة
          </h2>
          <p className="text-lg text-muted-foreground">
            إجابات على أكثر الأسئلة شيوعاً حول الدراسة في مصر
          </p>
        </header>

        <Card>
          <CardHeader>
            <CardTitle className="text-xl">كل ما تحتاج معرفته عن الدراسة في مصر</CardTitle>
          </CardHeader>
          <CardContent>
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`}>
                  <AccordionTrigger className="text-right text-base font-semibold">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-right text-muted-foreground leading-relaxed">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </CardContent>
        </Card>

        <div className="mt-8 text-center">
          <p className="text-muted-foreground mb-4">لم تجد إجابة لسؤالك؟</p>
          <a
            href="#contact"
            className="inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-6 py-2"
          >
            تواصل معنا الآن
          </a>
        </div>
      </div>
    </section>
  )
}
