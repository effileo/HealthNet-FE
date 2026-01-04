"use client"

import { useState } from "react"
import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Search, Eye, FileText, Calendar } from "lucide-react"

interface Patient {
  id: string
  name: string
  upi: string
  age: number
  gender: string
  bloodType: string
  lastVisit: string
  status: "stable" | "monitoring" | "critical"
}

const mockPatients: Patient[] = [
  {
    id: "1",
    name: "Abebe Kebede",
    upi: "UPI-2024-0001",
    age: 45,
    gender: "Male",
    bloodType: "A+",
    lastVisit: "2024-12-20",
    status: "stable",
  },
  {
    id: "2",
    name: "Sara Ahmed",
    upi: "UPI-2024-0012",
    age: 32,
    gender: "Female",
    bloodType: "O+",
    lastVisit: "2024-12-22",
    status: "monitoring",
  },
  {
    id: "3",
    name: "Tadesse Gemechu",
    upi: "UPI-2024-0023",
    age: 58,
    gender: "Male",
    bloodType: "B+",
    lastVisit: "2024-12-18",
    status: "critical",
  },
  {
    id: "4",
    name: "Fatuma Hassan",
    upi: "UPI-2024-0034",
    age: 28,
    gender: "Female",
    bloodType: "AB-",
    lastVisit: "2024-12-23",
    status: "stable",
  },
  {
    id: "5",
    name: "Bekele Tadesse",
    upi: "UPI-2024-0045",
    age: 67,
    gender: "Male",
    bloodType: "O-",
    lastVisit: "2024-12-15",
    status: "monitoring",
  },
]

const statusColors: Record<string, string> = {
  stable: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
  monitoring: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300",
  critical: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300",
}

export function PatientsList() {
  const [searchQuery, setSearchQuery] = useState("")

  const filteredPatients = mockPatients.filter(
    (patient) =>
      patient.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      patient.upi.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  return (
    <Card>
      <CardHeader>
        <CardTitle>My Patients</CardTitle>
        <CardDescription>View and manage your assigned patients</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="mb-6">
          <div className="relative max-w-sm">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search patients..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9"
            />
          </div>
        </div>

        <div className="space-y-4">
          {filteredPatients.map((patient) => (
            <div
              key={patient.id}
              className="flex items-center justify-between rounded-lg border p-4 transition-colors hover:bg-muted/50"
            >
              <div className="flex items-center gap-4">
                <Avatar className="h-12 w-12">
                  <AvatarFallback className="bg-primary/10 text-primary">
                    {patient.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="font-semibold">{patient.name}</h4>
                    <Badge variant="secondary" className={statusColors[patient.status]}>
                      {patient.status}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {patient.upi} • {patient.age} yrs • {patient.gender} • Blood: {patient.bloodType}
                  </p>
                  <p className="text-xs text-muted-foreground">Last visit: {patient.lastVisit}</p>
                </div>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" asChild>
                  <Link href={`/doctor/patients/${patient.id}`}>
                    <Eye className="mr-2 h-4 w-4" />
                    View
                  </Link>
                </Button>
                <Button variant="outline" size="sm" asChild>
                  <Link href={`/doctor/patients/${patient.id}/add-diagnosis`}>
                    <FileText className="mr-2 h-4 w-4" />
                    Diagnose
                  </Link>
                </Button>
                <Button variant="outline" size="sm" asChild>
                  <Link href={`/doctor/appointments/new?patient=${patient.id}`}>
                    <Calendar className="mr-2 h-4 w-4" />
                    Schedule
                  </Link>
                </Button>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
