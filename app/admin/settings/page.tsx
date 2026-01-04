"use client"

import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import {
    Settings,
    Shield,
    Bell,
    Globe,
    Database,
    Lock,
    Save,
    RotateCcw,
    UserPlus,
    Server
} from "lucide-react"

export default function AdminSettings() {
    return (
        <div className="flex flex-col min-h-screen bg-muted/10">
            <DashboardHeader
                title="System Settings"
                subtitle="Configure national health network parameters and security protocols."
            />

            <div className="p-6 space-y-8 max-w-[1200px] mx-auto w-full">
                <div className="grid gap-6 md:grid-cols-3">
                    {/* Navigation Sidebar (Local) */}
                    <div className="space-y-2">
                        <Button variant="secondary" className="w-full justify-start gap-3 font-bold">
                            <Server className="h-4 w-4" /> System Config
                        </Button>
                        <Button variant="ghost" className="w-full justify-start gap-3 font-medium text-muted-foreground hover:text-foreground">
                            <Shield className="h-4 w-4" /> Security & Privacy
                        </Button>
                        <Button variant="ghost" className="w-full justify-start gap-3 font-medium text-muted-foreground hover:text-foreground">
                            <Bell className="h-4 w-4" /> Notifications
                        </Button>
                        <Button variant="ghost" className="w-full justify-start gap-3 font-medium text-muted-foreground hover:text-foreground">
                            <Database className="h-4 w-4" /> Data Management
                        </Button>
                    </div>

                    {/* Main Content */}
                    <div className="md:col-span-2 space-y-6">
                        {/* General System Config */}
                        <Card className="shadow-md border-border/50">
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <Settings className="h-5 w-5 text-primary" />
                                    General Configuration
                                </CardTitle>
                                <CardDescription>Main system behavior and feature flags</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                <div className="flex items-center justify-between space-x-2">
                                    <div className="space-y-0.5">
                                        <Label className="text-base font-bold">Maintenance Mode</Label>
                                        <p className="text-sm text-muted-foreground">Disable public access for scheduled maintenance</p>
                                    </div>
                                    <Switch />
                                </div>
                                <div className="h-px bg-border/50" />
                                <div className="flex items-center justify-between space-x-2">
                                    <div className="space-y-0.5">
                                        <Label className="text-base font-bold">Self-Registration</Label>
                                        <p className="text-sm text-muted-foreground">Allow patients to register their own accounts</p>
                                    </div>
                                    <Switch defaultChecked />
                                </div>
                                <div className="h-px bg-border/50" />
                                <div className="grid gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="sys-name">Network Instance Name</Label>
                                        <Input id="sys-name" defaultValue="HealthNet Ethiopia - Central Cluster" />
                                    </div>
                                </div>
                            </CardContent>
                            <CardFooter className="bg-muted/30 border-t justify-end gap-3">
                                <Button variant="outline" size="sm" className="gap-2">
                                    <RotateCcw className="h-4 w-4" /> Reset
                                </Button>
                                <Button size="sm" className="gap-2 font-bold">
                                    <Save className="h-4 w-4" /> Save Changes
                                </Button>
                            </CardFooter>
                        </Card>

                        {/* Security Settings */}
                        <Card className="shadow-md border-border/50">
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <Lock className="h-5 w-5 text-primary" />
                                    Global Security Policy
                                </CardTitle>
                                <CardDescription>Authentication and encryption standards</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                <div className="space-y-3">
                                    <Label>Minimum Password Complexity</Label>
                                    <div className="grid grid-cols-2 gap-4">
                                        <Button variant="outline" className="justify-start border-2 border-primary/20">Standard (8+ chars)</Button>
                                        <Button variant="outline" className="justify-start border-2 border-primary">High (Special chars + MFA)</Button>
                                    </div>
                                </div>
                                <div className="flex items-center justify-between space-x-2">
                                    <div className="space-y-0.5">
                                        <Label className="text-base font-bold">Automatic Session Timeout</Label>
                                        <p className="text-sm text-muted-foreground">Logout inactive users after 15 minutes</p>
                                    </div>
                                    <Switch defaultChecked />
                                </div>
                            </CardContent>
                        </Card>

                        {/* Region Config */}
                        <Card className="shadow-md border-border/50">
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <Globe className="h-5 w-5 text-primary" />
                                    Regional Access Control
                                </CardTitle>
                                <CardDescription>Restrict data visibility between regions</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="rounded-xl bg-muted/50 p-4 border border-dashed border-border text-center">
                                    <p className="text-sm text-muted-foreground font-medium">Regional access is currently managed by the Federal Ministry of Health.</p>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </div>
    )
}
