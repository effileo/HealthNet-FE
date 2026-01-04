"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
    Activity,
    Calendar,
    User,
    AlertCircle,
    Clock,
    CheckCircle2,
    ChevronRight
} from "lucide-react"
import Link from "next/link"

// Extended Diagnosis type matching the user's requested schema
export interface DetailedDiagnosis {
    id: string | number
    diagnosis_id: string
    disease_name: string
    symptoms: string
    medications: string
    suggestions?: string
    conclusion?: string
    doctor_id: string
    doctor_name: string
    facility_id?: string
    date: string
    status: "active" | "ongoing" | "resolved" | "pending"
    emergency_visible: boolean
}

interface DiagnosisCardProps {
    diagnosis: DetailedDiagnosis
    baseUrl?: string
}

const statusConfig = {
    active: { color: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400", icon: AlertCircle },
    ongoing: { color: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400", icon: Clock },
    resolved: { color: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400", icon: CheckCircle2 },
    pending: { color: "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400", icon: Activity },
}

export function DiagnosisCard({ diagnosis, baseUrl = "/patient/records" }: DiagnosisCardProps) {
    const StatusIcon = statusConfig[diagnosis.status]?.icon || Activity

    return (
        <Link href={`${baseUrl}/${diagnosis.id}`}>
            <Card className="cursor-pointer transition-all hover:scale-[1.01] hover:shadow-md border-l-4 group" style={{ borderLeftColor: diagnosis.status === 'active' ? '#ef4444' : diagnosis.status === 'ongoing' ? '#3b82f6' : '#22c55e' }}>
                <CardContent className="p-5">
                    <div className="flex items-center justify-between">
                        <div className="space-y-1.5">
                            <div className="flex items-center gap-2">
                                <h4 className="font-bold text-lg text-foreground group-hover:text-primary transition-colors">
                                    {diagnosis.disease_name}
                                </h4>
                                <Badge variant="secondary" className={statusConfig[diagnosis.status]?.color}>
                                    {diagnosis.status}
                                </Badge>
                                {diagnosis.emergency_visible && (
                                    <Badge variant="outline" className="border-red-200 text-red-600 bg-red-50 dark:bg-red-900/10">
                                        Emergency Visible
                                    </Badge>
                                )}
                            </div>
                            <div className="flex items-center gap-4 text-sm text-muted-foreground">
                                <span className="flex items-center gap-1.5">
                                    <Calendar className="h-3.5 w-3.5" />
                                    {new Date(diagnosis.date).toLocaleDateString()}
                                </span>
                                <span className="flex items-center gap-1.5">
                                    <User className="h-3.5 w-3.5" />
                                    {diagnosis.doctor_name}
                                </span>
                            </div>
                        </div>
                        <ChevronRight className="h-5 w-5 text-muted-foreground group-hover:translate-x-1 transition-transform" />
                    </div>

                    <div className="mt-4 pl-3 border-l-2 border-muted">
                        <p className="text-sm text-muted-foreground line-clamp-2">
                            <span className="font-medium text-foreground">Symptoms: </span>
                            {diagnosis.symptoms}
                        </p>
                    </div>
                </CardContent>
            </Card>
        </Link>
    )
}
