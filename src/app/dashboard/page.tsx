
"use client"

import React from "react"
import { 
  Users, 
  Wallet, 
  CalendarClock, 
  AlertTriangle,
  ArrowUpRight,
  TrendingUp,
  Search,
  Loader2
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { formatCurrency } from "@/lib/utils"
import { useCollection, useFirestore, useMemoFirebase } from "@/firebase"
import { collection } from "firebase/firestore"

export default function DashboardPage() {
  const firestore = useFirestore()
  
  const customersQuery = useMemoFirebase(() => collection(firestore, "customerProfiles"), [firestore])
  const { data: customers, isLoading } = useCollection(customersQuery)

  const stats = [
    { 
      title: "Total Customers", 
      value: customers?.length.toString() || "0", 
      icon: Users, 
      color: "text-blue-400", 
      bg: "bg-blue-400/10" 
    },
    { 
      title: "Total Outstanding", 
      value: formatCurrency(customers?.reduce((acc, c) => acc + (c.remainingBalance || 0), 0) || 0), 
      icon: Wallet, 
      color: "text-accent", 
      bg: "bg-accent/10" 
    },
    { 
      title: "Monthly Collection", 
      value: formatCurrency(customers?.reduce((acc, c) => acc + (c.monthlyInstallment || 0), 0) || 0), 
      icon: TrendingUp, 
      color: "text-green-400", 
      bg: "bg-green-400/10" 
    },
    { 
      title: "Overdue Accounts", 
      value: customers?.filter(c => c.status === 'Overdue').length.toString() || "0", 
      icon: AlertTriangle, 
      color: "text-destructive", 
      bg: "bg-destructive/10" 
    },
  ]

  return (
    <div className="space-y-6 md:space-y-8 pb-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl md:text-3xl font-headline font-bold text-white tracking-tight">System Overview</h2>
          <p className="text-white font-medium mt-1 text-sm md:text-base">Assalam-o-Alaikum, Elyas Sahib! Apka aj ka din kesa raha?</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-2">
          <div className="relative w-full sm:w-auto">
            <Search className="absolute left-3 top-3 h-4 w-4 text-white/50" />
            <Input 
              placeholder="Quick search customer..." 
              className="pl-10 w-full sm:w-[250px] md:w-[300px] bg-secondary border-none text-white placeholder:text-white/40 h-11"
            />
          </div>
          <Button className="bg-accent text-accent-foreground hover:bg-accent/90 h-11 font-bold">
            Generate Reports
          </Button>
        </div>
      </div>

      <div className="grid gap-4 md:gap-6 grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title} className="border border-white/5 bg-card shadow-2xl overflow-hidden group">
            <CardContent className="p-4 md:p-6">
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-2">
                <div className={`${stat.bg} p-2 md:p-3 rounded-2xl`}>
                  <stat.icon className={`h-5 w-5 md:h-6 md:w-6 ${stat.color}`} />
                </div>
                <div className="md:text-right w-full">
                  <p className="text-[10px] md:text-xs font-bold text-slate-400 uppercase tracking-widest">{stat.title}</p>
                  <h3 className="text-lg md:text-2xl font-bold text-white mt-0.5 break-all">{stat.value}</h3>
                </div>
              </div>
              <div className="mt-3 flex items-center text-[10px] text-white/70">
                <span className="text-green-400 flex items-center font-bold mr-1">
                  <ArrowUpRight className="h-3 w-3 mr-0.5" /> 8%
                </span>
                growth
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="border border-white/5 bg-card shadow-2xl">
          <CardHeader className="pb-4">
            <CardTitle className="text-white text-lg flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-destructive" />
              Overdue Accounts
            </CardTitle>
            <CardDescription className="text-slate-400">Accounts requiring immediate attention.</CardDescription>
          </CardHeader>
          <CardContent className="px-2 md:px-6">
            <div className="space-y-3">
              {isLoading ? (
                <div className="flex justify-center py-8"><Loader2 className="h-8 w-8 animate-spin text-accent" /></div>
              ) : customers?.filter(c => c.status === 'Overdue').length === 0 ? (
                <p className="text-center py-8 text-slate-500 text-sm italic">All accounts are on time.</p>
              ) : (
                customers?.filter(c => c.status === 'Overdue').slice(0, 5).map((c) => (
                  <div key={c.id} className="flex items-center justify-between p-3 md:p-4 rounded-xl bg-secondary/50 border border-white/5">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-full bg-slate-700 flex items-center justify-center font-bold text-white border border-white/10 text-xs">
                        {c.fullName.charAt(0)}
                      </div>
                      <div>
                        <p className="font-semibold text-white text-sm">{c.fullName}</p>
                        <p className="text-[10px] text-slate-400">ID: {c.id}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold text-destructive">{formatCurrency(c.monthlyInstallment)}</p>
                      <p className="text-[9px] md:text-[10px] uppercase font-bold text-destructive">OVERDUE</p>
                    </div>
                  </div>
                ))
              )}
              <Button variant="outline" className="w-full text-white border-white/20 hover:bg-white/5 hover:text-white mt-2">
                View All
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card className="border border-white/5 bg-card shadow-2xl">
          <CardHeader className="pb-4">
            <CardTitle className="text-white text-lg flex items-center gap-2">
              <CalendarClock className="h-5 w-5 text-accent" />
              Recent Collection Activity
            </CardTitle>
            <CardDescription className="text-slate-400">Latest installment entries in system.</CardDescription>
          </CardHeader>
          <CardContent className="px-2 md:px-6">
             <div className="space-y-3">
              {isLoading ? (
                <div className="flex justify-center py-8"><Loader2 className="h-8 w-8 animate-spin text-accent" /></div>
              ) : (
                customers?.slice(0, 5).map((c) => (
                  <div key={c.id} className="flex items-center justify-between p-3 md:p-4 rounded-xl bg-secondary/50 border border-white/5">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-full bg-accent/20 flex items-center justify-center font-bold text-accent border border-accent/20 text-xs">
                        {c.fullName.charAt(0)}
                      </div>
                      <div>
                        <p className="font-semibold text-white text-sm">{c.fullName}</p>
                        <p className="text-[10px] text-slate-400">{c.itemName}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold text-green-400">+{formatCurrency(c.monthlyInstallment)}</p>
                      <p className="text-[9px] md:text-[10px] text-slate-400 uppercase font-medium">RECENT</p>
                    </div>
                  </div>
                ))
              )}
              <Button variant="outline" className="w-full text-white border-white/20 hover:bg-white/5 hover:text-white mt-2">
                Full Ledger
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
