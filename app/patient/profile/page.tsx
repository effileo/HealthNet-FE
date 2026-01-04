import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { ProfileForm } from "@/components/patient/profile-form"

export default function ProfilePage() {
  return (
    <div className="flex flex-col">
      <DashboardHeader title="My Profile" subtitle="Manage your personal information" />

      <div className="p-6">
        <ProfileForm />
      </div>
    </div>
  )
}
