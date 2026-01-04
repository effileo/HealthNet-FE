"use server"

import {
    mockPatients,
    mockAppointments,
    mockLabResults,
    mockDiagnoses,
    mockEmergencyInfo
} from "@/lib/mock-data/data"

// Simulate network delay to test loading states
const SIMULATED_DELAY_MS = 1500

export async function getPatientProfile(patientId: string) {
    await new Promise(resolve => setTimeout(resolve, SIMULATED_DELAY_MS))
    const patient = mockPatients.find(p => p.id === patientId)
    if (!patient) throw new Error("Patient not found")
    return patient
}

export async function getPatientAppointments(patientId: string) {
    await new Promise(resolve => setTimeout(resolve, SIMULATED_DELAY_MS))
    return mockAppointments.filter(app => app.patientId === patientId)
}

export async function getPatientLabResults(patientId: string) {
    await new Promise(resolve => setTimeout(resolve, SIMULATED_DELAY_MS))
    return mockLabResults.filter(lab => lab.patientId === patientId)
}

export async function getPatientDiagnoses(patientId: string) {
    await new Promise(resolve => setTimeout(resolve, SIMULATED_DELAY_MS))
    return mockDiagnoses.filter(diag => diag.patientId === patientId)
}

export async function getPatientEmergencyInfo(patientId: string) {
    await new Promise(resolve => setTimeout(resolve, SIMULATED_DELAY_MS))
    // The mock data structure for emergency info is an object keyed by ID, not an array
    return mockEmergencyInfo[patientId] || null
}
