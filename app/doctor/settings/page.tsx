"use client"

import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import {
    User,
    Stethoscope,
    Bell,
    Shield,
    Clock,
    Save,
    RotateCcw,
    Camera,
    Mail,
    Smartphone
} from "lucide-react"

export default function DoctorSettings() {
    return (
        <div className="flex flex-col min-h-screen bg-muted/10">
            <DashboardHeader
                title="Practitioner Settings"
                subtitle="Manage your professional profile and consultation preferences."
            />

            <div className="p-6 space-y-8 max-w-[1200px] mx-auto w-full">
                <div className="grid gap-6 md:grid-cols-3">
                    {/* Navigation Sidebar (Local) */}
                    <div className="space-y-1">
                        <Button variant="secondary" className="w-full justify-start gap-3 font-bold">
                            <User className="h-4 w-4" /> Personal Profile
                        </Button>
                        <Button variant="ghost" className="w-full justify-start gap-3 font-medium text-muted-foreground hover:text-foreground">
                            <Stethoscope className="h-4 w-4" /> Practice Settings
                        </Button>
                        <Button variant="ghost" className="w-full justify-start gap-3 font-medium text-muted-foreground hover:text-foreground">
                            <Bell className="h-4 w-4" /> Notifications
                        </Button>
                        <Button variant="ghost" className="w-full justify-start gap-3 font-medium text-muted-foreground hover:text-foreground">
                            <Shield className="h-4 w-4" /> Security
                        </Button>
                    </div>

                    {/* Main Content */}
                    <div className="md:col-span-2 space-y-6">
                        {/* Profile Section */}
                        <Card className="shadow-md border-border/50">
                            <CardHeader>
                                <div className="flex items-center justify-between">
                                    <div className="space-y-1">
                                        <CardTitle className="text-xl font-bold">Professional Profile</CardTitle>
                                        <CardDescription>This information is visible to patients and other practitioners.</CardDescription>
                                    </div>
                                    <div className="relative group">
                                        <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center border-2 border-primary/20 overflow-hidden">
                                            <User className="h-8 w-8 text-primary" />
                                        </div>
                                        <button className="absolute -bottom-1 -right-1 bg-primary text-white p-1.5 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity">
                                            <Camera className="h-3 w-3" />
                                        </button>
                                    </div>
                                </div>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                <div className="grid gap-4 md:grid-cols-2">
                                    <div className="space-y-2">
                                        <Label htmlFor="first-name">First Name</Label>
                                        <Input id="first-name" defaultValue="Hana" />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="last-name">Last Name</Label>
                                        <Input id="last-name" defaultValue="Tesfaye" />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="specialty">Primary Specialty</Label>
                                    <Input id="specialty" defaultValue="Infectious Diseases & Internal Medicine" />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="bio">Professional Bio</Label>
                                    <Textarea
                                        id="bio"
                                        placeholder="Briefly describe your medical background..."
                                        defaultValue="Specialist at Black Lion Hospital with 10+ years experience in managing chronic infectious diseases and national health emergency response."
                                        className="min-h-[100px]"
                                    />
                                </div>
                            </CardContent>
                            <CardFooter className="bg-muted/30 border-t justify-end gap-3">
                                <Button variant="outline" size="sm" className="gap-2">
                                    <RotateCcw className="h-4 w-4" /> Discard
                                </Button>
                                <Button size="sm" className="gap-2 font-bold px-6">
                                    <Save className="h-4 w-4" /> Save Profile
                                </Button>
                            </CardFooter>
                        </Card>

                        {/* Notification Preferences */}
                        <Card className="shadow-md border-border/50">
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <Bell className="h-5 w-5 text-primary" />
                                    Alert Preferences
                                </CardTitle>
                                <CardDescription>Choose how you receive urgent medical notifications.</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="flex items-center justify-between p-3 rounded-xl hover:bg-muted/50 transition-colors">
                                    <div className="flex items-center gap-3">
                                        <div className="bg-red-100 p-2 rounded-lg text-red-600"><Smartphone className="h-4 w-4" /></div>
                                        <div className="space-y-0.5">
                                            <p className="text-sm font-bold">Push Notifications</p>
                                            <p className="text-xs text-muted-foreground">Critical patient alerts & ER intake</p>
                                        </div>
                                    </div>
                                    <Switch defaultChecked />
                                </div>
                                <div className="flex items-center justify-between p-3 rounded-xl hover:bg-muted/50 transition-colors">
                                    <div className="flex items-center gap-3">
                                        <div className="bg-blue-100 p-2 rounded-lg text-blue-600"><Mail className="h-4 w-4" /></div>
                                        <div className="space-y-0.5">
                                            <p className="text-sm font-bold">Email Digest</p>
                                            <p className="text-xs text-muted-foreground">Weekly lab results & schedule summary</p>
                                        </div>
                                    </div>
                                    <Switch defaultChecked />
                                </div>
                            </CardContent>
                        </Card>

                        {/* Schedule Settings */}
                        <Card className="shadow-md border-border/50">
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <Clock className="h-5 w-5 text-primary" />
                                    Availability & Consultation
                                </CardTitle>
                                <CardDescription>Define your active hours for patient booking.</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="rounded-xl border border-dashed border-border p-8 text-center bg-muted/20">
                                    <p className="text-sm text-muted-foreground">Schedule synchronization is managed by the Hospital Administration Module.</p>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </div>
    )
}
