import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { AppointmentsView } from "@/components/patient/appointments-view"

export default function AppointmentsPage() {
  return (
    <div className="flex flex-col">
      <DashboardHeader title="Appointments" subtitle="View your upcoming and past appointments" />

      <div className="p-6">
        <AppointmentsView />
      </div>
    </div>
  )
}
