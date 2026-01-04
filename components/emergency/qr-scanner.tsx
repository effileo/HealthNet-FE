"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { QrCode, Search, Camera } from "lucide-react"

interface QrScannerProps {
  onPatientIdSubmit: (id: string) => void
}

export function QrScanner({ onPatientIdSubmit }: QrScannerProps) {
  const [patientId, setPatientId] = useState("")
  const [isScanning, setIsScanning] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (patientId.trim()) {
      onPatientIdSubmit(patientId.trim())
    }
  }

  const simulateScan = () => {
    setIsScanning(true)
    // Simulate scanning delay
    setTimeout(() => {
      setPatientId("P-2024-001")
      setIsScanning(false)
    }, 2000)
  }

  return (
    <Card className="max-w-md mx-auto">
      <CardHeader className="text-center">
        <div className="mx-auto mb-4 h-16 w-16 rounded-full bg-destructive/10 flex items-center justify-center">
          <QrCode className="h-8 w-8 text-destructive" />
        </div>
        <CardTitle className="text-2xl">Emergency Access</CardTitle>
        <p className="text-muted-foreground mt-2">
          Scan the patient's QR code or enter their ID to access emergency medical information
        </p>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* QR Scanner Area */}
        <div className="relative aspect-square rounded-lg border-2 border-dashed border-muted-foreground/25 bg-muted/50 flex flex-col items-center justify-center gap-4">
          {isScanning ? (
            <>
              <div className="animate-pulse">
                <Camera className="h-16 w-16 text-primary" />
              </div>
              <p className="text-sm text-muted-foreground">Scanning...</p>
            </>
          ) : (
            <>
              <Camera className="h-16 w-16 text-muted-foreground/50" />
              <Button onClick={simulateScan} variant="outline">
                <Camera className="mr-2 h-4 w-4" />
                Activate Camera
              </Button>
              <p className="text-xs text-muted-foreground text-center px-4">
                Position the QR code within the frame to scan
              </p>
            </>
          )}
        </div>

        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <span className="w-full border-t" />
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-background px-2 text-muted-foreground">Or enter manually</span>
          </div>
        </div>

        {/* Manual Entry Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="patientId">Patient ID</Label>
            <Input
              id="patientId"
              placeholder="e.g., P-2024-001"
              value={patientId}
              onChange={(e) => setPatientId(e.target.value)}
            />
          </div>
          <Button type="submit" className="w-full" disabled={!patientId.trim()}>
            <Search className="mr-2 h-4 w-4" />
            Access Emergency Info
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
