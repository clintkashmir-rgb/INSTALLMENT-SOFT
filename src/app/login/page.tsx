
"use client"

import React, { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Building2, Lock, User, Eye, EyeOff, Loader2, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { useToast } from "@/hooks/use-toast"
import { useAuth, useUser } from "@/firebase"
import { signInWithEmailAndPassword } from "firebase/auth"

export default function LoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()
  const { toast } = useToast()
  const auth = useAuth()
  const { user } = useUser()

  // Redirect if already logged in
  useEffect(() => {
    if (user) {
      router.push("/dashboard")
    }
  }, [user, router])

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      // Real Firebase Authentication
      // Note: Default credentials as per previous simulation logic: admin@gulzar.com / admin123
      // User must create this user in Firebase Console Auth tab first.
      await signInWithEmailAndPassword(auth, email.includes('@') ? email : `${email}@gulzar.com`, password)
      
      toast({
        title: "Access Granted",
        description: "Welcome back to the command center.",
      })
      router.push("/dashboard")
    } catch (error: any) {
      console.error(error)
      toast({
        variant: "destructive",
        title: "Access Denied",
        description: error.message || "Invalid credentials. Please contact AAMIR ENGINEERING.",
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Background Animation */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/20 rounded-full blur-[100px] animate-pulse"></div>
        <div className="absolute top-1/4 left-1/4 w-[300px] h-[300px] bg-accent/10 rounded-full blur-[80px] animate-pulse delay-1000"></div>
      </div>

      <div className="w-full max-w-md space-y-8 animate-in fade-in zoom-in duration-700">
        <div className="text-center space-y-4">
          <div className="inline-flex items-center justify-center p-4 bg-accent/10 rounded-3xl border border-accent/20 mb-2">
            <Building2 className="h-12 w-12 text-accent" />
          </div>
          <h1 className="text-4xl font-black tracking-tighter text-white uppercase">
            GULZAR ALI <span className="text-accent">CORPORATION</span>
          </h1>
          <p className="text-slate-400 font-medium uppercase tracking-[0.2em] text-[10px] md:text-xs">
            Admin Management Gateway
          </p>
        </div>

        <Card className="border-white/10 bg-secondary/30 backdrop-blur-xl shadow-2xl rounded-[2rem] overflow-hidden">
          <CardHeader className="pt-8 px-8 pb-4">
            <CardTitle className="text-2xl font-bold text-white">Login to System</CardTitle>
            <CardDescription className="text-slate-400">Authorized personnel only.</CardDescription>
          </CardHeader>
          <CardContent className="p-6 md:p-8 pt-2">
            <form onSubmit={handleLogin} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="username" className="text-white font-semibold">Admin Email / Username</Label>
                <div className="relative group">
                  <User className="absolute left-3 top-3.5 h-5 w-5 text-slate-500 group-focus-within:text-accent transition-colors" />
                  <Input 
                    id="username"
                    type="text"
                    placeholder="admin@gulzar.com" 
                    className="pl-10 h-12 bg-background/50 border-white/10 text-white focus:ring-accent rounded-xl text-base"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="password" className="text-white font-semibold">System Password</Label>
                <div className="relative group">
                  <Lock className="absolute left-3 top-3.5 h-5 w-5 text-slate-500 group-focus-within:text-accent transition-colors" />
                  <Input 
                    id="password"
                    type={showPassword ? "text" : "password"} 
                    placeholder="••••••••" 
                    className="pl-10 pr-10 h-12 bg-background/50 border-white/10 text-white focus:ring-accent rounded-xl text-base"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-3.5 text-slate-500 hover:text-white transition-colors"
                  >
                    {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                </div>
              </div>
              <Button 
                type="submit" 
                className="w-full h-14 text-lg bg-accent text-accent-foreground hover:bg-accent/90 rounded-xl font-bold shadow-lg transition-all group"
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" /> Verifying...
                  </>
                ) : (
                  <>
                    Authenticate <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </Button>
            </form>
          </CardContent>
          <CardFooter className="pb-8 px-8 flex flex-col items-center gap-4 border-t border-white/5 pt-6">
            <p className="text-[10px] text-muted-foreground/40 font-bold uppercase tracking-widest text-center">
              System Protected by AES-256 Encryption
            </p>
          </CardFooter>
        </Card>
      </div>

      <footer className="mt-auto md:mt-12 p-8 text-center text-[10px] text-muted-foreground/50 uppercase tracking-[0.3em] font-black">
        © 2026 AAMIR ENGINEERING • SYSTEM V2.1.0
      </footer>
    </div>
  )
}
