import Link from "next/link"
import { Building2, ArrowRight, ShieldCheck, Zap, PieChart } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-white flex flex-col">
      {/* Hero Section */}
      <main className="flex-1 flex flex-col items-center justify-center p-6 text-center max-w-5xl mx-auto space-y-8">
        <div className="bg-accent/10 p-4 rounded-3xl mb-4 border border-accent/20">
          <Building2 className="h-16 w-16 text-accent" />
        </div>
        
        <div className="space-y-4">
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter leading-none text-white">
            GULZAR ALI <span className="text-accent">CORPORATION</span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground font-medium max-w-2xl mx-auto">
            The premium installment management system built for trust, transparency, and growth.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 pt-4">
          <Button asChild size="lg" className="h-14 px-10 text-lg bg-accent text-accent-foreground hover:bg-accent/90 rounded-2xl">
            <Link href="/dashboard">
              Launch Dashboard <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
          <Button variant="outline" size="lg" className="h-14 px-10 text-lg border-white/20 hover:bg-white/10 text-white rounded-2xl">
            Admin Login
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full pt-16">
          <div className="bg-secondary/30 p-8 rounded-3xl border border-white/5 text-left">
            <ShieldCheck className="h-10 w-10 text-accent mb-4" />
            <h3 className="text-xl font-bold mb-2 text-white">Secure Ledger</h3>
            <p className="text-sm text-muted-foreground">Every payment is logged in real-time with zero discrepancy.</p>
          </div>
          <div className="bg-secondary/30 p-8 rounded-3xl border border-white/5 text-left">
            <Zap className="h-10 w-10 text-accent mb-4" />
            <h3 className="text-xl font-bold mb-2 text-white">AI Reminders</h3>
            <p className="text-sm text-muted-foreground">Generate personalized WhatsApp reminders to improve recovery.</p>
          </div>
          <div className="bg-secondary/30 p-8 rounded-3xl border border-white/5 text-left">
            <PieChart className="h-10 w-10 text-accent mb-4" />
            <h3 className="text-xl font-bold mb-2 text-white">Smart Analytics</h3>
            <p className="text-sm text-muted-foreground">Monitor collection trends and overdue accounts from a single pane.</p>
          </div>
        </div>
      </main>

      <footer className="p-8 text-center text-xs text-muted-foreground/50 uppercase tracking-widest font-bold">
        © 2026 AAMIR ENGINEERING • SYSTEM V2.1.0
      </footer>
    </div>
  )
}
