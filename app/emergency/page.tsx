"use client"

import { Suspense } from "react"
import { EmergencyPageContent } from "@/components/emergency/emergency-page-content"

export default function EmergencyAccessPage() {
  return (
    <Suspense fallback={null}>
      <EmergencyPageContent />
    </Suspense>
  )
}
