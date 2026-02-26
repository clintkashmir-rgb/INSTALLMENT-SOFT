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
      color: "text-blue-300", 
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
      color: "text-green-300", 
      bg: "bg-green-400/10" 
    },
    { 
      title: "Overdue Accounts", 
      value: customers?.filter(c => c.status === 'Overdue').length.toString() || "0", 
      icon: AlertTriangle, 
      color: "text-red-400", 
      bg: "bg-destructive/10" 
    },
  ]

  return (
    <div className="space-y-6 md:space-y-8 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl md:text-3xl font-headline font-bold text-white tracking-tight">System Overview</h2>
          <p className="text-white font-medium mt-1 text-sm md:text-base italic">Assalam-o-Alaikum, Elyas Sahib! Apka aj ka din kesa raha?</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-2">
          <div className="relative w-full sm:w-auto">
            <Search className="absolute left-3 top-3.5 h-4 w-4 text-white/70" />
            <Input 
              placeholder="Search..." 
              className="pl-10 w-full sm:w-[200px] bg-secondary border-none text-white h-11 placeholder:text-white/40"
            />
          </div>
          <Button className="bg-accent text-accent-foreground hover:bg-accent/90 h-11 font-bold">
            Reports
          </Button>
        </div>
      </div>

      <div className="grid gap-4 grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title} className="border border-white/20 bg-card shadow-xl overflow-hidden">
            <CardContent className="p-4 md:p-6">
              <div className="flex flex-col items-start justify-between gap-2">
                <div className={`${stat.bg} p-2 rounded-xl mb-1`}>
                  <stat.icon className={`h-5 w-5 ${stat.color}`} />
                </div>
                <div className="w-full">
                  <p className="text-[10px] font-bold text-white/70 uppercase tracking-widest">{stat.title}</p>
                  <h3 className="text-sm md:text-xl font-black text-white mt-0.5 truncate">{stat.value}</h3>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="border border-white/20 bg-card shadow-xl">
          <CardHeader className="pb-4">
            <CardTitle className="text-white text-lg flex items-center gap-2 font-bold">
              <AlertTriangle className="h-5 w-5 text-red-400" />
              Overdue Accounts
            </CardTitle>
          </CardHeader>
          <CardContent className="px-2 md:px-6">
            <div className="space-y-3">
              {isLoading ? (
                <div className="flex justify-center py-8"><Loader2 className="h-8 w-8 animate-spin text-accent" /></div>
              ) : !customers || customers?.filter(c => c.status === 'Overdue').length === 0 ? (
                <p className="text-center py-8 text-white/50 text-xs">All accounts clear.</p>
              ) : (
                customers?.filter(c => c.status === 'Overdue').slice(0, 5).map((c) => (
                  <div key={c.id} className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/10">
                    <div className="flex items-center gap-2">
                      <div className="h-8 w-8 rounded-full bg-slate-700 flex items-center justify-center font-bold text-white text-[10px]">
                        {c.fullName.charAt(0)}
                      </div>
                      <div>
                        <p className="font-bold text-white text-xs">{c.fullName}</p>
                        <p className="text-[9px] text-white/60">{c.id}</p>
                      </div>
                    </div>
                    <p className="text-xs font-black text-red-400">{formatCurrency(c.monthlyInstallment)}</p>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>

        <Card className="border border-white/20 bg-card shadow-xl">
          <CardHeader className="pb-4">
            <CardTitle className="text-white text-lg flex items-center gap-2 font-bold">
              <CalendarClock className="h-5 w-5 text-accent" />
              Recent Entries
            </CardTitle>
          </CardHeader>
          <CardContent className="px-2 md:px-6">
             <div className="space-y-3">
              {isLoading ? (
                <div className="flex justify-center py-8"><Loader2 className="h-8 w-8 animate-spin text-accent" /></div>
              ) : (
                customers?.slice(0, 5).map((c) => (
                  <div key={c.id} className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/10">
                    <div className="flex items-center gap-2">
                      <div className="h-8 w-8 rounded-full bg-accent/20 flex items-center justify-center font-bold text-accent text-[10px]">
                        {c.fullName.charAt(0)}
                      </div>
                      <div>
                        <p className="font-bold text-white text-xs">{c.fullName}</p>
                        <p className="text-[9px] text-white/60">{c.itemName}</p>
                      </div>
                    </div>
                    <p className="text-xs font-black text-green-400">+{formatCurrency(c.monthlyInstallment)}</p>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
