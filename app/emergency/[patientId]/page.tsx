"use client"

import { useParams } from "next/navigation"
import { useEffect, useState } from "react"
import { EmergencyInfoDisplay } from "@/components/emergency/emergency-info-display"
import { AccessDenied } from "@/components/emergency/access-denied"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Shield } from "lucide-react"
import Link from "next/link"

// Mock data for demonstration
const mockEmergencyInfo = {
  patientName: "Abebe Kebede",
  dateOfBirth: "March 15, 1985",
  bloodType: "O+",
  allergies: ["Penicillin", "Sulfa Drugs", "Peanuts"],
  currentMedications: ["Metformin 500mg - Twice daily", "Lisinopril 10mg - Once daily", "Aspirin 81mg - Once daily"],
  chronicConditions: ["Type 2 Diabetes", "Hypertension"],
  emergencyContacts: [
    {
      name: "Tigist Kebede",
      relationship: "Spouse",
      phone: "+251-911-123-456",
    },
    {
      name: "Dr. Yohannes Tekle",
      relationship: "Primary Physician",
      phone: "+251-911-789-012",
    },
  ],
  organDonor: true,
  specialInstructions:
    "Patient has a pacemaker. Do not use MRI. In case of hypoglycemic episode, administer glucose immediately.",
  lastUpdated: "December 20, 2024",
}

export default function EmergencyPatientPage() {
  const params = useParams()
  const patientId = params.patientId as string
  const [state, setState] = useState<"loading" | "success" | "error">("loading")

  useEffect(() => {
    // Simulate API call to fetch emergency info
    const timer = setTimeout(() => {
      // For demo: valid IDs start with "P-"
      if (patientId.startsWith("P-")) {
        setState("success")
      } else {
        setState("error")
      }
    }, 1500)

    return () => clearTimeout(timer)
  }, [patientId])

  return (
    <div className="min-h-screen bg-gradient-to-b from-red-50 to-background dark:from-red-950/20">
      {/* Header */}
      <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <Shield className="h-6 w-6 text-destructive" />
            <span className="font-bold text-xl">HealthNet Emergency</span>
          </div>
          <Button variant="ghost" size="sm" asChild>
            <Link href="/emergency">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Scanner
            </Link>
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <main className="container py-8 max-w-2xl">
        {state === "loading" && (
          <div className="text-center py-16">
            <div className="inline-block h-12 w-12 animate-spin rounded-full border-4 border-primary border-r-transparent" />
            <p className="mt-4 text-muted-foreground">Retrieving emergency information for {patientId}...</p>
          </div>
        )}

        {state === "success" && <EmergencyInfoDisplay info={mockEmergencyInfo} />}

        {state === "error" && (
          <AccessDenied
            message={`The patient ID "${patientId}" is invalid or not found in our system. Please verify the QR code or ID and try again.`}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="border-t py-6 mt-8">
        <div className="container text-center text-sm text-muted-foreground">
          <p>Emergency access is logged and monitored for security purposes.</p>
          <p className="mt-1">HealthNet - Ethiopian Ministry of Health</p>
        </div>
      </footer>
    </div>
  )
}
