"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { getTranslation, type Language } from "@/lib/translations"
import { countries, type Country } from "@/lib/countries"

interface ContactFormProps {
  currentLanguage: Language
}

export default function ContactForm({ currentLanguage }: ContactFormProps) {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    country: "",
    major: "",
    message: "",
    servicesRequired: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [message, setMessage] = useState("")
  const [selectedCountry, setSelectedCountry] = useState<Country | null>(null)

  const t = (key: keyof typeof import("@/lib/translations").translations.ar) => getTranslation(currentLanguage, key)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleCountryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const countryCode = e.target.value
    const country = countries.find((c) => c.code === countryCode) || null
    setSelectedCountry(country)
    setFormData((prev) => ({
      ...prev,
      country: countryCode,
      phone: "", // Reset phone when country changes
    }))
  }

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    const phoneCode = selectedCountry?.phoneCode || ""

    // If user tries to delete the country code, prevent it
    if (phoneCode && !value.startsWith(phoneCode)) {
      setFormData((prev) => ({
        ...prev,
        phone: phoneCode + " " + value.replace(phoneCode, "").trim(),
      }))
    } else {
      setFormData((prev) => ({
        ...prev,
        phone: value,
      }))
    }
  }

  const handleRadioChange = (service: string) => {
    setFormData((prev) => ({
      ...prev,
      servicesRequired: service,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setMessage("")

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      })

      const result = await response.json()

      if (result.success) {
        setMessage("✅ " + t("successMessage"))
        setFormData({
          firstName: "",
          lastName: "",
          email: "",
          phone: "",
          country: "",
          major: "",
          message: "",
          servicesRequired: "",
        })
        setSelectedCountry(null)
      } else {
        setMessage("❌ " + t("errorMessage"))
      }
    } catch (error) {
      setMessage("❌ " + t("errorMessage"))
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Card className="border-blue-100">
      <CardHeader>
        <CardTitle className="font-serif">{t("contactFormTitle")}</CardTitle>
        <CardDescription>{t("contactFormSubtitle")}</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-foreground">{t("nameLabel")}</label>
              <input
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={handleInputChange}
                required
                className="w-full mt-1 px-3 py-2 border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder={t("namePlaceholder")}
              />
            </div>
            <div>
              <label className="text-sm font-medium text-foreground">{t("emailLabel")}</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                required
                className="w-full mt-1 px-3 py-2 border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder={t("emailPlaceholder")}
              />
            </div>
          </div>

          <div>
            <label className="text-sm font-medium text-foreground">{t("countryLabel")}</label>
            <select
              name="country"
              value={formData.country}
              onChange={handleCountryChange}
              required
              className="w-full mt-1 px-3 py-2 border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="">{t("countryPlaceholder")}</option>
              {countries.map((country) => (
                <option key={country.code} value={country.code}>
                  {country.flag} {country.name[currentLanguage]} ({country.phoneCode})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-sm font-medium text-foreground">{t("phoneLabel")}</label>
            <div className="flex">
              {selectedCountry && (
                <div className="flex items-center px-3 py-2 border border-r-0 border-input rounded-l-md bg-muted text-sm">
                  {selectedCountry.flag} {selectedCountry.phoneCode}
                </div>
              )}
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handlePhoneChange}
                required
                className={`w-full mt-1 px-3 py-2 border border-input focus:outline-none focus:ring-2 focus:ring-primary ${
                  selectedCountry ? "rounded-r-md rounded-l-none mt-0" : "rounded-md"
                }`}
                placeholder={selectedCountry ? t("phonePlaceholder").replace("+20", "").trim() : t("phonePlaceholder")}
              />
            </div>
          </div>

          <div>
            <label className="text-sm font-medium text-foreground">{t("specializationLabel")}</label>
            <select
              name="major"
              value={formData.major}
              onChange={handleInputChange}
              required
              className="w-full mt-1 px-3 py-2 border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="">{t("specializationPlaceholder")}</option>
              <option value="الهندسة">{t("engineering")}</option>
              <option value="الطب">{t("medicine")}</option>
              <option value="إدارة الأعمال">{t("businessAdmin")}</option>
              <option value="علوم الحاسوب">{t("computerScience")}</option>
              <option value="الصيدلة">{t("pharmacy")}</option>
              <option value="طب الأسنان">{t("dentistry")}</option>
              <option value="أخرى">{t("other")}</option>
            </select>
          </div>

          <div>
            <label className="text-sm font-medium text-foreground">{t("servicesRequiredLabel")}</label>
            <div className="mt-3 flex flex-wrap gap-6">
              {[
                { key: "primary", value: "ابتدائي" },
                { key: "preparatory", value: "إعدادي" },
                { key: "secondary", value: "ثانوي" },
                { key: "higherDiploma", value: "دبلوم عالي" },
                { key: "bachelor", value: "بكالوريوس" },
                { key: "master", value: "ماجستير" },
                { key: "doctorate", value: "دكتوراه" },
              ].map((service) => (
                <label key={service.key} className="flex items-center space-x-3 space-x-reverse">
                  <input
                    type="radio"
                    name="servicesRequired"
                    value={service.value}
                    checked={formData.servicesRequired === service.value}
                    onChange={() => handleRadioChange(service.value)}
                    className="w-4 h-4 text-primary border-gray-300 focus:ring-primary focus:ring-2"
                  />
                  <span className="text-sm text-foreground">
                    {t(service.key as keyof typeof import("@/lib/translations").translations.ar)}
                  </span>
                </label>
              ))}
            </div>
          </div>

          <div>
            <label className="text-sm font-medium text-foreground">{t("messageLabel")}</label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleInputChange}
              rows={4}
              className="w-full mt-1 px-3 py-2 border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-primary resize-vertical"
              placeholder={t("messagePlaceholder")}
            />
          </div>

          {message && (
            <div
              className={`p-3 rounded-md text-sm ${
                message.includes("✅")
                  ? "bg-green-50 text-green-700 border border-green-200"
                  : "bg-red-50 text-red-700 border border-red-200"
              }`}
            >
              {message}
            </div>
          )}

          <Button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-primary hover:bg-accent transition-colors disabled:opacity-50"
          >
            {isSubmitting ? t("submitting") : t("submitButton")}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
