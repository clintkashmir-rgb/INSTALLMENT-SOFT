"use client"

import Link from "next/link"
import { Building2, ArrowRight, ShieldCheck, Zap, PieChart, Lock } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-white flex flex-col overflow-x-hidden relative items-center justify-center">
      {/* Background Decor */}
      <div className="absolute inset-0 -z-10 overflow-hidden opacity-30">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-primary/20 rounded-full blur-[150px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-accent/10 rounded-full blur-[150px]"></div>
      </div>

      <main className="flex-1 flex flex-col items-center justify-center p-6 text-center max-w-5xl mx-auto space-y-12 py-24 w-full">
        <div className="space-y-6 animate-in fade-in zoom-in duration-1000">
          <div className="bg-accent/10 p-6 rounded-[2.5rem] mb-6 border border-accent/20 shadow-2xl inline-flex">
            <Building2 className="h-16 w-16 md:h-24 md:w-24 text-accent" />
          </div>
          <h1 className="text-5xl md:text-9xl font-black tracking-tighter leading-none text-white uppercase drop-shadow-[0_0_30px_rgba(255,255,255,0.1)]">
            GULZAR ALI <span className="text-accent">CORPORATION</span>
          </h1>
          <p className="text-xl md:text-3xl text-white/70 font-bold max-w-2xl mx-auto tracking-tight">
            Premium Installment Management System.
          </p>
        </div>

        <div className="flex justify-center w-full px-4 animate-in fade-in slide-in-from-bottom-10 duration-1000 delay-300">
          <Button asChild size="lg" className="h-20 px-16 text-2xl bg-accent text-accent-foreground hover:bg-accent/90 rounded-3xl shadow-[0_20px_50px_rgba(234,179,8,0.2)] hover:shadow-accent/40 transition-all duration-500 group w-full max-w-md font-black uppercase tracking-widest">
            <Link href="/login" className="flex items-center justify-center">
              SECURE LOGIN <Lock className="ml-4 h-8 w-8 group-hover:scale-125 transition-transform" />
            </Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full pt-16 px-4 animate-in fade-in duration-1000 delay-500">
          <div className="bg-secondary/40 backdrop-blur-xl p-8 rounded-[2.5rem] border border-white/10 text-left hover:border-accent/50 transition-all group">
            <ShieldCheck className="h-10 w-10 text-accent mb-6 group-hover:scale-110 transition-transform" />
            <h3 className="text-2xl font-black mb-3 text-white uppercase tracking-widest">SECURE LEDGER</h3>
            <p className="text-white/50 font-bold text-sm">Real-time payment tracking with zero error margin.</p>
          </div>
          <div className="bg-secondary/40 backdrop-blur-xl p-8 rounded-[2.5rem] border border-white/10 text-left hover:border-accent/50 transition-all group">
            <Zap className="h-10 w-10 text-accent mb-6 group-hover:scale-110 transition-transform" />
            <h3 className="text-2xl font-black mb-3 text-white uppercase tracking-widest">AI RECOVERY</h3>
            <p className="text-white/50 font-bold text-sm">Automated WhatsApp reminders for late payments.</p>
          </div>
          <div className="bg-secondary/40 backdrop-blur-xl p-8 rounded-[2.5rem] border border-white/10 text-left hover:border-accent/50 transition-all group">
            <PieChart className="h-10 w-10 text-accent mb-6 group-hover:scale-110 transition-transform" />
            <h3 className="text-2xl font-black mb-3 text-white uppercase tracking-widest">SMART STATS</h3>
            <p className="text-white/50 font-bold text-sm">Monitor collections and overdue trends daily.</p>
          </div>
        </div>
      </main>

      <footer className="w-full p-10 text-center text-[10px] text-white/20 uppercase tracking-[0.5em] font-black border-t border-white/5 bg-background/50 backdrop-blur-xl">
        © 2026 AAMIR ENGINEERING • SYSTEM V2.1.0
      </footer>
    </div>
  )
}