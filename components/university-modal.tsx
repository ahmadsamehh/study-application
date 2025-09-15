"use client"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { MapPin, Users, GraduationCap, Award, Star, ExternalLink, Phone, Mail } from "lucide-react"
import { getTranslation, type Language } from "@/lib/translations"

interface University {
  id: string
  name: string
  nameKey: keyof typeof import("@/lib/translations").translations.ar
  image: string
  location: string
  locationKey: keyof typeof import("@/lib/translations").translations.ar
  description: string
  descriptionKey: keyof typeof import("@/lib/translations").translations.ar
  ranking: string
  faculties: number
  specializations: number
  students: number
  established: number
  website: string
  phone: string
  email: string
  features: string[]
  featuresKeys: (keyof typeof import("@/lib/translations").translations.ar)[]
}

interface UniversityModalProps {
  university: University | null
  isOpen: boolean
  onClose: () => void
  currentLanguage: Language
}

export default function UniversityModal({ university, isOpen, onClose, currentLanguage }: UniversityModalProps) {
  const t = (key: keyof typeof import("@/lib/translations").translations.ar) => getTranslation(currentLanguage, key)

  if (!university) return null

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-serif text-primary">{t(university.nameKey)}</DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* University Image */}
          <div className="relative h-64 rounded-lg overflow-hidden">
            <img
              src={university.image || "/placeholder.svg"}
              alt={`صورة ${t(university.nameKey)}`}
              className="w-full h-full object-cover"
            />
            <div className="absolute top-4 right-4">
              <Badge className="bg-primary text-white">
                {t("globalRanking")}: {university.ranking}
              </Badge>
            </div>
          </div>

          {/* Basic Info */}
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <MapPin className="h-5 w-5 text-primary" />
                <span className="font-semibold">{t("location")}:</span>
                <span>{t(university.locationKey)}</span>
              </div>

              <div className="flex items-center gap-2">
                <GraduationCap className="h-5 w-5 text-primary" />
                <span className="font-semibold">{t("established")}:</span>
                <span>{university.established}</span>
              </div>

              <div className="flex items-center gap-2">
                <Users className="h-5 w-5 text-primary" />
                <span className="font-semibold">{t("studentsCount")}:</span>
                <span>
                  {university.students.toLocaleString()}+ {t("student")}
                </span>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Award className="h-5 w-5 text-primary" />
                <span className="font-semibold">{t("facultiesCount")}:</span>
                <span>
                  {university.faculties}+ {t("faculties")}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <Star className="h-5 w-5 text-primary" />
                <span className="font-semibold">{t("specializations")}:</span>
                <span>
                  {university.specializations}+ {t("specialization")}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <Phone className="h-5 w-5 text-primary" />
                <span className="font-semibold">{t("phone")}:</span>
                <a href={`tel:${university.phone}`} className="text-primary hover:underline">
                  {university.phone}
                </a>
              </div>
            </div>
          </div>

          {/* Description */}
          <div>
            <h3 className="text-lg font-serif font-semibold mb-3">{t("aboutUniversity")}</h3>
            <p className="text-muted-foreground leading-relaxed">{t(university.descriptionKey)}</p>
          </div>

          {/* Features */}
          <div>
            <h3 className="text-lg font-serif font-semibold mb-3">{t("universityFeatures")}</h3>
            <div className="grid md:grid-cols-2 gap-2">
              {university.featuresKeys.map((featureKey, index) => (
                <div key={index} className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span className="text-sm">{t(featureKey)}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Contact & Website */}
          <div className="flex flex-col sm:flex-row gap-4 pt-4 border-t">
            <Button asChild className="flex-1">
              <a href={university.website} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="h-4 w-4 mr-2" />
                {t("visitWebsite")}
              </a>
            </Button>
            <Button variant="outline" asChild className="flex-1 bg-transparent">
              <a href={`mailto:${university.email}`}>
                <Mail className="h-4 w-4 mr-2" />
                {t("contactUniversity")}
              </a>
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
