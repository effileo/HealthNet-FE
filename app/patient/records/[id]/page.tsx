import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { DiagnosisDetailView } from "@/components/diagnosis/diagnosis-detail-view"
import { DetailedDiagnosis } from "@/components/diagnosis/diagnosis-card"

// Mock data fetcher - In real app, fetch by ID
const getDiagnosis = (id: string): DetailedDiagnosis => {
    // This is duplicated from health-records.tsx for now. 
    // Ideally this comes from a shared data source or API.
    const allDiagnoses: DetailedDiagnosis[] = [
        {
            id: 1,
            diagnosis_id: "DIAG-2024-001",
            disease_name: "Acute Upper Respiratory Infection",
            symptoms: "Patient presents with persistent cough, mild fever (37.8°C), sore throat, and nasal congestion. Symptoms started 3 days ago. No difficulty breathing reported.",
            medications: "1. Amoxicillin 500mg - Take 1 tablet every 8 hours for 7 days.\n2. Paracetamol 500mg - Take 1 tablet every 6 hours as needed for fever/pain.\n3. Saline Nasal Spray - Use twice daily.",
            suggestions: "Rest, plenty of fluids, and isolate from vulnerable family members till fever subsides. Return if breathing difficulty develops.",
            conclusion: "Viral upper respiratory infection with possible secondary bacterial involvement. Prognosis is good with adherence to treatment.",
            doctor_id: "DOC-001",
            doctor_name: "Dr. Hana Tesfaye",
            facility_id: "FAC-ADD-01",
            date: "2024-12-20",
            status: "active",
            emergency_visible: true
        },
        {
            id: 2,
            diagnosis_id: "DIAG-2024-156",
            disease_name: "Hypertension Management",
            symptoms: "Routine follow-up. Patient reports occasional headaches in the morning. BP reading 135/85 mmHg.",
            medications: "1. Lisinopril 10mg - Continue taking 1 tablet daily in the morning.",
            suggestions: "Low sodium diet (DASH diet), 30 mins moderate exercise daily. Limit caffeine intake.",
            doctor_id: "DOC-001",
            doctor_name: "Dr. Hana Tesfaye",
            date: "2024-11-15",
            status: "ongoing",
            emergency_visible: true
        },
        {
            id: 3,
            diagnosis_id: "DIAG-2024-098",
            disease_name: "Type 2 Diabetes Follow-up",
            symptoms: "Fasting blood sugar 145 mg/dL. HbA1c 7.2%. No foot numbness reported.",
            medications: "1. Metformin 500mg - Continue taking 1 tablet twice daily with meals.",
            suggestions: "Avoid sugary drinks. Monitor blood sugar every morning.",
            conclusion: "Glycemic control is suboptimal but stable. Reinforce dietary adherence.",
            doctor_id: "DOC-001",
            doctor_name: "Dr. Hana Tesfaye",
            date: "2024-10-02",
            status: "ongoing",
            emergency_visible: true
        },
        {
            id: 4,
            diagnosis_id: "DIAG-2024-045",
            disease_name: "Annual Physical Examination",
            symptoms: "Patient feels generally well. No specific complaints.",
            medications: "None prescribed.",
            suggestions: "Continue regular exercise. Schedule dental check-up.",
            conclusion: "Healthy adult male. No acute issues.",
            doctor_id: "DOC-002",
            doctor_name: "Dr. Dawit Haile",
            date: "2024-08-15",
            status: "resolved",
            emergency_visible: false
        },
    ]

    return allDiagnoses.find(d => d.id.toString() === id) || allDiagnoses[0]
}

export default async function RecordDetailPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params
    const diagnosis = getDiagnosis(id)

    return (
        <div className="flex flex-col">
            <DashboardHeader title="Diagnosis Details" subtitle="Full breakdown of medical record" />
            <div className="p-6">
                <DiagnosisDetailView diagnosis={diagnosis} backUrl="/patient/records" userRole="patient" />
            </div>
        </div>
    )
}
