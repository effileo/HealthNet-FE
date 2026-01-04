"use client"

import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { StatsCard } from "@/components/dashboard/stats-card"
import { RecentActivity } from "@/components/admin/recent-activity"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { mockSystemStats } from "@/lib/mock-data/data"
import { Activity, Users, Stethoscope, FlaskConical, Building, UserPlus, QrCode, TrendingUp } from "lucide-react"

export default function AdminDashboard() {
  const stats = mockSystemStats

  return (
    <div className="flex flex-col min-h-screen bg-muted/10">
      <DashboardHeader
        title="System Administration"
        subtitle="National healthcare ecosystem overview and performance monitoring"
      />

      <div className="p-6 space-y-8 max-w-[1600px] mx-auto w-full">
        {/* Main Stats Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <StatsCard
            title="Total Patients"
            value={stats.totalPatients.toLocaleString()}
            iconName="users"
            trend={stats.trends.patients}
            description="registered nationwide"
          />
          <StatsCard
            title="Active Doctors"
            value={stats.activeDoctors.toLocaleString()}
            iconName="stethoscope"
            trend={stats.trends.doctors}
            description="verified practitioners"
          />
          <StatsCard
            title="Lab Technicians"
            value={stats.labTechnicians.toLocaleString()}
            iconName="flask-conical"
            description="across all lab facilities"
          />
          <StatsCard
            title="Health Facilities"
            value={stats.facilities.toLocaleString()}
            iconName="building"
            description="connected to the grid"
          />
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Daily Performance Section */}
          <Card className="lg:col-span-2 shadow-md border-border/50">
            <CardHeader className="flex flex-row items-center justify-between">
              <div className="space-y-1.5">
                <CardTitle className="text-xl font-bold">System Performance</CardTitle>
                <CardDescription>Activity trends across the last 24 hours</CardDescription>
              </div>
              <div className="flex items-center gap-2 text-sm font-medium text-success bg-success/10 px-3 py-1 rounded-full">
                <TrendingUp className="h-4 w-4" />
                <span>+8.2% uptime</span>
              </div>
            </CardHeader>
            <CardContent>
              {/* Chart Placeholder - In a real app we'd use Recharts/Chart.js */}
              <div className="h-[300px] w-full bg-muted/30 rounded-xl relative overflow-hidden flex items-end justify-between px-6 pb-4 group">
                {/* Simulated bar chart */}
                {[40, 65, 45, 90, 85, 55, 75, 60, 95, 80, 70, 85].map((height, i) => (
                  <div
                    key={i}
                    className="w-[6%] bg-primary/20 hover:bg-primary/40 transition-all rounded-t-sm relative group/bar"
                    style={{ height: `${height}%` }}
                  >
                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-popover text-popover-foreground text-[10px] px-2 py-1 rounded shadow-lg opacity-0 group-hover/bar:opacity-100 transition-opacity">
                      {height}%
                    </div>
                  </div>
                ))}
                <div className="absolute inset-0 flex items-center justify-center opacity-20 pointer-events-none">
                  <Activity className="h-32 w-32 text-primary" />
                </div>
              </div>
              <div className="mt-8 grid grid-cols-3 gap-4">
                <div className="space-y-1 text-center border-r">
                  <p className="text-2xl font-bold">{stats.newRegistrationsToday}</p>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">New Patients</p>
                </div>
                <div className="space-y-1 text-center border-r">
                  <p className="text-2xl font-bold">{stats.activeSessions}</p>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">Live Users</p>
                </div>
                <div className="space-y-1 text-center">
                  <p className="text-2xl font-bold">{stats.emergencyAccessesToday}</p>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">QR Scans</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Audit Logs */}
          <RecentActivity />
        </div>
      </div>
    </div>
  )
}
