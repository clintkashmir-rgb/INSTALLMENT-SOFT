
"use client"

import Link from "next/link"
import { Building2, ArrowRight, ShieldCheck, Zap, PieChart, Lock } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-white flex flex-col overflow-x-hidden relative">
      {/* Animated Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 opacity-20">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-accent rounded-full blur-[120px] animate-pulse delay-700"></div>
      </div>

      {/* Hero Section */}
      <main className="flex-1 flex flex-col items-center justify-center p-6 text-center max-w-5xl mx-auto space-y-12 py-20 w-full">
        <div className="bg-accent/10 p-6 rounded-[2.5rem] mb-4 border border-accent/20 shadow-[0_0_50px_rgba(234,179,8,0.1)] animate-bounce-slow flex items-center justify-center mx-auto">
          <Building2 className="h-16 w-16 md:h-20 md:w-20 text-accent" />
        </div>
        
        <div className="space-y-6">
          <h1 className="text-4xl md:text-8xl font-black tracking-tighter leading-none text-white drop-shadow-2xl">
            GULZAR ALI <span className="text-accent">CORPORATION</span>
          </h1>
          <p className="text-lg md:text-2xl text-slate-300 font-medium max-w-2xl mx-auto leading-relaxed px-4">
            The premium installment management system built for trust, transparency, and business growth.
          </p>
        </div>

        <div className="flex justify-center w-full px-4">
          <Button asChild size="lg" className="h-16 px-12 text-xl bg-accent text-accent-foreground hover:bg-accent/90 rounded-2xl shadow-xl hover:shadow-accent/20 transition-all duration-300 group w-full max-w-md sm:w-auto">
            <Link href="/login" className="flex items-center justify-center">
              Secure Admin Login <Lock className="ml-3 h-6 w-6 group-hover:scale-110 transition-transform" />
            </Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full pt-12 px-4">
          <div className="bg-secondary/40 backdrop-blur-md p-8 rounded-[2rem] border border-white/10 text-left hover:border-accent/50 transition-colors group">
            <div className="bg-accent/20 w-14 h-14 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <ShieldCheck className="h-8 w-8 text-accent" />
            </div>
            <h3 className="text-2xl font-bold mb-3 text-white">Secure Ledger</h3>
            <p className="text-slate-400 leading-relaxed">Every payment is logged in real-time with zero discrepancy and maximum security.</p>
          </div>
          <div className="bg-secondary/40 backdrop-blur-md p-8 rounded-[2rem] border border-white/10 text-left hover:border-accent/50 transition-colors group">
            <div className="bg-accent/20 w-14 h-14 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Zap className="h-8 w-8 text-accent" />
            </div>
            <h3 className="text-2xl font-bold mb-3 text-white">AI Reminders</h3>
            <p className="text-slate-400 leading-relaxed">Generate personalized WhatsApp reminders to improve recovery rates significantly.</p>
          </div>
          <div className="bg-secondary/40 backdrop-blur-md p-8 rounded-[2rem] border border-white/10 text-left hover:border-accent/50 transition-colors group">
            <div className="bg-accent/20 w-14 h-14 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <PieChart className="h-8 w-8 text-accent" />
            </div>
            <h3 className="text-2xl font-bold mb-3 text-white">Smart Analytics</h3>
            <p className="text-slate-400 leading-relaxed">Monitor collection trends and overdue accounts from a high-level analytics pane.</p>
          </div>
        </div>
      </main>

      <footer className="p-8 text-center text-[10px] text-muted-foreground/50 uppercase tracking-[0.3em] font-black border-t border-white/5 bg-background/50 backdrop-blur-sm">
        © 2026 AAMIR ENGINEERING • SYSTEM V2.1.0
      </footer>

      <style jsx global>{`
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        .animate-bounce-slow {
          animation: bounce-slow 4s ease-in-out infinite;
        }
      `}</style>
    </div>
  )
}
