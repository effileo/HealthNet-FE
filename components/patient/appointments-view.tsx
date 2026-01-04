"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Calendar, Clock, User, X } from "lucide-react"

const appointments = [
  {
    id: "1",
    date: "2024-12-28",
    time: "09:00 AM",
    doctor: "Dr. Hana Tesfaye",
    specialization: "Internal Medicine",
    reason: "Follow-up consultation",
    status: "scheduled",
  },
  {
    id: "2",
    date: "2025-01-15",
    time: "10:30 AM",
    doctor: "Dr. Hana Tesfaye",
    specialization: "Internal Medicine",
    reason: "Diabetes review",
    status: "scheduled",
  },
  {
    id: "3",
    date: "2024-12-20",
    time: "10:30 AM",
    doctor: "Dr. Hana Tesfaye",
    specialization: "Internal Medicine",
    reason: "Respiratory infection",
    status: "completed",
  },
  {
    id: "4",
    date: "2024-11-15",
    time: "02:00 PM",
    doctor: "Dr. Hana Tesfaye",
    specialization: "Internal Medicine",
    reason: "BP check",
    status: "completed",
  },
  {
    id: "5",
    date: "2024-10-02",
    time: "11:00 AM",
    doctor: "Dr. Dawit Haile",
    specialization: "General Practice",
    reason: "Annual physical",
    status: "completed",
  },
]

const statusColors: Record<string, string> = {
  scheduled: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
  completed: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
  canceled: "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300",
}

export function AppointmentsView() {
  const upcomingAppointments = appointments.filter((a) => a.status === "scheduled")
  const pastAppointments = appointments.filter((a) => a.status === "completed" || a.status === "canceled")

  return (
    <div className="space-y-6">
      {/* Upcoming Appointments */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            Upcoming Appointments
          </CardTitle>
          <CardDescription>Your scheduled appointments</CardDescription>
        </CardHeader>
        <CardContent>
          {upcomingAppointments.length > 0 ? (
            <div className="space-y-4">
              {upcomingAppointments.map((appointment) => (
                <div key={appointment.id} className="rounded-lg border border-primary/30 bg-primary/5 p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-4">
                      <div className="flex h-16 w-16 flex-col items-center justify-center rounded-lg bg-primary text-primary-foreground">
                        <span className="text-lg font-bold">{appointment.date.split("-")[2]}</span>
                        <span className="text-xs">
                          {new Date(appointment.date).toLocaleString("default", { month: "short" })}
                        </span>
                      </div>
                      <div>
                        <h4 className="font-semibold">{appointment.reason}</h4>
                        <p className="text-sm text-muted-foreground">
                          <User className="mr-1 inline h-3 w-3" />
                          {appointment.doctor} • {appointment.specialization}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          <Clock className="mr-1 inline h-3 w-3" />
                          {appointment.time}
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-col gap-2">
                      <Badge variant="secondary" className={statusColors[appointment.status]}>
                        {appointment.status}
                      </Badge>
                      <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive">
                        <X className="mr-1 h-4 w-4" />
                        Cancel
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-center text-muted-foreground py-8">No upcoming appointments</p>
          )}
        </CardContent>
      </Card>

      {/* Past Appointments */}
      <Card>
        <CardHeader>
          <CardTitle>Past Appointments</CardTitle>
          <CardDescription>Your appointment history</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {pastAppointments.map((appointment) => (
              <div key={appointment.id} className="flex items-center justify-between rounded-lg border p-4">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 flex-col items-center justify-center rounded-lg bg-muted">
                    <span className="text-sm font-medium">{appointment.date.split("-")[2]}</span>
                    <span className="text-[10px] text-muted-foreground">
                      {new Date(appointment.date).toLocaleString("default", { month: "short" })}
                    </span>
                  </div>
                  <div>
                    <h4 className="font-medium">{appointment.reason}</h4>
                    <p className="text-sm text-muted-foreground">
                      {appointment.doctor} • {appointment.time}
                    </p>
                  </div>
                </div>
                <Badge variant="secondary" className={statusColors[appointment.status]}>
                  {appointment.status}
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
