"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { FileText, Stethoscope } from "lucide-react"
import { DiagnosisCard, DetailedDiagnosis } from "@/components/diagnosis/diagnosis-card"
import { ScrollArea } from "@/components/ui/scroll-area"

// Enhanced mock data matching the new DetailedDiagnosis interface
const diagnoses: DetailedDiagnosis[] = [
  {
    id: 1,
    diagnosis_id: "DIAG-2024-001",
    disease_name: "Acute Upper Respiratory Infection",
    symptoms: "Patient presents with persistent cough, mild fever (37.8°C), sore throat, and nasal congestion. Symptoms started 3 days ago. No difficulty breathing reported.",
    medications: "1. Amoxicillin 500mg - Take 1 tablet every 8 hours for 7 days.\n2. Paracetamol 500mg - Take 1 tablet every 6 hours as needed for fever/pain.\n3. Saline Nasal Spray - Use twice daily.",
    suggestions: "Rest, plenty of fluids, and isolate from vulnerable family members till fever subsides. Return if breathing difficulty develops.",
    conclusion: "Viral upper respiratory infection with possible secondary bacterial involvement. Prognosis is good with adherence to treatment.",
    doctor_id: "DOC-001",
    doctor_name: "Dr. Hana Tesfaye",
    facility_id: "FAC-ADD-01",
    date: "2024-12-20",
    status: "active",
    emergency_visible: true
  },
  {
    id: 2,
    diagnosis_id: "DIAG-2024-156",
    disease_name: "Hypertension Management",
    symptoms: "Routine follow-up. Patient reports occasional headaches in the morning. BP reading 135/85 mmHg.",
    medications: "1. Lisinopril 10mg - Continue taking 1 tablet daily in the morning.",
    suggestions: "Low sodium diet (DASH diet), 30 mins moderate exercise daily. Limit caffeine intake.",
    doctor_id: "DOC-001",
    doctor_name: "Dr. Hana Tesfaye",
    date: "2024-11-15",
    status: "ongoing",
    emergency_visible: true
  },
  {
    id: 3,
    diagnosis_id: "DIAG-2024-098",
    disease_name: "Type 2 Diabetes Follow-up",
    symptoms: "Fasting blood sugar 145 mg/dL. HbA1c 7.2%. No foot numbness reported.",
    medications: "1. Metformin 500mg - Continue taking 1 tablet twice daily with meals.",
    suggestions: "Avoid sugary drinks. Monitor blood sugar every morning.",
    conclusion: "Glycemic control is suboptimal but stable. Reinforce dietary adherence.",
    doctor_id: "DOC-001",
    doctor_name: "Dr. Hana Tesfaye",
    date: "2024-10-02",
    status: "ongoing",
    emergency_visible: true
  },
  {
    id: 4,
    diagnosis_id: "DIAG-2024-045",
    disease_name: "Annual Physical Examination",
    symptoms: "Patient feels generally well. No specific complaints.",
    medications: "None prescribed.",
    suggestions: "Continue regular exercise. Schedule dental check-up.",
    conclusion: "Healthy adult male. No acute issues.",
    doctor_id: "DOC-002",
    doctor_name: "Dr. Dawit Haile",
    date: "2024-08-15",
    status: "resolved",
    emergency_visible: false
  },
]

export function HealthRecords() {
  return (
    <Card className="border-none shadow-none bg-transparent">
      <CardHeader className="px-0 pt-0">
        <div className="flex items-center justify-between mb-4">
          <div>
            <CardTitle className="text-2xl font-bold flex items-center gap-2">
              <FileText className="h-6 w-6 text-primary" />
              Detailed Medical History
            </CardTitle>
            <CardDescription className="text-base mt-1">
              Chronological record of all diagnoses and treatments. Click on any card for full details.
            </CardDescription>
          </div>
          <div className="hidden md:flex gap-2">
            <Badge variant="outline" className="h-8 px-3 gap-1">
              <div className="h-2 w-2 rounded-full bg-red-500" /> Active
            </Badge>
            <Badge variant="outline" className="h-8 px-3 gap-1">
              <div className="h-2 w-2 rounded-full bg-blue-500" /> Ongoing
            </Badge>
          </div>
        </div>
      </CardHeader>
      <CardContent className="px-0">
        <div className="space-y-4">
          {diagnoses.map((diagnosis) => (
            <DiagnosisCard key={diagnosis.id} diagnosis={diagnosis} />
          ))}
        </div>

        <div className="mt-8 flex items-center justify-center p-8 border-2 border-dashed rounded-xl bg-muted/20">
          <div className="text-center space-y-2 max-w-sm">
            <Stethoscope className="h-8 w-8 text-muted-foreground mx-auto" />
            <p className="font-medium text-foreground">End of Digital Records</p>
            <p className="text-sm text-muted-foreground">Records prior to digitization (2023) may be available in the physical archives at your registration facility.</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
