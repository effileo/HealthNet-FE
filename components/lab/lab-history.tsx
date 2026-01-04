"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, Download, Eye } from "lucide-react"

interface LabResult {
  id: string
  patientName: string
  patientUpi: string
  testType: string
  status: "normal" | "abnormal" | "critical"
  uploadDate: string
  uploadedBy: string
}

const mockLabHistory: LabResult[] = [
  {
    id: "1",
    patientName: "Abebe Kebede",
    patientUpi: "UPI-2024-0001",
    testType: "Complete Blood Count",
    status: "normal",
    uploadDate: "2024-12-18",
    uploadedBy: "Tigist Mengistu",
  },
  {
    id: "2",
    patientName: "Abebe Kebede",
    patientUpi: "UPI-2024-0001",
    testType: "Fasting Blood Glucose",
    status: "abnormal",
    uploadDate: "2024-12-18",
    uploadedBy: "Tigist Mengistu",
  },
  {
    id: "3",
    patientName: "Sara Ahmed",
    patientUpi: "UPI-2024-0012",
    testType: "Lipid Panel",
    status: "normal",
    uploadDate: "2024-12-17",
    uploadedBy: "Tigist Mengistu",
  },
  {
    id: "4",
    patientName: "Tadesse Gemechu",
    patientUpi: "UPI-2024-0023",
    testType: "HbA1c",
    status: "critical",
    uploadDate: "2024-12-16",
    uploadedBy: "Tigist Mengistu",
  },
  {
    id: "5",
    patientName: "Fatuma Hassan",
    patientUpi: "UPI-2024-0034",
    testType: "Thyroid Panel",
    status: "normal",
    uploadDate: "2024-12-15",
    uploadedBy: "Tigist Mengistu",
  },
  {
    id: "6",
    patientName: "Bekele Tadesse",
    patientUpi: "UPI-2024-0045",
    testType: "Liver Function Test",
    status: "abnormal",
    uploadDate: "2024-12-14",
    uploadedBy: "Tigist Mengistu",
  },
]

const statusColors: Record<string, string> = {
  normal: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
  abnormal: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300",
  critical: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300",
}

export function LabHistory() {
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")

  const filteredResults = mockLabHistory.filter((result) => {
    const matchesSearch =
      result.patientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      result.patientUpi.toLowerCase().includes(searchQuery.toLowerCase()) ||
      result.testType.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = statusFilter === "all" || result.status === statusFilter
    return matchesSearch && matchesStatus
  })

  return (
    <Card>
      <CardHeader>
        <CardTitle>Lab Results History</CardTitle>
        <CardDescription>View all uploaded lab results</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between mb-6">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search results..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9"
            />
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Results</SelectItem>
              <SelectItem value="normal">Normal</SelectItem>
              <SelectItem value="abnormal">Abnormal</SelectItem>
              <SelectItem value="critical">Critical</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Patient</TableHead>
                <TableHead>Test Type</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Upload Date</TableHead>
                <TableHead>Uploaded By</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredResults.map((result) => (
                <TableRow key={result.id}>
                  <TableCell>
                    <div>
                      <p className="font-medium">{result.patientName}</p>
                      <p className="text-xs text-muted-foreground">{result.patientUpi}</p>
                    </div>
                  </TableCell>
                  <TableCell>{result.testType}</TableCell>
                  <TableCell>
                    <Badge variant="secondary" className={statusColors[result.status]}>
                      {result.status}
                    </Badge>
                  </TableCell>
                  <TableCell>{result.uploadDate}</TableCell>
                  <TableCell>{result.uploadedBy}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button variant="ghost" size="icon">
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon">
                        <Download className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  )
}
