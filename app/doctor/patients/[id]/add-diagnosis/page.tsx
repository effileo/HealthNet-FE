import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { AddDiagnosisForm } from "@/components/doctor/add-diagnosis-form"

export default async function AddDiagnosisPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params

  return (
    <div className="flex flex-col">
      <DashboardHeader title="Add Diagnosis" subtitle="Record new diagnosis and treatment" />

      <div className="p-6">
        <AddDiagnosisForm patientId={id} patientName="Abebe Kebede" />
      </div>
    </div>
  )
}
