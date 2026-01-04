"use client"

import { SessionTimeout } from "@/components/session-timeout"
import { ModeToggle } from "@/components/mode-toggle"

import { Toaster } from "@/components/ui/sonner"

interface AppSessionTimeoutProps {
    children: React.ReactNode
}

export function AppSessionTimeout({ children }: AppSessionTimeoutProps) {
    return (
        <SessionTimeout
            timeoutMinutes={15}
            warningMinutes={2}
            onTimeout={() => {
                // Clear sensitive data on timeout
                window.location.href = '/auth/session-expired'
            }}
        >
            {children}

            {/* Floating UI Elements */}
            <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2">
                <ModeToggle />
            </div>

            <Toaster
                position="top-right"
                expand={true}
                richColors
                closeButton
                duration={8000} // Longer for medical alerts
            />
        </SessionTimeout>
    )
}
