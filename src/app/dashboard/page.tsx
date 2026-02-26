"use client"

import React from "react"
import { 
  Users, 
  Wallet, 
  CalendarClock, 
  AlertTriangle,
  ArrowUpRight,
  TrendingUp,
  Search
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { formatCurrency } from "@/lib/utils"

export default function DashboardPage() {
  const stats = [
    { title: "Total Customers", value: "1,248", icon: Users, color: "text-blue-400", bg: "bg-blue-400/10" },
    { title: "Total Outstanding", value: formatCurrency(4500000), icon: Wallet, color: "text-accent", bg: "bg-accent/10" },
    { title: "Monthly Collection", value: formatCurrency(850000), icon: TrendingUp, color: "text-green-400", bg: "bg-green-400/10" },
    { title: "Overdue Accounts", value: "14", icon: AlertTriangle, color: "text-destructive", bg: "bg-destructive/10" },
  ]

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-headline font-bold text-white tracking-tight">System Overview</h2>
          <p className="text-white font-medium mt-1">Assalam-o-Alaikum, Elyas Sahib! Apka aj ka din kesa raha?</p>
        </div>
        <div className="flex gap-2">
          <div className="relative">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-white/50" />
            <Input 
              placeholder="Quick search customer..." 
              className="pl-9 w-full md:w-[300px] bg-secondary border-none text-white placeholder:text-white/40"
            />
          </div>
          <Button className="bg-accent text-accent-foreground hover:bg-accent/90">
            Reports
          </Button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title} className="border border-white/5 bg-card shadow-2xl overflow-hidden group">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className={`${stat.bg} p-3 rounded-2xl`}>
                  <stat.icon className={`h-6 w-6 ${stat.color}`} />
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-white">{stat.title}</p>
                  <h3 className="text-2xl font-bold text-white mt-1">{stat.value}</h3>
                </div>
              </div>
              <div className="mt-4 flex items-center text-xs text-white/70">
                <span className="text-green-400 flex items-center font-bold mr-1">
                  <ArrowUpRight className="h-3 w-3 mr-0.5" /> 12%
                </span>
                compared to last month
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="border border-white/5 bg-card shadow-2xl">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-destructive" />
              Critical Overdue Accounts
            </CardTitle>
            <CardDescription className="text-white">Accounts overdue by more than 5 days</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex items-center justify-between p-4 rounded-xl bg-secondary/50 border border-white/5">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-slate-700 flex items-center justify-center font-bold text-white border border-white/10">
                      C{i}
                    </div>
                    <div>
                      <p className="font-semibold text-white">Customer Sample {i}</p>
                      <p className="text-xs text-white">ID: #CUST-10{i}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-destructive">Rs. 12,500</p>
                    <p className="text-[10px] uppercase font-bold text-destructive">{i * 3} Days Late</p>
                  </div>
                </div>
              ))}
              <Button variant="outline" className="w-full text-white border-white/20 hover:bg-white/5 hover:text-white">
                View All Overdue
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card className="border border-white/5 bg-card shadow-2xl">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <CalendarClock className="h-5 w-5 text-accent" />
              Recent Collections
            </CardTitle>
            <CardDescription className="text-white">Last 5 installment payments received</CardDescription>
          </CardHeader>
          <CardContent>
             <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex items-center justify-between p-4 rounded-xl bg-secondary/50 border border-white/5">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-accent/20 flex items-center justify-center font-bold text-accent border border-accent/20">
                      P{i}
                    </div>
                    <div>
                      <p className="font-semibold text-white">Payment Demo {i}</p>
                      <p className="text-xs text-white">Cash Transaction</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-green-400">+Rs. 8,200</p>
                    <p className="text-[10px] text-white uppercase font-medium">Today, 10:30 AM</p>
                  </div>
                </div>
              ))}
              <Button variant="outline" className="w-full text-white border-white/20 hover:bg-white/5 hover:text-white">
                View Full Ledger
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
