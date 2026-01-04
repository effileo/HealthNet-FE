import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { EmergencyInfoForm } from "@/components/patient/emergency-info-form"

export default function EmergencyInfoPage() {
  return (
    <div className="flex flex-col">
      <DashboardHeader title="Emergency Information" subtitle="Manage your critical health information" />

      <div className="p-6">
        <EmergencyInfoForm />
      </div>
    </div>
  )
}
