import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { HealthRecords } from "@/components/patient/health-records"

export default function RecordsPage() {
  return (
    <div className="flex flex-col">
      <DashboardHeader title="Health Records" subtitle="View your medical history" />

      <div className="p-6">
        <HealthRecords />
      </div>
    </div>
  )
}
