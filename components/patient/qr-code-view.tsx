"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { QrCode, Download, RefreshCw, AlertTriangle, ShieldCheck, CheckCircle2, User, Phone, Activity, HeartPulse } from "lucide-react"

export function QRCodeView() {
  const [isRegenerating, setIsRegenerating] = useState(false)

  const patientInfo = {
    name: "Abebe Kebede",
    upi: "UPI-2024-0001",
    bloodType: "A+",
    lastGenerated: "2024-12-01",
  }

  const handleRegenerate = async () => {
    setIsRegenerating(true)
    await new Promise((resolve) => setTimeout(resolve, 1500))
    setIsRegenerating(false)
  }

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="grid gap-8 lg:grid-cols-3">
        {/* Main QR Card */}
        <Card className="lg:col-span-3 border-none shadow-xl bg-gradient-to-br from-white to-gray-50 dark:from-card dark:to-card/50 overflow-hidden ring-1 ring-border/50">
          <CardHeader className="border-b bg-muted/20 pb-6">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <CardTitle className="flex items-center gap-2 text-2xl">
                  <QrCode className="h-6 w-6 text-primary" />
                  My SafePass QR Code
                </CardTitle>
                <CardDescription className="text-base">
                  Instant emergency access for authorized medical personnel
                </CardDescription>
              </div>
              <Badge variant="outline" className="hidden sm:flex items-center gap-1.5 px-3 py-1 text-green-600 bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-900">
                <CheckCircle2 className="h-3.5 w-3.5" />
                Active & Verified
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="p-8">
            <div className="flex flex-col gap-10 lg:flex-row lg:items-start">
              {/* QR Display Section */}
              <div className="flex flex-col items-center gap-6 shrink-0 lg:w-1/3 lg:border-r lg:pr-10 border-border/50">
                <div className="relative group">
                  <div className="absolute -inset-1 rounded-[2rem] bg-gradient-to-r from-primary to-blue-600 opacity-20 blur group-hover:opacity-40 transition duration-500" />
                  <div className="relative rounded-[1.8rem] border-4 border-white dark:border-gray-800 bg-white p-6 shadow-2xl">
                    <svg viewBox="0 0 200 200" className="h-56 w-56">
                      <rect width="200" height="200" fill="white" />
                      {/* Stylized QR Pattern */}
                      <g fill="#1a1a1a">
                        {/* Corners */}
                        <path d="M20,20 h50 v50 h-50 z M35,35 v20 h20 v-20 z" />
                        <path d="M130,20 h50 v50 h-50 z M145,35 v20 h20 v-20 z" />
                        <path d="M20,130 h50 v50 h-50 z M35,145 v20 h20 v-20 z" />
                        {/* Data dots */}
                        {Array.from({ length: 80 }).map((_, i) => {
                          const x = 70 + (i % 8) * 10
                          const y = 20 + Math.floor(i / 8) * 10
                          if ((x < 50 && y < 50) || (x > 130 && y < 50) || (x < 50 && y > 130)) return null
                          return Math.random() > 0.4 ? <rect key={i} x={x} y={y} width="6" height="6" rx="1" /> : null
                        })}
                        {Array.from({ length: 80 }).map((_, i) => {
                          const x = 20 + (i % 16) * 10
                          const y = 80 + Math.floor(i / 16) * 10
                          if ((x < 50 && y > 130)) return null
                          return Math.random() > 0.4 ? <rect key={`b-${i}`} x={x} y={y} width="6" height="6" rx="1" /> : null
                        })}
                      </g>
                      {/* Center Logo Placeholder */}
                      <circle cx="100" cy="100" r="18" fill="white" />
                      <g transform="translate(88, 88) scale(0.9)">
                        <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 18a8 8 0 1 1 8-8 8 8 0 0 1-8 8z" fill="#DC2626" />
                        <path d="M12 6v12M6 12h12" stroke="#DC2626" strokeWidth="4" strokeLinecap="round" />
                      </g>
                    </svg>
                  </div>
                </div>

                <div className="flex w-full flex-col gap-2 sm:flex-row">
                  <Button
                    variant="outline"
                    className="flex-1 h-11 border-primary/20 hover:bg-primary/5 hover:text-primary transition-all shadow-sm"
                    onClick={handleRegenerate}
                    disabled={isRegenerating}
                  >
                    <RefreshCw className={`mr-2 h-4 w-4 ${isRegenerating ? "animate-spin" : ""}`} />
                    Regenerate
                  </Button>
                  <Button className="flex-1 h-11 shadow-lg shadow-primary/20 transition-all hover:scale-105 active:scale-95">
                    <Download className="mr-2 h-4 w-4" />
                    Download
                  </Button>
                </div>
              </div>

              {/* Patient Info Section */}
              <div className="flex-1 space-y-6">
                <div>
                  <h3 className="text-lg font-bold text-foreground mb-4 flex items-center gap-2">
                    <User className="h-5 w-5 text-muted-foreground" />
                    Linked Patient Identity
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-muted/30 p-4 rounded-xl border border-border/50">
                      <p className="text-sm font-medium text-muted-foreground mb-1">Full Name</p>
                      <p className="text-lg font-bold tracking-tight">{patientInfo.name}</p>
                    </div>
                    <div className="bg-muted/30 p-4 rounded-xl border border-border/50">
                      <p className="text-sm font-medium text-muted-foreground mb-1">Blood Type</p>
                      <p className="text-lg font-black tracking-tight text-primary flex items-center gap-2">
                        {patientInfo.bloodType}
                        <span className="text-[10px] font-normal text-muted-foreground bg-background px-2 py-0.5 rounded-full border border-border">Medically Verify</span>
                      </p>
                    </div>
                    <div className="bg-muted/30 p-4 rounded-xl border border-border/50 col-span-1 md:col-span-2">
                      <div className="flex justify-between items-center">
                        <div>
                          <p className="text-sm font-medium text-muted-foreground mb-1">Unique Patient ID</p>
                          <p className="text-base font-mono font-semibold tracking-wide text-foreground">{patientInfo.upi}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-medium text-muted-foreground mb-1">Issued On</p>
                          <p className="text-base font-medium">{patientInfo.lastGenerated}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <Alert className="bg-blue-50 dark:bg-blue-900/10 border-blue-100 dark:border-blue-900 text-blue-800 dark:text-blue-300">
                  <ShieldCheck className="h-5 w-5 pt-0.5" />
                  <div className="ml-2">
                    <AlertTitle className="font-bold">Security & Privacy Protocol</AlertTitle>
                    <AlertDescription className="text-blue-700/80 dark:text-blue-300/80 mt-1 leading-relaxed text-xs sm:text-sm">
                      Access is <strong>temporary (5 min)</strong> and <strong>restricted</strong>. Only authorized devices can scan this code.
                      Full medical history remains locked unless biometric authentication is provided by you or the attending physician.
                    </AlertDescription>
                  </div>
                </Alert>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Preview Card */}
        <Card className="lg:col-span-3 border-none bg-transparent shadow-none">
          <div className="relative">
            <div className="absolute inset-0 flex items-center" aria-hidden="true">
              <div className="w-full border-t border-dashed border-border" />
            </div>
            <div className="relative flex justify-center">
              <span className="bg-muted/10 px-4 text-sm font-bold uppercase tracking-widest text-muted-foreground">Preview of Scanned Data</span>
            </div>
          </div>

          <div className="mt-8 rounded-2xl border border-red-200 dark:border-red-900/50 bg-gradient-to-b from-red-50 to-white dark:from-red-950/20 dark:to-background overflow-hidden relative shadow-lg">
            {/* Decorative top bar */}
            <div className="h-2 w-full bg-gradient-to-r from-red-500 via-red-600 to-red-500" />

            <div className="p-6 md:p-8">
              <div className="flex items-start gap-4 mb-6">
                <div className="p-3 bg-red-100 dark:bg-red-900/30 rounded-xl text-red-600 dark:text-red-400 shadow-sm border border-red-200 dark:border-red-800">
                  <HeartPulse className="h-8 w-8" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-red-900 dark:text-red-400">Emergency Medical Profile</h3>
                  <p className="text-red-700/80 dark:text-red-300/80 text-sm">Vital information for first responders</p>
                </div>
              </div>

              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                <div className="space-y-1.5 p-4 rounded-lg bg-white/50 dark:bg-black/20 border border-red-100/50 dark:border-red-900/20">
                  <p className="text-xs font-bold uppercase text-red-600/70 tracking-wider">Identity</p>
                  <p className="font-bold text-lg text-foreground">Abebe Kebede</p>
                  <p className="text-xs text-muted-foreground">Male, 39 Years</p>
                </div>

                <div className="space-y-1.5 p-4 rounded-lg bg-white/50 dark:bg-black/20 border border-red-100/50 dark:border-red-900/20">
                  <p className="text-xs font-bold uppercase text-red-600/70 tracking-wider">Blood Type</p>
                  <p className="font-black text-2xl text-foreground">A+</p>
                </div>

                <div className="space-y-1.5 p-4 rounded-lg bg-white/50 dark:bg-black/20 border border-red-100/50 dark:border-red-900/20">
                  <p className="text-xs font-bold uppercase text-red-600/70 tracking-wider">Critical Allergies</p>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="destructive" className="rounded-md px-2 shadow-sm">Penicillin</Badge>
                    <Badge variant="destructive" className="rounded-md px-2 shadow-sm">Peanuts</Badge>
                  </div>
                </div>

                <div className="space-y-1.5 p-4 rounded-lg bg-white/50 dark:bg-black/20 border border-red-100/50 dark:border-red-900/20">
                  <p className="text-xs font-bold uppercase text-red-600/70 tracking-wider">Chronic Conditions</p>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="outline" className="bg-red-50 dark:bg-red-900/20 text-red-800 dark:text-red-300 border-red-200 dark:border-red-800">Hypertension</Badge>
                    <Badge variant="outline" className="bg-red-50 dark:bg-red-900/20 text-red-800 dark:text-red-300 border-red-200 dark:border-red-800">Type 2 Diabetes</Badge>
                  </div>
                </div>

                <div className="col-span-full md:col-span-2 lg:col-span-4 p-4 rounded-lg bg-red-100/50 dark:bg-red-900/10 border border-red-200 dark:border-red-800">
                  <div className="flex items-start gap-4">
                    <Phone className="h-5 w-5 text-red-600 mt-0.5" />
                    <div>
                      <p className="text-xs font-bold uppercase text-red-600/70 tracking-wider mb-1">Emergency Contact (Brother)</p>
                      <p className="font-bold text-lg text-foreground">Kebede Tadesse</p>
                      <p className="font-mono text-lg font-bold text-primary">+251 91 123 4567</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}

