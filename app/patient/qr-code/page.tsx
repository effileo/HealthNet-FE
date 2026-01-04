import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { QRCodeView } from "@/components/patient/qr-code-view"

export default function QRCodePage() {
  return (
    <div className="flex flex-col">
      <DashboardHeader title="My QR Code" subtitle="Emergency access QR code" />

      <div className="p-6">
        <QRCodeView />
      </div>
    </div>
  )
}
