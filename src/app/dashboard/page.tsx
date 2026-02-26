"use client"

import React from "react"
import { 
  Users, 
  Wallet, 
  CalendarClock, 
  AlertTriangle,
  TrendingUp,
  Search,
  Loader2,
  Plus
} from "lucide-react"
import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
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
      title: "Collection Target", 
      value: formatCurrency(customers?.reduce((acc, c) => acc + (c.monthlyInstallment || 0), 0) || 0), 
      icon: TrendingUp, 
      color: "text-green-400", 
      bg: "bg-green-400/10" 
    },
    { 
      title: "Overdue Accounts", 
      value: customers?.filter(c => c.status === 'Overdue').length.toString() || "0", 
      icon: AlertTriangle, 
      color: "text-red-500", 
      bg: "bg-red-500/10" 
    },
  ]

  return (
    <div className="space-y-8 pb-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-1">
          <h2 className="text-3xl font-black text-white tracking-tighter">System Overview</h2>
          <p className="text-accent font-bold text-lg animate-pulse">
            Assalam-o-Alaikum, Elyas Sahib! Apka aj ka din kesa raha?
          </p>
        </div>
        <div className="flex gap-3">
          <Button asChild className="bg-accent text-accent-foreground hover:bg-accent/90 font-black h-12 px-6 rounded-xl">
            <Link href="/add-customer">
              <Plus className="h-5 w-5 mr-2" /> NEW ENTRY
            </Link>
          </Button>
        </div>
      </div>

      <div className="grid gap-4 grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title} className="border-white/10 bg-secondary/50 shadow-2xl hover:border-accent/50 transition-colors">
            <CardContent className="p-6">
              <div className="flex flex-col gap-3">
                <div className={`${stat.bg} p-3 rounded-2xl w-fit`}>
                  <stat.icon className={`h-6 w-6 ${stat.color}`} />
                </div>
                <div>
                  <p className="text-[10px] font-black text-white/50 uppercase tracking-[0.2em]">{stat.title}</p>
                  <h3 className="text-xl md:text-2xl font-black text-white mt-1 truncate">{stat.value}</h3>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="border-white/10 bg-secondary/30 shadow-2xl">
          <CardHeader className="border-b border-white/5 pb-4">
            <CardTitle className="text-white text-lg flex items-center gap-2 font-black uppercase tracking-widest">
              <AlertTriangle className="h-5 w-5 text-red-500" />
              Critical Overdue
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-white/5">
              {isLoading ? (
                <div className="flex justify-center py-12"><Loader2 className="h-8 w-8 animate-spin text-accent" /></div>
              ) : !customers || customers?.filter(c => c.status === 'Overdue').length === 0 ? (
                <p className="text-center py-12 text-white/30 text-xs font-bold uppercase tracking-widest">Alhamdulillah, No Overdue.</p>
              ) : (
                customers?.filter(c => c.status === 'Overdue').slice(0, 5).map((c) => (
                  <Link href={`/customer/${c.id}`} key={c.id} className="flex items-center justify-between p-4 hover:bg-white/5 transition-colors group">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-xl bg-red-500/10 flex items-center justify-center font-black text-red-500">
                        {c.fullName.charAt(0)}
                      </div>
                      <div>
                        <p className="font-black text-white text-sm group-hover:text-accent transition-colors">{c.fullName}</p>
                        <p className="text-[10px] font-bold text-white/40 uppercase tracking-tighter">{c.id} • {c.itemName}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-black text-red-500">{formatCurrency(c.monthlyInstallment)}</p>
                      <p className="text-[9px] font-bold text-white/30 uppercase">Due: {c.nextDueDate}</p>
                    </div>
                  </Link>
                ))
              )}
            </div>
          </CardContent>
        </Card>

        <Card className="border-white/10 bg-secondary/30 shadow-2xl">
          <CardHeader className="border-b border-white/5 pb-4">
            <CardTitle className="text-white text-lg flex items-center gap-2 font-black uppercase tracking-widest">
              <CalendarClock className="h-5 w-5 text-accent" />
              Recent Accounts
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
             <div className="divide-y divide-white/5">
              {isLoading ? (
                <div className="flex justify-center py-12"><Loader2 className="h-8 w-8 animate-spin text-accent" /></div>
              ) : (
                customers?.slice(0, 5).map((c) => (
                  <Link href={`/customer/${c.id}`} key={c.id} className="flex items-center justify-between p-4 hover:bg-white/5 transition-colors group">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-xl bg-accent/10 flex items-center justify-center font-black text-accent">
                        {c.fullName.charAt(0)}
                      </div>
                      <div>
                        <p className="font-black text-white text-sm group-hover:text-accent transition-colors">{c.fullName}</p>
                        <p className="text-[10px] font-bold text-white/40 uppercase tracking-tighter">{c.itemName}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-black text-white">{formatCurrency(c.invoiceAmount)}</p>
                      <p className="text-[9px] font-bold text-green-400 uppercase tracking-widest">{c.status}</p>
                    </div>
                  </Link>
                ))
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}