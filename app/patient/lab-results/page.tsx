import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { LabResultsView } from "@/components/patient/lab-results-view"

export default function LabResultsPage() {
  return (
    <div className="flex flex-col">
      <DashboardHeader title="Lab Results" subtitle="View your laboratory test results" />

      <div className="p-6">
        <LabResultsView />
      </div>
    </div>
  )
}
