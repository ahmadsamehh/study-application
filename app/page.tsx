"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  GraduationCap,
  Users,
  Award,
  Phone,
  Mail,
  Star,
  FileText,
  Home,
  Scale,
  Facebook,
  MessageCircle,
  Settings,
  Instagram,
  Camera,
} from "lucide-react"
import ContactForm from "@/components/contact-form"
import AdminLogin from "@/components/admin-login"
import LanguageSelector from "@/components/language-selector"
import FAQSchema from "@/components/faq-schema"
import { useRouter } from "next/navigation"
import { getTranslation, type Language } from "@/lib/translations"

export default function HomePage() {
  const [showAdminLogin, setShowAdminLogin] = useState(false)
  const [currentLanguage, setCurrentLanguage] = useState<Language>("ar")
  const router = useRouter()

  useEffect(() => {
    const isRTL = currentLanguage === "ar"
    document.documentElement.dir = isRTL ? "rtl" : "ltr"
    document.documentElement.lang = currentLanguage
  }, [currentLanguage])

  const handleAdminLogin = () => {
    router.push("/admin")
  }

  const t = (key: keyof typeof import("@/lib/translations").translations.ar) => getTranslation(currentLanguage, key)

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-blue-100">
        <div className="container mx-auto px-4 py-4">
          <nav className="flex items-center justify-between" role="navigation" aria-label="التنقل الرئيسي">
            <div className="flex items-center gap-4">
              <LanguageSelector currentLanguage={currentLanguage} onLanguageChange={setCurrentLanguage} />
            </div>

            <div className="flex items-center gap-2">
              <img
                src="/zad-logo.jpeg"
                alt="شعار ZAD Edugate - شركة الدراسة في الجامعات المصرية"
                className="h-12 w-auto"
              />
            </div>
            <div className="hidden md:flex items-center gap-6">
              <a href="#services" className="text-foreground hover:text-primary transition-colors">
                {t("services")}
              </a>
              <a href="#about" className="text-foreground hover:text-primary transition-colors">
                {t("aboutUs")}
              </a>
              <a href="#testimonials" className="text-foreground hover:text-primary transition-colors">
                {t("testimonials")}
              </a>
              <a href="#contact" className="text-foreground hover:text-primary transition-colors">
                {t("contactUs")}
              </a>
            </div>
            <div className="flex items-center gap-3">
              <a
                href="https://www.facebook.com/zadedugate11"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-blue-600 hover:bg-blue-700 rounded-full flex items-center justify-center transition-colors"
                aria-label="تابعنا على فيسبوك"
              >
                <Facebook className="h-5 w-5 text-white" />
              </a>
              <a
                href="https://wa.me/201080360400"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-green-500 hover:bg-green-600 rounded-full flex items-center justify-center transition-colors"
                aria-label="تواصل معنا عبر واتساب"
              >
                <MessageCircle className="h-5 w-5 text-white" />
              </a>
              <a
                href="tel:201080360400"
                className="w-10 h-10 bg-primary hover:bg-accent rounded-full flex items-center justify-center transition-colors"
                aria-label="اتصل بنا"
              >
                <Phone className="h-5 w-5 text-white" />
              </a>
              <Button
                className="bg-primary hover:bg-accent transition-colors ml-2"
                onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
                aria-label="فتح استمارة التواصل المجانية"
              >
                {t("freeForm")}
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="text-slate-500 hover:text-slate-700 px-2 py-1 text-xs"
                onClick={() => setShowAdminLogin(true)}
                aria-label="تسجيل دخول الإدارة"
              >
                <Settings className="h-3 w-3 mr-1" />
                {t("admin")}
              </Button>
            </div>
          </nav>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="py-20 px-4 relative" aria-labelledby="hero-heading">
          <div className="container mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className={`text-center ${currentLanguage === "ar" ? "lg:text-right" : "lg:text-left"}`}>
                <Badge className="mb-6 bg-blue-100 text-primary hover:bg-blue-200">{t("heroBadge")}</Badge>
                <h1
                  id="hero-heading"
                  className="text-4xl md:text-6xl font-serif font-bold text-foreground mb-6 leading-tight"
                >
                  {t("heroTitle")}
                  <span className="text-primary block">{t("heroSubtitle")}</span>
                </h1>
                <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                  {t("heroDescription")}
                </p>
                <div
                  className={`flex flex-col sm:flex-row gap-4 ${currentLanguage === "ar" ? "justify-center lg:justify-start" : "justify-center lg:justify-start"}`}
                >
                  <Button
                    size="lg"
                    className="bg-primary hover:bg-accent transition-all duration-300 transform hover:scale-105"
                    onClick={() => document.getElementById("universities")?.scrollIntoView({ behavior: "smooth" })}
                    aria-label="اكتشف الجامعات المصرية المعتمدة"
                  >
                    {t("startJourney")}
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-primary text-primary hover:bg-primary hover:text-white transition-all duration-300 bg-transparent"
                    onClick={() => document.getElementById("services")?.scrollIntoView({ behavior: "smooth" })}
                    aria-label="تعرف على خدماتنا المتميزة"
                  >
                    {t("learnServices")}
                  </Button>
                </div>
              </div>
              <div className="relative">
                <img
                  src="/study-egypt-banner.jpeg"
                  alt="الدراسة في مصر - أهرامات الجيزة مع شعار Study in Egypt وهاشتاج #Study_in_Egypt"
                  className="rounded-lg shadow-2xl w-full max-w-lg mx-auto"
                  loading="eager"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Universities Section */}
        <section
          id="universities"
          className="py-20 px-4 bg-gradient-to-r from-blue-50 to-indigo-50"
          aria-labelledby="universities-heading"
        >
          <div className="container mx-auto">
            <header className="text-center mb-16">
              <h2 id="universities-heading" className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
                {t("universitiesTitle")}
              </h2>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto">{t("universitiesDescription")}</p>
            </header>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8" role="list">
              <article
                className="hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border-blue-200"
                role="listitem"
              >
                <Card>
                  <CardHeader>
                    <CardTitle className="font-serif text-xl text-primary">{t("cairoUniversity")}</CardTitle>
                    <CardDescription>{t("cairoUniversityDesc")}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">{t("globalRanking")}</span>
                        <span className="text-sm font-semibold text-primary">601-650</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">{t("facultiesCount")}</span>
                        <span className="text-sm font-semibold">20+ {t("faculties")}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">{t("specializations")}</span>
                        <span className="text-sm font-semibold">150+ {t("specialization")}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </article>

              {/* Added semantic article tags and proper structure for other university cards */}
              <article
                className="hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border-blue-200"
                role="listitem"
              >
                <Card>
                  <CardHeader>
                    <CardTitle className="font-serif text-xl text-primary">{t("ainShamsUniversity")}</CardTitle>
                    <CardDescription>{t("ainShamsUniversityDesc")}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">{t("globalRanking")}</span>
                        <span className="text-sm font-semibold text-primary">651-700</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">{t("facultiesCount")}</span>
                        <span className="text-sm font-semibold">15+ {t("faculties")}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">{t("specializations")}</span>
                        <span className="text-sm font-semibold">120+ {t("specialization")}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </article>

              <article
                className="hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border-blue-200"
                role="listitem"
              >
                <Card>
                  <CardHeader>
                    <CardTitle className="font-serif text-xl text-primary">{t("aucUniversity")}</CardTitle>
                    <CardDescription>{t("aucUniversityDesc")}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">{t("globalRanking")}</span>
                        <span className="text-sm font-semibold text-primary">395</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">{t("facultiesCount")}</span>
                        <span className="text-sm font-semibold">5 {t("schools")}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">{t("specializations")}</span>
                        <span className="text-sm font-semibold">40+ {t("specialization")}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </article>

              <article
                className="hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border-blue-200"
                role="listitem"
              >
                <Card>
                  <CardHeader>
                    <CardTitle className="font-serif text-xl text-primary">{t("alexandriaUniversity")}</CardTitle>
                    <CardDescription>{t("alexandriaUniversityDesc")}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">{t("globalRanking")}</span>
                        <span className="text-sm font-semibold text-primary">701-750</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">{t("facultiesCount")}</span>
                        <span className="text-sm font-semibold">22+ {t("faculties")}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">{t("specializations")}</span>
                        <span className="text-sm font-semibold">130+ {t("specialization")}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </article>

              <article
                className="hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border-blue-200"
                role="listitem"
              >
                <Card>
                  <CardHeader>
                    <CardTitle className="font-serif text-xl text-primary">{t("assiutUniversity")}</CardTitle>
                    <CardDescription>{t("assiutUniversityDesc")}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">{t("localRanking")}</span>
                        <span className="text-sm font-semibold text-primary">{t("rank")} 5</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">{t("facultiesCount")}</span>
                        <span className="text-sm font-semibold">16+ {t("faculties")}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">{t("specializations")}</span>
                        <span className="text-sm font-semibold">100+ {t("specialization")}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </article>

              <article
                className="hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border-blue-200"
                role="listitem"
              >
                <Card>
                  <CardHeader>
                    <CardTitle className="font-serif text-xl text-primary">{t("mansouraUniversity")}</CardTitle>
                    <CardDescription>{t("mansouraUniversityDesc")}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">{t("localRanking")}</span>
                        <span className="text-sm font-semibold text-primary">{t("rank")} 6</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">{t("facultiesCount")}</span>
                        <span className="text-sm font-semibold">18+ {t("faculties")}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">{t("specializations")}</span>
                        <span className="text-sm font-semibold">110+ {t("specialization")}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </article>
            </div>

            <div className="mt-16 text-center">
              <div
                className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto"
                role="list"
                aria-label="إحصائيات الجامعات المصرية"
              >
                <div className="text-center" role="listitem">
                  <div className="text-3xl font-bold text-primary mb-2">25+</div>
                  <div className="text-muted-foreground">{t("accreditedUniversities")}</div>
                </div>
                <div className="text-center" role="listitem">
                  <div className="text-3xl font-bold text-primary mb-2">500+</div>
                  <div className="text-muted-foreground">{t("availableSpecializations")}</div>
                </div>
                <div className="text-center" role="listitem">
                  <div className="text-3xl font-bold text-primary mb-2">95%</div>
                  <div className="text-muted-foreground">{t("acceptanceRate")}</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="py-20 px-4 bg-blue-50/50" aria-labelledby="services-heading">
          <div className="container mx-auto">
            <header className="text-center mb-16">
              <h2 id="services-heading" className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
                {t("servicesTitle")}
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">{t("servicesDescription")}</p>
            </header>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8" role="list">
              <article
                className="hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 border-blue-100"
                role="listitem"
              >
                <Card>
                  <CardHeader>
                    <GraduationCap className="h-12 w-12 text-primary mb-4" aria-hidden="true" />
                    <CardTitle className="font-serif">{t("freeConsultations")}</CardTitle>
                    <CardDescription>{t("freeConsultationsDesc")}</CardDescription>
                  </CardHeader>
                </Card>
              </article>

              <article
                className="hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 border-blue-100"
                role="listitem"
              >
                <Card>
                  <CardHeader>
                    <Users className="h-12 w-12 text-primary mb-4" aria-hidden="true" />
                    <CardTitle className="font-serif">{t("registrationService")}</CardTitle>
                    <CardDescription>{t("registrationServiceDesc")}</CardDescription>
                  </CardHeader>
                </Card>
              </article>

              <article
                className="hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 border-blue-100"
                role="listitem"
              >
                <Card>
                  <CardHeader>
                    <Award className="h-12 w-12 text-primary mb-4" aria-hidden="true" />
                    <CardTitle className="font-serif">{t("transferService")}</CardTitle>
                    <CardDescription>{t("transferServiceDesc")}</CardDescription>
                  </CardHeader>
                </Card>
              </article>

              <article
                className="hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 border-blue-100"
                role="listitem"
              >
                <Card>
                  <CardHeader>
                    <FileText className="h-12 w-12 text-primary mb-4" aria-hidden="true" />
                    <CardTitle className="font-serif">{t("legalProcedures")}</CardTitle>
                    <CardDescription>{t("legalProceduresDesc")}</CardDescription>
                  </CardHeader>
                </Card>
              </article>

              <article
                className="hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 border-blue-100"
                role="listitem"
              >
                <Card>
                  <CardHeader>
                    <Scale className="h-12 w-12 text-primary mb-4" aria-hidden="true" />
                    <CardTitle className="font-serif">{t("universityProcedures")}</CardTitle>
                    <CardDescription>{t("universityProceduresDesc")}</CardDescription>
                  </CardHeader>
                </Card>
              </article>

              <article
                className="hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 border-blue-100"
                role="listitem"
              >
                <Card>
                  <CardHeader>
                    <GraduationCap className="h-12 w-12 text-primary mb-4" aria-hidden="true" />
                    <CardTitle className="font-serif">{t("studyPlans")}</CardTitle>
                    <CardDescription>{t("studyPlansDesc")}</CardDescription>
                  </CardHeader>
                </Card>
              </article>

              <article
                className="hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 border-blue-100"
                role="listitem"
              >
                <Card>
                  <CardHeader>
                    <Award className="h-12 w-12 text-primary mb-4" aria-hidden="true" />
                    <CardTitle className="font-serif">{t("equivalencyService")}</CardTitle>
                    <CardDescription>{t("equivalencyServiceDesc")}</CardDescription>
                  </CardHeader>
                </Card>
              </article>

              <article
                className="hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 border-blue-100"
                role="listitem"
              >
                <Card>
                  <CardHeader>
                    <Users className="h-12 w-12 text-primary mb-4" aria-hidden="true" />
                    <CardTitle className="font-serif">{t("airportReception")}</CardTitle>
                    <CardDescription>{t("airportReceptionDesc")}</CardDescription>
                  </CardHeader>
                </Card>
              </article>

              <article
                className="hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 border-blue-100"
                role="listitem"
              >
                <Card>
                  <CardHeader>
                    <Home className="h-12 w-12 text-primary mb-4" aria-hidden="true" />
                    <CardTitle className="font-serif">{t("housingService")}</CardTitle>
                    <CardDescription>{t("housingServiceDesc")}</CardDescription>
                  </CardHeader>
                </Card>
              </article>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-20 px-4" aria-labelledby="about-heading">
          <div className="container mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <article>
                <h2 id="about-heading" className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-6">
                  {t("aboutTitle")}
                </h2>
                <p className="text-lg text-muted-foreground mb-6 leading-relaxed">{t("aboutDescription")}</p>

                <h3 className="text-xl font-serif font-semibold text-foreground mb-4">{t("ourExperience")}</h3>
                <ul className="space-y-4 mb-6" role="list">
                  <li className="flex items-start gap-3" role="listitem">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2" aria-hidden="true"></div>
                    <span className="text-foreground">{t("deepUnderstanding")}</span>
                  </li>
                  <li className="flex items-start gap-3" role="listitem">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2" aria-hidden="true"></div>
                    <span className="text-foreground">{t("strongRelations")}</span>
                  </li>
                  <li className="flex items-start gap-3" role="listitem">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2" aria-hidden="true"></div>
                    <span className="text-foreground">{t("specializedTeam")}</span>
                  </li>
                </ul>

                <h3 className="text-xl font-serif font-semibold text-foreground mb-4">{t("concreteResults")}</h3>
                <ul className="space-y-4" role="list">
                  <li className="flex items-start gap-3" role="listitem">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2" aria-hidden="true"></div>
                    <span className="text-foreground">{t("highAcceptance")}</span>
                  </li>
                  <li className="flex items-start gap-3" role="listitem">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2" aria-hidden="true"></div>
                    <span className="text-foreground">{t("studentSatisfaction")}</span>
                  </li>
                </ul>
              </article>
              <div className="relative">
                <img
                  src="/diverse-students-library.png"
                  alt="مجموعة متنوعة من الطلاب يدرسون في مكتبة جامعية حديثة"
                  className="rounded-lg shadow-lg w-full"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section id="testimonials" className="py-20 px-4 bg-blue-50/50" aria-labelledby="testimonials-heading">
          <div className="container mx-auto">
            <header className="text-center mb-16">
              <h2 id="testimonials-heading" className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
                {t("testimonialsTitle")}
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">{t("testimonialsDescription")}</p>
            </header>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8" role="list">
              {/* Added semantic structure for testimonials */}
              <article className="hover:shadow-lg transition-all duration-300 border-blue-100" role="listitem">
                <Card>
                  <CardHeader>
                    <div className="flex items-center gap-1 mb-2" role="img" aria-label="تقييم 5 نجوم">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" aria-hidden="true" />
                      ))}
                    </div>
                    <CardTitle className="font-serif text-lg">أحمد محمد</CardTitle>
                    <CardDescription>{t("engineeringStudent")}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <blockquote className="text-muted-foreground leading-relaxed">"{t("ahmedTestimonial")}"</blockquote>
                  </CardContent>
                </Card>
              </article>

              <article className="hover:shadow-lg transition-all duration-300 border-blue-100" role="listitem">
                <Card>
                  <CardHeader>
                    <div className="flex items-center gap-1 mb-2" role="img" aria-label="تقييم 5 نجوم">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" aria-hidden="true" />
                      ))}
                    </div>
                    <CardTitle className="font-serif text-lg">فاطمة علي</CardTitle>
                    <CardDescription>{t("medicalStudent")}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <blockquote className="text-muted-foreground leading-relaxed">
                      "{t("fatimaTestimonial")}"
                    </blockquote>
                  </CardContent>
                </Card>
              </article>

              <article className="hover:shadow-lg transition-all duration-300 border-blue-100" role="listitem">
                <Card>
                  <CardHeader>
                    <div className="flex items-center gap-1 mb-2" role="img" aria-label="تقييم 5 نجوم">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" aria-hidden="true" />
                      ))}
                    </div>
                    <CardTitle className="font-serif text-lg">خالد السعيد</CardTitle>
                    <CardDescription>{t("businessStudent")}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <blockquote className="text-muted-foreground leading-relaxed">
                      "{t("khaledTestimonial")}"
                    </blockquote>
                  </CardContent>
                </Card>
              </article>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <FAQSchema />

        {/* Contact Section */}
        <section id="contact" className="py-20 px-4" aria-labelledby="contact-heading">
          <div className="container mx-auto">
            <header className="text-center mb-16">
              <h2 id="contact-heading" className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
                {t("contactTitle")}
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">{t("contactDescription")}</p>
            </header>

            <div className="grid lg:grid-cols-2 gap-12">
              <div className="space-y-8">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Phone className="h-6 w-6 text-primary" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-serif font-semibold text-foreground">{t("callUs")}</h3>
                    <div className="space-y-1">
                      <p className="text-muted-foreground">
                        <a href="tel:201080360400" className="hover:text-primary transition-colors">
                          201080360400
                        </a>
                      </p>
                      <p className="text-muted-foreground">
                        <a href="tel:201070088382" className="hover:text-primary transition-colors">
                          +201070088382
                        </a>
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-green-500/10 rounded-lg flex items-center justify-center">
                    <MessageCircle className="h-6 w-6 text-green-500" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-serif font-semibold text-foreground">{t("whatsapp")}</h3>
                    <div className="space-y-1">
                      <p className="text-muted-foreground">
                        <a
                          href="https://wa.me/201080360400"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:text-green-500 transition-colors"
                        >
                          201080360400
                        </a>
                      </p>
                      <p className="text-muted-foreground">
                        <a
                          href="https://wa.me/201070088382"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:text-green-500 transition-colors"
                        >
                          +201070088382
                        </a>
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Mail className="h-6 w-6 text-primary" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-serif font-semibold text-foreground">{t("emailUs")}</h3>
                    <p className="text-muted-foreground">
                      <a href="mailto:zadedugatez@gmail.com" className="hover:text-primary transition-colors">
                        zadedugatez@gmail.com
                      </a>
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-blue-600/10 rounded-lg flex items-center justify-center">
                    <Facebook className="h-6 w-6 text-blue-600" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-serif font-semibold text-foreground">{t("facebook")}</h3>
                    <p className="text-muted-foreground">
                      <a
                        href="https://www.facebook.com/zadedugate11"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-blue-600 transition-colors"
                      >
                        ZAD Edugate
                      </a>
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-pink-500/10 rounded-lg flex items-center justify-center">
                    <Instagram className="h-6 w-6 text-pink-500" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-serif font-semibold text-foreground">Instagram</h3>
                    <p className="text-muted-foreground">
                      <a
                        href="https://www.instagram.com/zadedugate"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-pink-500 transition-colors"
                      >
                        @Zadedugate
                      </a>
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-yellow-400/10 rounded-lg flex items-center justify-center">
                    <Camera className="h-6 w-6 text-yellow-400" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-serif font-semibold text-foreground">Snapchat</h3>
                    <p className="text-muted-foreground">
                      <a
                        href="https://www.snapchat.com/add/zadedugate"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-yellow-400 transition-colors"
                      >
                        @Zadedugate
                      </a>
                    </p>
                  </div>
                </div>
              </div>

              <ContactForm currentLanguage={currentLanguage} />
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12 px-4" role="contentinfo">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <img src="/zad-logo.jpeg" alt="شعار ZAD Edugate" className="h-10 w-auto brightness-0 invert" />
              </div>
              <p className="text-slate-300 leading-relaxed mb-4">{t("footerDescription")}</p>
              <div className="flex gap-3">
                <a
                  href="https://www.facebook.com/zadedugate11"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-blue-600 hover:bg-blue-700 rounded-full flex items-center justify-center transition-colors"
                  aria-label="تابعنا على فيسبوك"
                >
                  <Facebook className="h-5 w-5 text-white" />
                </a>
                <a
                  href="https://www.instagram.com/zadedugate"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-pink-500 hover:bg-pink-600 rounded-full flex items-center justify-center transition-colors"
                  aria-label="تابعنا على إنستغرام"
                >
                  <Instagram className="h-5 w-5 text-white" />
                </a>
                <a
                  href="https://www.snapchat.com/add/zadedugate"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-yellow-400 hover:bg-yellow-500 rounded-full flex items-center justify-center transition-colors"
                  aria-label="تابعنا على سناب شات"
                >
                  <Camera className="h-5 w-5 text-white" />
                </a>
                <a
                  href="https://wa.me/201080360400"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-green-500 hover:bg-green-600 rounded-full flex items-center justify-center transition-colors"
                  aria-label="تواصل معنا عبر واتساب"
                >
                  <MessageCircle className="h-5 w-5 text-white" />
                </a>
                <a
                  href="tel:201080360400"
                  className="w-10 h-10 bg-slate-700 hover:bg-slate-600 rounded-full flex items-center justify-center transition-colors"
                  aria-label="اتصل بنا"
                >
                  <Phone className="h-5 w-5 text-white" />
                </a>
              </div>
            </div>

            <div>
              <h3 className="font-serif font-semibold mb-4">{t("ourServices")}</h3>
              <ul className="space-y-2 text-slate-300" role="list">
                <li role="listitem">{t("freeConsultations")}</li>
                <li role="listitem">{t("registrationService")}</li>
                <li role="listitem">{t("transferService")}</li>
                <li role="listitem">{t("legalProcedures")}</li>
                <li role="listitem">{t("universityProcedures")}</li>
                <li role="listitem">{t("studyPlans")}</li>
                <li role="listitem">{t("equivalencyService")}</li>
                <li role="listitem">{t("airportReception")}</li>
                <li role="listitem">{t("housingService")}</li>
              </ul>
            </div>

            <div>
              <h3 className="font-serif font-semibold mb-4">{t("egyptianUniversities")}</h3>
              <ul className="space-y-2 text-slate-300" role="list">
                <li role="listitem">{t("cairoUniversity")}</li>
                <li role="listitem">{t("ainShamsUniversity")}</li>
                <li role="listitem">{t("aucUniversity")}</li>
                <li role="listitem">{t("alexandriaUniversity")}</li>
                <li role="listitem">{t("assiutUniversity")}</li>
                <li role="listitem">{t("mansouraUniversity")}</li>
              </ul>
            </div>

            <div>
              <h3 className="font-serif font-semibold mb-4">{t("contactInfo")}</h3>
              <ul className="space-y-2 text-slate-300" role="list">
                <li role="listitem">
                  <a href="tel:201080360400" className="hover:text-white transition-colors flex items-center gap-2">
                    <Phone className="h-4 w-4" />
                    201080360400
                  </a>
                </li>
                <li role="listitem">
                  <a href="tel:201070088382" className="hover:text-white transition-colors flex items-center gap-2">
                    <Phone className="h-4 w-4" />
                    +201070088382
                  </a>
                </li>
                <li role="listitem">
                  <a
                    href="https://wa.me/201080360400"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors flex items-center gap-2"
                  >
                    <MessageCircle className="h-4 w-4" />
                    {t("whatsapp")} 1
                  </a>
                </li>
                <li role="listitem">
                  <a
                    href="https://wa.me/201070088382"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors flex items-center gap-2"
                  >
                    <MessageCircle className="h-4 w-4" />
                    {t("whatsapp")} 2
                  </a>
                </li>
                <li role="listitem">
                  <a
                    href="mailto:zadedugatez@gmail.com"
                    className="hover:text-white transition-colors flex items-center gap-2"
                  >
                    <Mail className="h-4 w-4" />
                    zadedugatez@gmail.com
                  </a>
                </li>
                <li role="listitem">
                  <a
                    href="https://www.facebook.com/zadedugate11"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors flex items-center gap-2"
                  >
                    <Facebook className="h-4 w-4" />
                    {t("facebook")}
                  </a>
                </li>
                <li role="listitem">
                  <a
                    href="https://www.instagram.com/zadedugate"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors flex items-center gap-2"
                  >
                    <Instagram className="h-4 w-4" />
                    Instagram
                  </a>
                </li>
                <li role="listitem">
                  <a
                    href="https://www.snapchat.com/add/zadedugate"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors flex items-center gap-2"
                  >
                    <Camera className="h-4 w-4" />
                    Snapchat
                  </a>
                </li>
                <li role="listitem">{t("location")}</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-slate-700 mt-8 pt-8 text-center text-slate-400">
            <p>&copy; 2024 ZAD Edugate. {t("rightsReserved")}.</p>
          </div>
        </div>
      </footer>

      <AdminLogin isOpen={showAdminLogin} onClose={() => setShowAdminLogin(false)} onLogin={handleAdminLogin} />
    </div>
  )
}
