"use client"

import React, { createContext, useContext, useEffect, useState } from "react"
import { useRouter, usePathname } from "next/navigation"
import Cookies from "js-cookie"
import api from "@/lib/api"
import { UserRole } from "@/lib/types"

// Initial mock user for immediate usage before backend is ready
// WE WILL REMOVE THIS ONCE BACKEND IS CONNECTED
import { mockDoctors, mockPatients, mockAdmins, mockLabTechnicians } from "@/lib/mock-data/data"

interface User {
    id: string
    firstName: string
    lastName: string
    email: string
    role: UserRole
    token?: string
}

interface AuthContextType {
    user: User | null
    login: (email: string, role: UserRole) => Promise<void>
    logout: () => void
    isLoading: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<User | null>(null)
    const [isLoading, setIsLoading] = useState(true)
    const router = useRouter()
    const pathname = usePathname()

    // Check for existing session on mount
    useEffect(() => {
        const checkSession = async () => {
            const token = Cookies.get("healthnet_token")
            const storedUser = localStorage.getItem("healthnet_user")

            if (token && storedUser) {
                try {
                    // Verify token with backend (Future implementation)
                    // await api.get('/auth/me'); 
                    setUser(JSON.parse(storedUser))
                } catch (error) {
                    console.error("Session expired", error)
                    Cookies.remove("healthnet_token")
                    localStorage.removeItem("healthnet_user")
                }
            }
            setIsLoading(false)
        }

        checkSession()
    }, [])

    const login = async (email: string, role: UserRole) => {
        setIsLoading(true)
        try {
            // --- START: MOCK LOGIN LOGIC (To be replaced by API call) ---
            // In a real app: const { data } = await api.post('/auth/login', { email, password });

            let foundUser: any = null;
            let token = "mock_jwt_token_" + Date.now();

            // Find user in mock data based on email (or just auto-log first user of role if email matches nothing for dev convenience)
            if (role === 'doctor') foundUser = mockDoctors.find(u => u.email === email) || mockDoctors[0];
            if (role === 'patient') foundUser = mockPatients.find(u => u.email === email) || mockPatients[0];
            if (role === 'admin') foundUser = mockAdmins.find(u => u.email === email) || mockAdmins[0];
            if (role === 'lab_technician') foundUser = mockLabTechnicians.find(u => u.email === email) || mockLabTechnicians[0];

            if (!foundUser) throw new Error("User not found");

            const userData: User = {
                id: foundUser.id,
                firstName: foundUser.firstName,
                lastName: foundUser.lastName,
                email: foundUser.email,
                role: role as UserRole, // explicit cast
                token: token
            };

            // Simulate API delay
            await new Promise(resolve => setTimeout(resolve, 1000));
            // --- END: MOCK LOGIN LOGIC ---

            // Save session
            Cookies.set("healthnet_token", userData.token || "mock_token", { expires: 7 })
            localStorage.setItem("healthnet_user", JSON.stringify(userData))
            setUser(userData)

            // Redirect based on role
            switch (role) {
                case "admin":
                    router.push("/admin")
                    break
                case "doctor":
                    router.push("/doctor")
                    break
                case "patient":
                    router.push("/patient")
                    break
                case "lab_technician":
                    router.push("/lab")
                    break
            }
        } catch (error) {
            console.error("Login failed", error)
            throw error;
        } finally {
            setIsLoading(false)
        }
    }

    const logout = () => {
        Cookies.remove("healthnet_token")
        localStorage.removeItem("healthnet_user")
        setUser(null)
        router.push("/login")
    }

    return (
        <AuthContext.Provider value={{ user, login, logout, isLoading }}>
            {children}
        </AuthContext.Provider>
    )
}

export function useAuth() {
    const context = useContext(AuthContext)
    if (context === undefined) {
        throw new Error("useAuth must be used within an AuthProvider")
    }
    return context
}
