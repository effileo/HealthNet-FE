"use client"

import type React from "react"

import { useState, useCallback } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { CheckCircle, Loader2, Upload, X, FileText, ShieldCheck, AlertCircle } from "lucide-react"
import { mockPatients } from "@/lib/mock-data/data"

const testTypes = [
  "Complete Blood Count (CBC)",
  "Fasting Blood Glucose",
  "HbA1c",
  "Lipid Panel",
  "Liver Function Test",
  "Kidney Function Test",
  "Thyroid Panel",
  "Urinalysis",
  "X-Ray",
  "CT Scan",
  "MRI",
  "ECG",
  "Other",
]

export function UploadLabResultForm() {
  const [isLoading, setIsLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [file, setFile] = useState<File | null>(null)
  const [formData, setFormData] = useState({
    patientId: "",
    resultType: "",
    notes: "",
  })

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    const droppedFile = e.dataTransfer.files[0]
    if (droppedFile && (droppedFile.type === "application/pdf" || droppedFile.type.startsWith("image/"))) {
      setFile(droppedFile)
    }
  }, [])

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0]
    if (selectedFile) {
      setFile(selectedFile)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!file || !formData.patientId || !formData.resultType) return

    setIsLoading(true)
    await new Promise((resolve) => setTimeout(resolve, 2000))
    setIsLoading(false)
    setSuccess(true)

    setTimeout(() => {
      setSuccess(false)
      setFile(null)
      setFormData({ patientId: "", resultType: "", notes: "" })
    }, 5000)
  }

  const updateField = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  if (success) {
    return (
      <Card className="border-success/50 bg-success/5 animate-in zoom-in duration-300">
        <CardContent className="pt-8 pb-8 text-center space-y-4">
          <div className="mx-auto h-16 w-16 rounded-full bg-success/20 flex items-center justify-center">
            <CheckCircle className="h-10 w-10 text-success" />
          </div>
          <div className="space-y-2">
            <h3 className="text-xl font-bold text-success">Transmission Verified</h3>
            <p className="text-muted-foreground max-w-xs mx-auto">
              Lab results for <strong>{mockPatients.find(p => p.id === formData.patientId)?.firstName}</strong> have been securely uploaded and indexed.
            </p>
          </div>
          <Button variant="outline" onClick={() => setSuccess(false)} className="mt-4">
            Upload Another
          </Button>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="shadow-xl border-border/50 overflow-hidden">
      <CardHeader className="bg-muted/30">
        <div className="flex items-center gap-3 mb-2">
          <div className="bg-primary/10 p-2 rounded-lg text-primary"><FileText className="h-5 w-5" /></div>
          <CardTitle className="text-xl font-bold">Laboratory Data Integration</CardTitle>
        </div>
        <CardDescription>Digitize and link laboratory reports to the national patient record system.</CardDescription>
      </CardHeader>
      <CardContent className="pt-8">
        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="patientId" className="font-bold text-xs uppercase tracking-wider">Patient Registry Selection *</Label>
              <Select value={formData.patientId} onValueChange={(value) => updateField("patientId", value)}>
                <SelectTrigger className="h-12 border-2 hover:border-primary/50 transition-colors">
                  <SelectValue placeholder="Search patient database" />
                </SelectTrigger>
                <SelectContent>
                  {mockPatients.map((patient) => (
                    <SelectItem key={patient.id} value={patient.id}>
                      <span className="font-bold">{patient.firstName} {patient.lastName}</span>
                      <span className="ml-2 text-[10px] text-muted-foreground bg-muted px-1.5 py-0.5 rounded">{patient.id}</span>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="resultType" className="font-bold text-xs uppercase tracking-wider">Diagnostic Test Type *</Label>
              <Select value={formData.resultType} onValueChange={(value) => updateField("resultType", value)}>
                <SelectTrigger className="h-12 border-2 hover:border-primary/50 transition-colors">
                  <SelectValue placeholder="Select test category" />
                </SelectTrigger>
                <SelectContent>
                  {testTypes.map((type) => (
                    <SelectItem key={type} value={type.toLowerCase().replace(/\s+/g, "_")}>
                      {type}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* File Upload Zone */}
          <div className="space-y-3">
            <Label className="font-bold text-xs uppercase tracking-wider">Digital Report (PDF / High-res Scan) *</Label>
            <div
              onDrop={handleDrop}
              onDragOver={(e) => e.preventDefault()}
              className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-muted-foreground/25 bg-muted/20 p-12 transition-all hover:bg-muted/40 hover:border-primary/40 group"
            >
              {file ? (
                <div className="flex items-center gap-6 p-4 bg-background rounded-xl border shadow-sm animate-in fade-in slide-in-from-top-4">
                  <div className="bg-primary/10 p-3 rounded-lg text-primary"><FileText className="h-8 w-8" /></div>
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-sm truncate">{file.name}</p>
                    <p className="text-[10px] text-muted-foreground uppercase font-black">{(file.size / 1024 / 1024).toFixed(2)} MB • READY</p>
                  </div>
                  <Button type="button" variant="ghost" size="icon" onClick={() => setFile(null)} className="hover:bg-destructive/10 hover:text-destructive">
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              ) : (
                <>
                  <div className="mb-4 h-16 w-16 rounded-full bg-primary/5 flex items-center justify-center text-primary/40 group-hover:scale-110 transition-transform">
                    <Upload className="h-8 w-8" />
                  </div>
                  <p className="mb-2 text-sm font-bold text-foreground">
                    Drop report files here to initiate upload
                  </p>
                  <p className="text-xs text-muted-foreground mb-6">Secured PDF, JPG, or PNG (Max 15MB)</p>
                  <Button type="button" variant="outline" className="relative h-10 px-8 font-bold border-2">
                    Browse Files
                    <Input
                      type="file"
                      accept=".pdf,image/*"
                      onChange={handleFileSelect}
                      className="absolute inset-0 opacity-0 cursor-pointer"
                    />
                  </Button>
                </>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="notes" className="font-bold text-xs uppercase tracking-wider">Clinical Interpretation & Highlights</Label>
            <Textarea
              id="notes"
              value={formData.notes}
              onChange={(e) => updateField("notes", e.target.value)}
              placeholder="Provide context or critical findings for the attending physician..."
              rows={4}
              className="resize-none border-2 focus:border-primary/50"
            />
          </div>

          <div className="flex flex-col gap-4">
            <Button
              type="submit"
              size="lg"
              className="w-full h-14 text-lg font-black tracking-tight shadow-lg shadow-primary/20"
              disabled={isLoading || !file || !formData.patientId || !formData.resultType}
            >
              {isLoading ? (
                <>
                  <Loader2 className="mr-3 h-5 w-5 animate-spin" />
                  AUTHENTICATING & UPLOADING...
                </>
              ) : (
                <>
                  <ShieldCheck className="mr-3 h-5 w-5" />
                  SECURELY COMMIT RESULTS
                </>
              )}
            </Button>

            <p className="text-[10px] text-center text-muted-foreground font-medium uppercase tracking-widest flex items-center justify-center gap-2">
              <AlertCircle className="h-3.5 w-3.5 text-primary" />
              encrypted in-transit • audit log trail active
            </p>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
