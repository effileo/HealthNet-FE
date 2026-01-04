import { z } from "zod"

// User roles for RBAC
export type UserRole = "admin" | "doctor" | "patient" | "lab_technician"
export type AppointmentStatus = "upcoming" | "completed" | "cancelled" | "rescheduled"
export type LabResultStatus = "normal" | "abnormal" | "critical" | "pending"
export type TestPriority = "stat" | "urgent" | "routine"
export type BloodType = "A+" | "A-" | "B+" | "B-" | "AB+" | "AB-" | "O+" | "O-"

// --- Zod Schemas ---

export const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  role: z.enum(["admin", "doctor", "patient", "lab_technician"] as const, {
    required_error: "Please select a role",
  }),
  rememberMe: z.boolean().optional(),
})

export type LoginInput = z.infer<typeof loginSchema>

// --- Interface Definitions ---

export interface BaseUser {
  id: string
  firstName: string
  lastName: string
  name?: string // For backward compatibility
  email: string
  phone: string
  role: UserRole
  isActive: boolean
  createdAt: string | Date
  lastLogin?: string | Date
}

export interface AdminUser extends BaseUser {
  role: "admin"
  permissions: string[]
  facilityIds: string[]
}

export interface DoctorUser extends BaseUser {
  role: "doctor"
  specialization: string
  licenseNumber: string
  facilityId: string
  assignedPatients: number
}

export interface PatientUser extends BaseUser {
  role: "patient"
  dateOfBirth: string | Date
  bloodType: BloodType
  upi: string // Unique Patient Identifier
  qrCode: string
  assignedDoctorId?: string
  emergencyContact: {
    name: string
    phone: string
    relationship: string
  }
}

export interface LabTechnicianUser extends BaseUser {
  role: "lab_technician"
  certificationNumber: string
  facilityId: string
}

export type User = AdminUser | DoctorUser | PatientUser | LabTechnicianUser

export interface Medication {
  id: string
  name: string
  dosage: string
  frequency: string
  startDate: string | Date
  endDate?: string | Date
  prescribedBy: string
}

export interface Diagnosis {
  id: string
  patientId: string
  doctorId: string
  date: string | Date
  condition: string
  severity: "mild" | "moderate" | "severe" | "critical"
  notes: string
  treatment: string
  medications: Medication[]
}

export interface LabResult {
  id: string
  patientId: string
  testType: string
  orderedBy: string // doctor id
  uploadedBy?: string // lab technician id
  status: LabResultStatus
  priority: TestPriority
  orderedDate: string | Date
  completedDate?: string | Date
  results?: {
    value: string
    unit: string
    referenceRange: string
    notes?: string
  }
  fileUrl?: string
}

export interface Appointment {
  id: string
  patientId: string
  doctorId: string
  date: string | Date
  time: string
  reason: string
  status: AppointmentStatus
  notes?: string
  createdAt: string | Date
}

export interface EmergencyInfo {
  patientId: string
  bloodType: BloodType
  allergies: string[]
  chronicConditions: string[]
  currentMedications: Medication[]
  emergencyContact: {
    name: string
    phone: string
    relationship: string
  }
  lastUpdated: string | Date
  criticalNotes?: string
}

export interface Facility {
  id: string
  name: string
  type: "hospital" | "clinic" | "health_center" | "health_post"
  region: string
  city: string
  address: string
  phone: string
  email: string
  totalDoctors: number
  totalLabTechs: number
  isActive: boolean
}

// Stats for dashboards
export interface SystemStats {
  totalPatients: number
  activeDoctors: number
  labTechnicians: number
  facilities: number
  newRegistrationsToday: number
  activeSessions: number
  emergencyAccessesToday: number
  trends: {
    patients: { value: number; isPositive: boolean }
    doctors: { value: number; isPositive: boolean }
  }
}
