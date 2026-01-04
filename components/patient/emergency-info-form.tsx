"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, Loader2, AlertTriangle, X, Plus } from "lucide-react"

export function EmergencyInfoForm() {
  const [isLoading, setIsLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [formData, setFormData] = useState({
    bloodType: "A+",
    emergencyContactName: "Kebede Tadesse",
    emergencyContactPhone: "+251 91 765 4321",
    emergencyContactRelation: "Brother",
  })
  const [allergies, setAllergies] = useState(["Penicillin", "Peanuts"])
  const [chronicDiseases, setChronicDiseases] = useState(["Hypertension", "Type 2 Diabetes"])
  const [newAllergy, setNewAllergy] = useState("")
  const [newDisease, setNewDisease] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    await new Promise((resolve) => setTimeout(resolve, 1500))

    setIsLoading(false)
    setSuccess(true)

    setTimeout(() => setSuccess(false), 3000)
  }

  const addAllergy = () => {
    if (newAllergy.trim() && !allergies.includes(newAllergy.trim())) {
      setAllergies([...allergies, newAllergy.trim()])
      setNewAllergy("")
    }
  }

  const removeAllergy = (allergy: string) => {
    setAllergies(allergies.filter((a) => a !== allergy))
  }

  const addDisease = () => {
    if (newDisease.trim() && !chronicDiseases.includes(newDisease.trim())) {
      setChronicDiseases([...chronicDiseases, newDisease.trim()])
      setNewDisease("")
    }
  }

  const removeDisease = (disease: string) => {
    setChronicDiseases(chronicDiseases.filter((d) => d !== disease))
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <AlertTriangle className="h-5 w-5 text-destructive" />
          Emergency Information
        </CardTitle>
        <CardDescription>
          This information is critical for emergency situations and will be visible when your QR code is scanned.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {success && (
          <Alert className="mb-6 border-green-200 bg-green-50 dark:border-green-800 dark:bg-green-950">
            <CheckCircle className="h-5 w-5 text-green-600" />
            <AlertDescription className="text-green-800 dark:text-green-200">
              Emergency information updated successfully!
            </AlertDescription>
          </Alert>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Blood Type */}
          <div className="space-y-2">
            <Label htmlFor="bloodType">Blood Type</Label>
            <Select
              value={formData.bloodType}
              onValueChange={(value) => setFormData({ ...formData, bloodType: value })}
            >
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Select blood type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="A+">A+</SelectItem>
                <SelectItem value="A-">A-</SelectItem>
                <SelectItem value="B+">B+</SelectItem>
                <SelectItem value="B-">B-</SelectItem>
                <SelectItem value="AB+">AB+</SelectItem>
                <SelectItem value="AB-">AB-</SelectItem>
                <SelectItem value="O+">O+</SelectItem>
                <SelectItem value="O-">O-</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Allergies */}
          <div className="space-y-2">
            <Label>Known Allergies</Label>
            <div className="flex flex-wrap gap-2 mb-2">
              {allergies.map((allergy) => (
                <Badge key={allergy} variant="destructive" className="text-sm">
                  {allergy}
                  <button type="button" onClick={() => removeAllergy(allergy)} className="ml-2 hover:opacity-70">
                    <X className="h-3 w-3" />
                  </button>
                </Badge>
              ))}
            </div>
            <div className="flex gap-2">
              <Input
                placeholder="Add allergy"
                value={newAllergy}
                onChange={(e) => setNewAllergy(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addAllergy())}
              />
              <Button type="button" variant="outline" onClick={addAllergy}>
                <Plus className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Chronic Diseases */}
          <div className="space-y-2">
            <Label>Chronic Conditions</Label>
            <div className="flex flex-wrap gap-2 mb-2">
              {chronicDiseases.map((disease) => (
                <Badge key={disease} variant="secondary" className="text-sm">
                  {disease}
                  <button type="button" onClick={() => removeDisease(disease)} className="ml-2 hover:opacity-70">
                    <X className="h-3 w-3" />
                  </button>
                </Badge>
              ))}
            </div>
            <div className="flex gap-2">
              <Input
                placeholder="Add chronic condition"
                value={newDisease}
                onChange={(e) => setNewDisease(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addDisease())}
              />
              <Button type="button" variant="outline" onClick={addDisease}>
                <Plus className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Emergency Contact */}
          <div className="space-y-4">
            <Label className="text-base font-semibold">Emergency Contact</Label>
            <div className="grid gap-4 md:grid-cols-3">
              <div className="space-y-2">
                <Label htmlFor="emergencyContactName">Name</Label>
                <Input
                  id="emergencyContactName"
                  value={formData.emergencyContactName}
                  onChange={(e) => setFormData({ ...formData, emergencyContactName: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="emergencyContactPhone">Phone</Label>
                <Input
                  id="emergencyContactPhone"
                  value={formData.emergencyContactPhone}
                  onChange={(e) => setFormData({ ...formData, emergencyContactPhone: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="emergencyContactRelation">Relationship</Label>
                <Input
                  id="emergencyContactRelation"
                  value={formData.emergencyContactRelation}
                  onChange={(e) => setFormData({ ...formData, emergencyContactRelation: e.target.value })}
                />
              </div>
            </div>
          </div>

          <Button type="submit" disabled={isLoading}>
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Saving...
              </>
            ) : (
              "Save Emergency Information"
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
