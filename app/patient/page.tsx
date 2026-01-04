import {
  getPatientProfile,
  getPatientAppointments,
  getPatientLabResults,
  getPatientDiagnoses,
  getPatientEmergencyInfo
} from "@/lib/actions/patient"
import { PatientDashboard } from "@/components/patient/patient-dashboard"

export default async function PatientPage() {
  // In a real app, we would get the session/user ID from the request/cookies
  // For this mock implementation, we'll hardcode the patient ID
  const patientId = "P001"

  // Parallel data fetching for performance
  const [
    patient,
    appointments,
    labResults,
    diagnoses,
    emergencyInfo
  ] = await Promise.all([
    getPatientProfile(patientId),
    getPatientAppointments(patientId),
    getPatientLabResults(patientId),
    getPatientDiagnoses(patientId),
    getPatientEmergencyInfo(patientId)
  ])

  return (
    <PatientDashboard
      patient={patient}
      appointments={appointments}
      labResults={labResults}
      diagnoses={diagnoses}
      emergencyInfo={emergencyInfo}
    />
  )
}

