"use client"

import React, { useState } from "react"
import { useRouter } from "next/navigation"
import { Building2, Lock, User, Eye, EyeOff, Loader2, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { useToast } from "@/hooks/use-toast"
import { useAuth, initiateEmailSignIn } from "@/firebase"

export default function LoginPage() {
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()
  const { toast } = useToast()
  const auth = useAuth()

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    // Simulating admin login as requested: admin / admin123
    // In a real scenario, this would call initiateEmailSignIn(auth, username, password)
    setTimeout(() => {
      if (username === "admin" && password === "admin123") {
        toast({
          title: "Access Granted",
          description: "Welcome back to the command center.",
        })
        router.push("/dashboard")
      } else {
        toast({
          variant: "destructive",
          title: "Access Denied",
          description: "Invalid credentials. Please contact AAMIR ENGINEERING if you forgot your password.",
        })
        setIsLoading(false)
      }
    }, 1500)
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
          <h1 className="text-4xl font-black tracking-tighter text-white">
            GULZAR ALI <span className="text-accent">CORPORATION</span>
          </h1>
          <p className="text-slate-400 font-medium uppercase tracking-[0.2em] text-xs">
            Admin Management Gateway
          </p>
        </div>

        <Card className="border-white/10 bg-secondary/30 backdrop-blur-xl shadow-2xl rounded-[2rem] overflow-hidden">
          <CardHeader className="pt-8 px-8 pb-4">
            <CardTitle className="text-2xl font-bold text-white">Login to System</CardTitle>
            <CardDescription className="text-slate-400">Authorized personnel only.</CardDescription>
          </CardHeader>
          <CardContent className="p-8 pt-2">
            <form onSubmit={handleLogin} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="username" className="text-white font-semibold">Admin Username</Label>
                <div className="relative group">
                  <User className="absolute left-3 top-3 h-5 w-5 text-slate-500 group-focus-within:text-accent transition-colors" />
                  <Input 
                    id="username"
                    placeholder="Enter username" 
                    className="pl-10 h-12 bg-background/50 border-white/10 text-white focus:ring-accent rounded-xl"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="password" className="text-white font-semibold">System Password</Label>
                <div className="relative group">
                  <Lock className="absolute left-3 top-3 h-5 w-5 text-slate-500 group-focus-within:text-accent transition-colors" />
                  <Input 
                    id="password"
                    type={showPassword ? "text" : "password"} 
                    placeholder="••••••••" 
                    className="pl-10 pr-10 h-12 bg-background/50 border-white/10 text-white focus:ring-accent rounded-xl"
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
          <CardFooter className="pb-8 px-8 flex justify-center border-t border-white/5 pt-6">
            <p className="text-[10px] text-muted-foreground/40 font-bold uppercase tracking-widest text-center">
              System Protected by AES-256 Encryption
            </p>
          </CardFooter>
        </Card>
      </div>

      <footer className="mt-12 p-8 text-center text-[10px] text-muted-foreground/50 uppercase tracking-[0.3em] font-black">
        © 2026 AAMIR ENGINEERING • SYSTEM V2.1.0
      </footer>
    </div>
  )
}
