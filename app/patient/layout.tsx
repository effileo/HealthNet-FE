import type React from "react"
import { Sidebar } from "@/components/dashboard/sidebar"

export default function PatientLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background">
      <Sidebar role="patient" userName="Abebe Kebede" />
      <main className="md:ml-64">{children}</main>
    </div>
  )
}
