"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { FileText, FlaskConical, AlertCircle, Calendar, Download } from "lucide-react"
import Link from "next/link"
import { DiagnosisCard, DetailedDiagnosis } from "@/components/diagnosis/diagnosis-card"

interface PatientRecordProps {
  patientId: string
}

const patientData = {
  id: "1",
  name: "Abebe Kebede",
  upi: "UPI-2024-0001",
  age: 45,
  gender: "Male",
  dateOfBirth: "1979-03-15",
  bloodType: "A+",
  phone: "+251 91 123 4567",
  email: "abebe@email.com",
  address: "Addis Ababa, Bole Sub-city",
  emergencyContact: "Kebede Tadesse - +251 91 765 4321",
  insuranceStatus: "Active",
  insuranceProvider: "Ethiopian Insurance Corporation",
  allergies: ["Penicillin", "Peanuts"],
  chronicDiseases: ["Hypertension", "Type 2 Diabetes"],
}

const diagnoses: DetailedDiagnosis[] = [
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
]

const labResults = [
  {
    id: "1",
    date: "2024-12-18",
    type: "Complete Blood Count",
    status: "normal",
    uploadedBy: "Tigist Mengistu",
  },
  {
    id: "2",
    date: "2024-12-18",
    type: "Fasting Blood Glucose",
    status: "abnormal",
    uploadedBy: "Tigist Mengistu",
  },
  {
    id: "3",
    date: "2024-11-10",
    type: "Lipid Panel",
    status: "normal",
    uploadedBy: "Tigist Mengistu",
  },
  {
    id: "4",
    date: "2024-10-01",
    type: "HbA1c",
    status: "abnormal",
    uploadedBy: "Tigist Mengistu",
  },
]

const appointments = [
  {
    id: "1",
    date: "2024-12-28",
    time: "09:00 AM",
    reason: "Follow-up consultation",
    status: "scheduled",
  },
  {
    id: "2",
    date: "2024-12-20",
    time: "10:30 AM",
    reason: "Respiratory infection",
    status: "completed",
  },
  {
    id: "3",
    date: "2024-11-15",
    time: "02:00 PM",
    reason: "BP check",
    status: "completed",
  },
]

export function PatientRecord({ patientId }: PatientRecordProps) {
  return (
    <div className="space-y-6">
      {/* Patient Header */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
            <div className="flex items-start gap-4">
              <Avatar className="h-20 w-20">
                <AvatarFallback className="bg-primary text-primary-foreground text-2xl">
                  {patientData.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </AvatarFallback>
              </Avatar>
              <div>
                <h2 className="text-2xl font-bold">{patientData.name}</h2>
                <p className="text-muted-foreground">
                  <Badge variant="outline" className="mr-2">
                    {patientData.upi}
                  </Badge>
                  {patientData.age} years • {patientData.gender} • Blood Type: {patientData.bloodType}
                </p>
                <p className="mt-2 text-sm text-muted-foreground">
                  DOB: {patientData.dateOfBirth} • Phone: {patientData.phone}
                </p>
              </div>
            </div>
            <div className="flex gap-2">
              <Button asChild>
                <Link href={`/doctor/patients/${patientId}/add-diagnosis`}>
                  <FileText className="mr-2 h-4 w-4" />
                  Add Diagnosis
                </Link>
              </Button>
              <Button variant="outline" asChild>
                <Link href={`/doctor/appointments/new?patient=${patientId}`}>
                  <Calendar className="mr-2 h-4 w-4" />
                  Schedule
                </Link>
              </Button>
            </div>
          </div>

          {/* Emergency Info Alert */}
          {(patientData.allergies.length > 0 || patientData.chronicDiseases.length > 0) && (
            <div className="mt-6 rounded-lg border border-destructive/30 bg-destructive/5 p-4">
              <div className="flex items-center gap-2 text-destructive">
                <AlertCircle className="h-5 w-5" />
                <span className="font-semibold">Critical Information</span>
              </div>
              <div className="mt-2 grid gap-4 md:grid-cols-2">
                <div>
                  <p className="text-sm font-medium">Allergies:</p>
                  <div className="mt-1 flex flex-wrap gap-1">
                    {patientData.allergies.map((allergy) => (
                      <Badge key={allergy} variant="destructive">
                        {allergy}
                      </Badge>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-sm font-medium">Chronic Conditions:</p>
                  <div className="mt-1 flex flex-wrap gap-1">
                    {patientData.chronicDiseases.map((disease) => (
                      <Badge key={disease} variant="secondary">
                        {disease}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Tabs for different record sections */}
      <Tabs defaultValue="diagnoses" className="space-y-4">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="diagnoses">Diagnoses</TabsTrigger>
          <TabsTrigger value="lab-results">Lab Results</TabsTrigger>
          <TabsTrigger value="appointments">Appointments</TabsTrigger>
          <TabsTrigger value="info">Patient Info</TabsTrigger>
        </TabsList>

        <TabsContent value="diagnoses">
          <Card>
            <CardHeader>
              <CardTitle>Diagnosis History</CardTitle>
              <CardDescription>Complete record of diagnoses and treatments</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {diagnoses.map((diagnosis) => (
                  <DiagnosisCard key={diagnosis.id} diagnosis={diagnosis} baseUrl="/doctor/records" />
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="lab-results">
          <Card>
            <CardHeader>
              <CardTitle>Laboratory Results</CardTitle>
              <CardDescription>All uploaded lab test results</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {labResults.map((result) => (
                  <div key={result.id} className="flex items-center justify-between rounded-lg border p-4">
                    <div className="flex items-center gap-4">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                        <FlaskConical className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-semibold">{result.type}</h4>
                        <p className="text-sm text-muted-foreground">
                          {result.date} • Uploaded by {result.uploadedBy}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <Badge variant={result.status === "normal" ? "secondary" : "destructive"}>{result.status}</Badge>
                      <Button variant="ghost" size="sm">
                        <Download className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="appointments">
          <Card>
            <CardHeader>
              <CardTitle>Appointment History</CardTitle>
              <CardDescription>Past and upcoming appointments</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {appointments.map((appointment) => (
                  <div key={appointment.id} className="flex items-center justify-between rounded-lg border p-4">
                    <div className="flex items-center gap-4">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                        <Calendar className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-semibold">{appointment.reason}</h4>
                        <p className="text-sm text-muted-foreground">
                          {appointment.date} at {appointment.time}
                        </p>
                      </div>
                    </div>
                    <Badge variant={appointment.status === "scheduled" ? "default" : "secondary"}>
                      {appointment.status}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="info">
          <Card>
            <CardHeader>
              <CardTitle>Patient Information</CardTitle>
              <CardDescription>Personal and contact details</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-6 md:grid-cols-2">
                <div className="space-y-4">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Full Name</p>
                    <p>{patientData.name}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Date of Birth</p>
                    <p>{patientData.dateOfBirth}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Gender</p>
                    <p>{patientData.gender}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Blood Type</p>
                    <p>{patientData.bloodType}</p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Phone</p>
                    <p>{patientData.phone}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Email</p>
                    <p>{patientData.email}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Address</p>
                    <p>{patientData.address}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Emergency Contact</p>
                    <p>{patientData.emergencyContact}</p>
                  </div>
                </div>
                <div className="space-y-4 md:col-span-2">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Insurance Status</p>
                    <Badge variant="default">{patientData.insuranceStatus}</Badge>
                    <span className="ml-2 text-sm text-muted-foreground">{patientData.insuranceProvider}</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
