"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { CheckCircle, Loader2, X } from "lucide-react"

const mockDoctors = [
  { id: "1", name: "Dr. Hana Tesfaye", specialization: "Internal Medicine", patients: 12 },
  { id: "2", name: "Dr. Dawit Haile", specialization: "Cardiology", patients: 8 },
  { id: "3", name: "Dr. Meron Alemu", specialization: "Pediatrics", patients: 15 },
]

const mockPatients = [
  { id: "1", name: "Abebe Kebede", upi: "UPI-2024-0001", assignedDoctor: "Dr. Hana Tesfaye" },
  { id: "2", name: "Sara Ahmed", upi: "UPI-2024-0002", assignedDoctor: null },
  { id: "3", name: "Tadesse Gemechu", upi: "UPI-2024-0003", assignedDoctor: null },
  { id: "4", name: "Fatuma Hassan", upi: "UPI-2024-0004", assignedDoctor: "Dr. Dawit Haile" },
  { id: "5", name: "Bekele Tadesse", upi: "UPI-2024-0005", assignedDoctor: null },
]

export function AssignmentForm() {
  const [selectedDoctor, setSelectedDoctor] = useState("")
  const [selectedPatient, setSelectedPatient] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [success, setSuccess] = useState(false)

  const handleAssign = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!selectedDoctor || !selectedPatient) return

    setIsLoading(true)
    await new Promise((resolve) => setTimeout(resolve, 1000))
    setIsLoading(false)
    setSuccess(true)

    setTimeout(() => {
      setSuccess(false)
      setSelectedDoctor("")
      setSelectedPatient("")
    }, 3000)
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Assign Patient to Doctor</CardTitle>
          <CardDescription>
            Link a patient to their assigned healthcare provider for treatment continuity.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {success && (
            <Alert className="mb-6 border-green-200 bg-green-50 dark:border-green-800 dark:bg-green-950">
              <CheckCircle className="h-5 w-5 text-green-600" />
              <AlertDescription className="text-green-800 dark:text-green-200">
                Patient successfully assigned to doctor!
              </AlertDescription>
            </Alert>
          )}

          <form onSubmit={handleAssign} className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label>Select Doctor *</Label>
                <Select value={selectedDoctor} onValueChange={setSelectedDoctor}>
                  <SelectTrigger>
                    <SelectValue placeholder="Choose a doctor" />
                  </SelectTrigger>
                  <SelectContent>
                    {mockDoctors.map((doctor) => (
                      <SelectItem key={doctor.id} value={doctor.id}>
                        {doctor.name} - {doctor.specialization}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Select Patient *</Label>
                <Select value={selectedPatient} onValueChange={setSelectedPatient}>
                  <SelectTrigger>
                    <SelectValue placeholder="Choose a patient" />
                  </SelectTrigger>
                  <SelectContent>
                    {mockPatients
                      .filter((p) => !p.assignedDoctor)
                      .map((patient) => (
                        <SelectItem key={patient.id} value={patient.id}>
                          {patient.name} ({patient.upi})
                        </SelectItem>
                      ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <Button type="submit" disabled={isLoading || !selectedDoctor || !selectedPatient}>
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Assigning...
                </>
              ) : (
                "Assign Patient"
              )}
            </Button>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Current Assignments</CardTitle>
          <CardDescription>View and manage existing patient-doctor assignments</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Patient</TableHead>
                  <TableHead>UPI</TableHead>
                  <TableHead>Assigned Doctor</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockPatients.map((patient) => (
                  <TableRow key={patient.id}>
                    <TableCell className="font-medium">{patient.name}</TableCell>
                    <TableCell>
                      <Badge variant="outline">{patient.upi}</Badge>
                    </TableCell>
                    <TableCell>
                      {patient.assignedDoctor ? (
                        <span className="text-foreground">{patient.assignedDoctor}</span>
                      ) : (
                        <span className="text-muted-foreground italic">Unassigned</span>
                      )}
                    </TableCell>
                    <TableCell className="text-right">
                      {patient.assignedDoctor && (
                        <Button variant="ghost" size="sm">
                          <X className="h-4 w-4 mr-1" />
                          Remove
                        </Button>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
