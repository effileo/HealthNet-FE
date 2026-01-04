"use client"

import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { StatsCard } from "@/components/dashboard/stats-card"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
    FileText,
    Calendar,
    FlaskConical,
    QrCode,
    Clock,
    AlertTriangle,
    User,
    ArrowRight,
    Droplets,
    Zap,
    ShieldCheck
} from "lucide-react"
import Link from "next/link"
import {
    PatientUser,
    Appointment,
    LabResult,
    Diagnosis,
    EmergencyInfo
} from "@/lib/types"

interface PatientDashboardProps {
    patient: PatientUser
    appointments: Appointment[]
    labResults: LabResult[]
    diagnoses: Diagnosis[]
    emergencyInfo: EmergencyInfo | null
}

export function PatientDashboard({
    patient,
    appointments,
    labResults,
    diagnoses,
    emergencyInfo
}: PatientDashboardProps) {

    const nextAppointment = appointments.find(app => app.status === "upcoming")

    // Sort by date descending
    const latestLab = [...labResults].sort((a, b) =>
        new Date(b.orderedDate).getTime() - new Date(a.orderedDate).getTime()
    )[0]

    return (
        <div className="flex flex-col min-h-screen bg-muted/10">
            <DashboardHeader
                title={`Welcome, ${patient.firstName}`}
                subtitle="Your health overview and national medical records at a glance."
            />

            <div className="p-6 space-y-8 max-w-[1600px] mx-auto w-full">
                {/* Quick Stats */}
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <StatsCard title="Health History" value={diagnoses.length.toString()} iconName="file-text" description="Total diagnoses" />
                    <StatsCard title="Lab Results" value={labResults.length.toString()} iconName="flask-conical" description="Total tests" />
                    <StatsCard title="Appointments" value={appointments.length.toString()} iconName="calendar" description="Scheduled" />
                    <StatsCard title="Current Meds" value={emergencyInfo?.currentMedications.length.toString() || "0"} iconName="activity" description="Active prescriptions" />
                </div>

                <div className="grid gap-6 lg:grid-cols-3">
                    {/* Next Appointment & Latest Lab */}
                    <div className="lg:col-span-2 space-y-6">
                        <div className="grid gap-6 md:grid-cols-2">
                            {/* Next Appointment Card */}
                            <Card className="shadow-md border-border/50 overflow-hidden">
                                <CardHeader className="bg-primary/5 pb-4">
                                    <CardTitle className="text-lg flex items-center gap-2">
                                        <Calendar className="h-5 w-5 text-primary" />
                                        Upcoming Visit
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="pt-6">
                                    {nextAppointment ? (
                                        <div className="space-y-4">
                                            <div className="flex items-start gap-4">
                                                <div className="flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-lg">
                                                    <span className="text-xl font-bold">{new Date(nextAppointment.date).getDate()}</span>
                                                    <span className="text-[10px] uppercase font-bold">{new Date(nextAppointment.date).toLocaleString('default', { month: 'short' })}</span>
                                                </div>
                                                <div className="space-y-1">
                                                    <h4 className="font-bold text-foreground leading-tight">{nextAppointment.reason}</h4>
                                                    <div className="flex flex-col gap-1 text-sm text-muted-foreground">
                                                        <span className="flex items-center gap-1.5"><User className="h-3.5 w-3.5" /> Dr. Hana Tesfaye</span>
                                                        <span className="flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" /> {nextAppointment.time}</span>
                                                    </div>
                                                </div>
                                            </div>
                                            <Button variant="outline" className="w-full mt-2 group" asChild>
                                                <Link href="/patient/appointments">
                                                    Manage Schedule <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                                                </Link>
                                            </Button>
                                        </div>
                                    ) : (
                                        <div className="py-6 text-center text-muted-foreground italic">No upcoming appointments.</div>
                                    )}
                                </CardContent>
                            </Card>

                            {/* Latest Lab Card */}
                            <Card className="shadow-md border-border/50 overflow-hidden">
                                <CardHeader className="bg-accent/5 pb-4">
                                    <CardTitle className="text-lg flex items-center gap-2">
                                        <FlaskConical className="h-5 w-5 text-accent" />
                                        Recent Lab Result
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="pt-6">
                                    {latestLab ? (
                                        <div className="space-y-4">
                                            <div className="rounded-xl border border-border/50 p-4 bg-muted/10">
                                                <div className="flex items-start justify-between">
                                                    <div className="space-y-1">
                                                        <h4 className="font-bold text-foreground">{latestLab.testType}</h4>
                                                        <p className="text-xs text-muted-foreground font-medium">{new Date(latestLab.orderedDate).toLocaleDateString()}</p>
                                                    </div>
                                                    <Badge
                                                        variant={latestLab.status === "normal" ? "secondary" : "destructive"}
                                                        className="px-2.5 py-0.5 uppercase tracking-tighter text-[10px]"
                                                    >
                                                        {latestLab.status}
                                                    </Badge>
                                                </div>
                                                {latestLab.results && (
                                                    <p className="mt-3 text-sm font-semibold text-primary">{latestLab.results.value} {latestLab.results.unit}</p>
                                                )}
                                            </div>
                                            <Button variant="outline" className="w-full group" asChild>
                                                <Link href="/patient/lab-results">
                                                    All Results <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                                                </Link>
                                            </Button>
                                        </div>
                                    ) : (
                                        <div className="py-6 text-center text-muted-foreground italic">No lab results found.</div>
                                    )}
                                </CardContent>
                            </Card>
                        </div>

                        {/* Quick Actions Grid */}
                        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-4">
                            <Button variant="outline" className="h-auto py-6 flex-col gap-3 transition-all hover:bg-primary/5 hover:border-primary/30" asChild>
                                <Link href="/patient/records">
                                    <div className="rounded-full bg-blue-100 p-2.5 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400 shadow-sm"><FileText className="h-6 w-6" /></div>
                                    <span className="font-bold text-sm">Records</span>
                                </Link>
                            </Button>
                            <Button variant="outline" className="h-auto py-6 flex-col gap-3 transition-all hover:bg-primary/5 hover:border-primary/30" asChild>
                                <Link href="/patient/lab-results">
                                    <div className="rounded-full bg-emerald-100 p-2.5 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400 shadow-sm"><FlaskConical className="h-6 w-6" /></div>
                                    <span className="font-bold text-sm">Labs</span>
                                </Link>
                            </Button>
                            <Button variant="outline" className="h-auto py-6 flex-col gap-3 transition-all hover:bg-primary/5 hover:border-primary/30" asChild>
                                <Link href="/patient/appointments">
                                    <div className="rounded-full bg-purple-100 p-2.5 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400 shadow-sm"><Calendar className="h-6 w-6" /></div>
                                    <span className="font-bold text-sm">Booking</span>
                                </Link>
                            </Button>
                            <Button variant="outline" className="h-auto py-6 flex-col gap-3 transition-all hover:bg-primary/5 hover:border-primary/30" asChild>
                                <Link href="/patient/qr-code">
                                    <div className="rounded-full bg-amber-100 p-2.5 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400 shadow-sm"><QrCode className="h-6 w-6" /></div>
                                    <span className="font-bold text-sm">QR Code</span>
                                </Link>
                            </Button>
                        </div>
                    </div>

                    {/* Emergency Sidebar Case */}
                    <div className="space-y-6">
                        <Card className="border-red-200 dark:border-red-900/50 shadow-lg bg-red-50/50 dark:bg-red-900/10 overflow-hidden relative">
                            <div className="absolute top-0 right-0 p-2 opacity-5 scale-150"><ShieldCheck className="h-24 w-24" /></div>
                            <CardHeader className="relative items-center text-center pb-2">
                                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-600 text-white shadow-red-500/50 shadow-lg mb-4">
                                    <AlertTriangle className="h-6 w-6" />
                                </div>
                                <CardTitle className="text-xl font-bold text-red-700 dark:text-red-400">Emergency Profile</CardTitle>
                                {/* <CardDescription>Always keep this synchronzied</CardDescription> */}
                            </CardHeader>
                            <CardContent className="relative space-y-6 pt-4">
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="bg-white dark:bg-muted/20 p-3 rounded-xl border border-red-100 dark:border-red-800 shadow-sm">
                                        <div className="flex items-center gap-2 mb-1 text-red-600"><Droplets className="h-4 w-4" /><span className="text-[10px] font-bold uppercase">Blood Type</span></div>
                                        <p className="text-2xl font-black text-foreground">{emergencyInfo?.bloodType || patient.bloodType}</p>
                                    </div>
                                    <div className="bg-white dark:bg-muted/20 p-3 rounded-xl border border-red-100 dark:border-red-800 shadow-sm">
                                        <div className="flex items-center gap-2 mb-1 text-red-600"><Zap className="h-4 w-4" /><span className="text-[10px] font-bold uppercase">Allergies</span></div>
                                        <p className="text-sm font-bold text-foreground line-clamp-1">{emergencyInfo?.allergies[0] || "None"}</p>
                                    </div>
                                </div>

                                <div className="space-y-3">
                                    <h5 className="text-[10px] font-black uppercase text-muted-foreground tracking-widest pl-1">Primary Contacts</h5>
                                    <div className="bg-white dark:bg-muted/20 p-4 rounded-xl border border-red-100 dark:border-red-800 shadow-sm">
                                        <p className="font-bold text-foreground">{patient.emergencyContact.name}</p>
                                        <p className="text-sm text-primary font-bold mt-1">{patient.emergencyContact.phone}</p>
                                        <Badge variant="outline" className="mt-2 text-[10px] border-red-200 text-red-600 uppercase font-black">{patient.emergencyContact.relationship}</Badge>
                                    </div>
                                </div>

                                <div className="pt-2 flex flex-col gap-3">
                                    <Button variant="outline" className="w-full border-red-200 dark:border-red-900 border-2 hover:bg-red-50 font-bold" asChild>
                                        <Link href="/patient/emergency-info">Manage Emergency Card</Link>
                                    </Button>
                                    <Button variant="destructive" className="w-full font-bold shadow-red-500/20 shadow-lg" asChild>
                                        <Link href="/patient/qr-code">
                                            <QrCode className="mr-2 h-4 w-4" />
                                            Show My SafePass QR
                                        </Link>
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>

                        <div className="bg-muted/30 rounded-2xl border-2 border-dashed border-muted p-6 text-center">
                            <ShieldCheck className="h-8 w-8 text-primary mx-auto mb-3 opacity-40" />
                            <p className="text-xs text-muted-foreground leading-relaxed font-medium">
                                Your medical data is encrypted and managed under the National Health Information Protection Act of Ethiopia.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
