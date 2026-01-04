"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { FlaskConical, Download, Eye } from "lucide-react"

const labResults = [
  {
    id: "1",
    date: "2024-12-18",
    type: "Complete Blood Count (CBC)",
    status: "normal",
    doctor: "Dr. Hana Tesfaye",
    summary: "All values within normal range",
  },
  {
    id: "2",
    date: "2024-12-18",
    type: "Fasting Blood Glucose",
    status: "abnormal",
    doctor: "Dr. Hana Tesfaye",
    summary: "Slightly elevated - 126 mg/dL (Target: <100)",
  },
  {
    id: "3",
    date: "2024-11-10",
    type: "Lipid Panel",
    status: "normal",
    doctor: "Dr. Hana Tesfaye",
    summary: "Cholesterol levels normal",
  },
  {
    id: "4",
    date: "2024-10-01",
    type: "HbA1c",
    status: "abnormal",
    doctor: "Dr. Hana Tesfaye",
    summary: "7.2% - Above target (Target: <7%)",
  },
  {
    id: "5",
    date: "2024-08-15",
    type: "Comprehensive Metabolic Panel",
    status: "normal",
    doctor: "Dr. Dawit Haile",
    summary: "Kidney and liver function normal",
  },
]

const statusColors: Record<string, string> = {
  normal: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
  abnormal: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300",
  pending: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300",
}

export function LabResultsView() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <FlaskConical className="h-5 w-5" />
          Laboratory Results
        </CardTitle>
        <CardDescription>View your lab test results and reports</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {labResults.map((result) => (
            <div key={result.id} className="rounded-lg border p-4">
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                    <FlaskConical className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="font-semibold">{result.type}</h4>
                      <Badge variant="secondary" className={statusColors[result.status]}>
                        {result.status}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {result.date} • Ordered by {result.doctor}
                    </p>
                    <p className="mt-2 text-sm">{result.summary}</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">
                    <Eye className="mr-1 h-4 w-4" />
                    View
                  </Button>
                  <Button variant="ghost" size="sm">
                    <Download className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
