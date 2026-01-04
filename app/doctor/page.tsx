"use client"

import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { StatsCard } from "@/components/dashboard/stats-card"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Users,
  Calendar,
  FileText,
  Activity,
  Clock,
  AlertCircle,
  ArrowRight,
  Plus,
  Search,
  CheckCircle2,
  AlertTriangle
} from "lucide-react"
import Link from "next/link"
import { mockAppointments, mockPatients, mockLabResults, mockDiagnoses } from "@/lib/mock-data/data"

export default function DoctorDashboard() {
  // Get today's date in YYYY-MM-DD format for filtering
  const todayStr = "2024-12-25" // Mocking today as per data.ts

  const todayAppointments = mockAppointments.filter(app => app.date === todayStr)
  const criticalDiagnoses = mockDiagnoses.filter(diag => diag.severity === "critical")
  const pendingLabResults = mockLabResults.filter(lab => lab.status === "pending")

  // Find critical patients details
  const criticalPatients = criticalDiagnoses.map(diag => {
    const patient = mockPatients.find(p => p.id === diag.patientId)
    return {
      id: patient?.id || "unknown",
      name: `${patient?.firstName} ${patient?.lastName}`,
      condition: diag.condition,
      time: "Recent Update"
    }
  })

  return (
    <div className="flex flex-col min-h-screen bg-muted/10">
      <DashboardHeader
        title="Doctor Portal"
        subtitle="Good morning, Dr. Hana. Here is your overview for today."
      />

      <div className="p-6 space-y-8 max-w-[1600px] mx-auto w-full">
        {/* Stats Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <StatsCard
            title="Assigned Patients"
            value="24"
            iconName="users"
            description="Active clinical care"
          />
          <StatsCard
            title="Today's Appointments"
            value={todayAppointments.length.toString()}
            iconName="calendar"
            description={`${todayAppointments.filter(a => a.status === "upcoming").length} remaining`}
          />
          <StatsCard
            title="Pending Labs"
            value={pendingLabResults.length.toString()}
            iconName="file-text"
            description="Awaiting your review"
          />
          <StatsCard
            title="Critical Alerts"
            value={criticalPatients.length.toString()}
            iconName="alert-triangle"
            description="Requires immediate action"
          />
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Today's Schedule */}
          <Card className="lg:col-span-2 shadow-md border-border/50">
            <CardHeader className="flex flex-row items-center justify-between">
              <div className="space-y-1.5">
                <CardTitle className="text-xl font-bold">Today&apos;s Clinical Schedule</CardTitle>
                <CardDescription>Scheduled consultations and reviews for Dec 25, 2025</CardDescription>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" className="hidden sm:flex">
                  <Search className="mr-2 h-4 w-4" /> Search
                </Button>
                <Button variant="outline" size="sm" asChild>
                  <Link href="/doctor/appointments">View Full Calendar</Link>
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {todayAppointments.length > 0 ? (
                  todayAppointments.map((appointment) => {
                    const patient = mockPatients.find(p => p.id === appointment.patientId)
                    return (
                      <div
                        key={appointment.id}
                        className="group flex items-center justify-between rounded-xl border border-border/50 p-4 transition-all hover:border-primary/30 hover:bg-muted/30"
                      >
                        <div className="flex items-center gap-4">
                          <div className={`flex h-12 w-12 items-center justify-center rounded-full ${appointment.status === "completed" ? "bg-success/10 text-success" : "bg-primary/10 text-primary"
                            } transition-transform group-hover:scale-110`}>
                            {appointment.status === "completed" ? <CheckCircle2 className="h-6 w-6" /> : <Clock className="h-6 w-6" />}
                          </div>
                          <div>
                            <p className="font-bold text-foreground">
                              {patient ? `${patient.firstName} ${patient.lastName}` : "Unknown Patient"}
                            </p>
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                              <span className="font-medium">{appointment.time}</span>
                              <span>•</span>
                              <span>{appointment.reason}</span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <Badge
                            variant={appointment.status === "completed" ? "secondary" : "default"}
                            className="px-3 py-1 uppercase tracking-wider text-[10px] font-bold"
                          >
                            {appointment.status}
                          </Badge>
                          <Button variant="ghost" size="icon" asChild className="opacity-0 group-hover:opacity-100 transition-opacity">
                            <Link href={`/doctor/appointments/${appointment.id}`}>
                              <ArrowRight className="h-4 w-4" />
                            </Link>
                          </Button>
                        </div>
                      </div>
                    )
                  })
                ) : (
                  <div className="py-12 text-center text-muted-foreground bg-muted/20 rounded-xl border border-dashed">
                    No appointments scheduled for today.
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Critical Patients Alert */}
          <Card className="border-red-200 dark:border-red-900/50 shadow-md bg-red-50/30 dark:bg-red-900/10 h-fit">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-red-600 dark:text-red-400">
                <AlertCircle className="h-5 w-5 animate-pulse" />
                Emergency Alerts
              </CardTitle>
              <CardDescription>Critical status updates requiring immediate clinical review</CardDescription>
            </CardHeader>
            <CardContent>
              {criticalPatients.length > 0 ? (
                <div className="space-y-4">
                  {criticalPatients.map((patient) => (
                    <div
                      key={patient.id}
                      className="group flex flex-col gap-3 rounded-xl border border-red-200 dark:border-red-800 bg-white dark:bg-background p-4 shadow-sm transition-all hover:shadow-md"
                    >
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="font-bold text-foreground">{patient.name}</p>
                          <p className="text-xs text-muted-foreground font-mono uppercase mt-0.5">UPI: {patient.id}</p>
                        </div>
                        <Badge variant="destructive" className="bg-red-600 text-white animate-pulse">Critical</Badge>
                      </div>

                      <div className="bg-red-50 dark:bg-red-900/20 p-2 rounded text-sm text-red-700 dark:text-red-300 border-l-2 border-red-500">
                        {patient.condition}
                      </div>

                      <div className="flex items-center justify-between mt-1">
                        <span className="text-[10px] text-muted-foreground font-medium italic">Updated {patient.time}</span>
                        <Button size="sm" variant="destructive" className="h-8 text-xs font-semibold" asChild>
                          <Link href={`/doctor/patients/${patient.id}`}>Open Record</Link>
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="py-12 text-center text-muted-foreground">
                  <CheckCircle2 className="h-12 w-12 mx-auto mb-3 opacity-20" />
                  <p>All patients currently stable.</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Improved Quick Actions */}
        <section className="space-y-4">
          <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-muted-foreground/70 ml-1">Clinical Workflows</h3>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Button variant="outline" className="h-auto py-6 flex-col gap-3 border-border/50 bg-card/50 backdrop-blur-sm transition-all hover:border-primary/40 hover:bg-primary/5 hover:scale-[1.02] shadow-sm" asChild>
              <Link href="/doctor/patients">
                <div className="rounded-full bg-blue-100 p-2 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400">
                  <Users className="h-6 w-6" />
                </div>
                <div className="text-center">
                  <span className="block font-bold">Patient Registry</span>
                  <span className="text-[10px] text-muted-foreground uppercase font-semibold">View & Manage</span>
                </div>
              </Link>
            </Button>

            <Button variant="outline" className="h-auto py-6 flex-col gap-3 border-border/50 bg-card/50 backdrop-blur-sm transition-all hover:border-primary/40 hover:bg-primary/5 hover:scale-[1.02] shadow-sm" asChild>
              <Link href="/doctor/appointments/new">
                <div className="rounded-full bg-emerald-100 p-2 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400">
                  <Plus className="h-6 w-6" />
                </div>
                <div className="text-center">
                  <span className="block font-bold">New Consultation</span>
                  <span className="text-[10px] text-muted-foreground uppercase font-semibold">Schedule Event</span>
                </div>
              </Link>
            </Button>

            <Button variant="outline" className="h-auto py-6 flex-col gap-3 border-border/50 bg-card/50 backdrop-blur-sm transition-all hover:border-primary/40 hover:bg-primary/5 hover:scale-[1.02] shadow-sm" asChild>
              <Link href="/doctor/lab-results">
                <div className="rounded-full bg-purple-100 p-2 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400">
                  <FileText className="h-6 w-6" />
                </div>
                <div className="text-center">
                  <span className="block font-bold">Lab Integration</span>
                  <span className="text-[10px] text-muted-foreground uppercase font-semibold">Upload & Review</span>
                </div>
              </Link>
            </Button>

            <Button variant="outline" className="h-auto py-6 flex-col gap-3 border-border/50 bg-card/50 backdrop-blur-sm transition-all hover:border-primary/40 hover:bg-primary/5 hover:scale-[1.02] shadow-sm" asChild>
              <Link href="/doctor/diagnoses">
                <div className="rounded-full bg-amber-100 p-2 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400">
                  <Activity className="h-6 w-6" />
                </div>
                <div className="text-center">
                  <span className="block font-bold">Clinical Diagnosis</span>
                  <span className="text-[10px] text-muted-foreground uppercase font-semibold">System Update</span>
                </div>
              </Link>
            </Button>
          </div>
        </section>
      </div>
    </div>
  )
}

