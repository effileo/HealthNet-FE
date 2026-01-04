"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, Loader2, User } from "lucide-react"

export function ProfileForm() {
  const [isLoading, setIsLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [formData, setFormData] = useState({
    firstName: "Abebe",
    lastName: "Kebede",
    email: "abebe@email.com",
    phone: "+251 91 123 4567",
    address: "Addis Ababa, Bole Sub-city, Woreda 03",
  })

  // Read-only data
  const readOnlyData = {
    upi: "UPI-2024-0001",
    dateOfBirth: "1979-03-15",
    gender: "Male",
    bloodType: "A+",
    insuranceStatus: "Active",
    insuranceProvider: "Ethiopian Insurance Corporation",
    assignedDoctor: "Dr. Hana Tesfaye",
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    await new Promise((resolve) => setTimeout(resolve, 1500))

    setIsLoading(false)
    setSuccess(true)

    setTimeout(() => setSuccess(false), 3000)
  }

  return (
    <div className="space-y-6">
      {/* Profile Header */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col items-center gap-4 md:flex-row md:items-start">
            <Avatar className="h-24 w-24">
              <AvatarFallback className="bg-primary text-primary-foreground text-2xl">AK</AvatarFallback>
            </Avatar>
            <div className="text-center md:text-left">
              <h2 className="text-2xl font-bold">
                {formData.firstName} {formData.lastName}
              </h2>
              <p className="text-muted-foreground">
                <Badge variant="outline" className="mr-2">
                  {readOnlyData.upi}
                </Badge>
                Patient since January 2024
              </p>
              <div className="mt-2 flex flex-wrap justify-center gap-2 md:justify-start">
                <Badge>{readOnlyData.bloodType}</Badge>
                <Badge variant="secondary">{readOnlyData.insuranceStatus} Insurance</Badge>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Editable Information */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <User className="h-5 w-5" />
            Contact Information
          </CardTitle>
          <CardDescription>Update your contact details</CardDescription>
        </CardHeader>
        <CardContent>
          {success && (
            <Alert className="mb-6 border-green-200 bg-green-50 dark:border-green-800 dark:bg-green-950">
              <CheckCircle className="h-5 w-5 text-green-600" />
              <AlertDescription className="text-green-800 dark:text-green-200">
                Profile updated successfully!
              </AlertDescription>
            </Alert>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="firstName">First Name</Label>
                <Input
                  id="firstName"
                  value={formData.firstName}
                  onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="lastName">Last Name</Label>
                <Input
                  id="lastName"
                  value={formData.lastName}
                  onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number</Label>
                <Input
                  id="phone"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="address">Address</Label>
              <Textarea
                id="address"
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                rows={2}
              />
            </div>

            <Button type="submit" disabled={isLoading}>
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Saving...
                </>
              ) : (
                "Save Changes"
              )}
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Read-only Information */}
      <Card>
        <CardHeader>
          <CardTitle>Medical Information</CardTitle>
          <CardDescription>This information can only be modified by your healthcare provider</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Date of Birth</p>
              <p className="font-medium">{readOnlyData.dateOfBirth}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Gender</p>
              <p className="font-medium">{readOnlyData.gender}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Blood Type</p>
              <p className="font-medium">{readOnlyData.bloodType}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Assigned Doctor</p>
              <p className="font-medium">{readOnlyData.assignedDoctor}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Insurance Provider</p>
              <p className="font-medium">{readOnlyData.insuranceProvider}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Insurance Status</p>
              <Badge variant="default">{readOnlyData.insuranceStatus}</Badge>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
