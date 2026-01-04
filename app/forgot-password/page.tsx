import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { HealthNetLogo } from "@/components/icons"
import Link from "next/link"
import { ArrowLeft, KeyRound, Mail, ShieldCheck } from "lucide-react"

export default function ForgotPasswordPage() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950 p-4 relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-blue-100/50 via-slate-50 to-white dark:from-blue-900/20 dark:via-slate-950 dark:to-slate-950 -z-10" />

            {/* Back Button */}
            <div className="absolute top-4 left-4 lg:top-8 lg:left-8">
                <Button variant="ghost" asChild className="text-muted-foreground hover:text-foreground font-medium">
                    <Link href="/login">
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        Back to Login
                    </Link>
                </Button>
            </div>

            <div className="w-full max-w-md space-y-8 animate-in fade-in zoom-in duration-500">
                <div className="flex flex-col items-center text-center gap-2">
                    <div className="bg-white dark:bg-slate-900 p-3 rounded-2xl shadow-lg ring-1 ring-slate-200 dark:ring-slate-800 mb-6">
                        <HealthNetLogo className="h-10 w-10 text-blue-600" />
                    </div>
                    <h1 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white">Reset Password</h1>
                    <p className="text-slate-500 max-w-xs mx-auto">
                        Enter your verified email address and we'll send you a secure link to reset your credentials.
                    </p>
                </div>

                <Card className="border-none shadow-xl ring-1 ring-slate-200 dark:ring-slate-800 bg-white/60 dark:bg-slate-900/60 backdrop-blur-xl">
                    <CardContent className="pt-8 pb-8 px-8">
                        <form className="space-y-6">
                            <div className="space-y-2">
                                <Label htmlFor="email" className="text-xs font-bold uppercase text-muted-foreground tracking-wider ml-1">Email Address</Label>
                                <div className="relative">
                                    <Mail className="absolute left-3.5 top-3.5 h-5 w-5 text-muted-foreground/50" />
                                    <Input
                                        id="email"
                                        type="email"
                                        placeholder="name@facility.gov.et"
                                        className="h-12 pl-11 bg-white dark:bg-slate-950/50 border-slate-200 dark:border-slate-800 transition-all focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                                        required
                                    />
                                </div>
                            </div>

                            <Button className="w-full h-12 text-base font-bold bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-500/20 transition-all hover:-translate-y-0.5" type="submit">
                                <span className="flex items-center gap-2">
                                    <KeyRound className="h-4 w-4" /> Send Reset Link
                                </span>
                            </Button>
                        </form>
                    </CardContent>
                    <CardFooter className="flex flex-col gap-4 text-center text-sm border-t bg-muted/30 py-6 rounded-b-xl">
                        <div className="flex items-center gap-2 text-muted-foreground">
                            <ShieldCheck className="h-4 w-4 text-blue-600" />
                            <span className="font-medium text-xs uppercase tracking-wide">Enter OTP code after email</span>
                        </div>
                    </CardFooter>
                </Card>

                <p className="text-center text-sm text-muted-foreground">
                    Remember your password? <Link href="/login" className="font-bold text-blue-600 hover:underline">Sign in</Link>
                </p>
            </div>
        </div>
    )
}
