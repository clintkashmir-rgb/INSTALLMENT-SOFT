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
  // Mock data for initial view
  const stats = [
    { title: "Total Customers", value: "1,248", icon: Users, color: "text-blue-500", bg: "bg-blue-500/10" },
    { title: "Total Outstanding", value: formatCurrency(4500000), icon: Wallet, color: "text-accent", bg: "bg-accent/10" },
    { title: "Monthly Collection", value: formatCurrency(850000), icon: TrendingUp, color: "text-green-500", bg: "bg-green-500/10" },
    { title: "Overdue Accounts", value: "14", icon: AlertTriangle, color: "text-destructive", bg: "bg-destructive/10" },
  ]

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-headline font-bold text-white tracking-tight">System Overview</h2>
          <p className="text-muted-foreground mt-1">Welcome back, Admin. Here's what's happening today.</p>
        </div>
        <div className="flex gap-2">
          <div className="relative">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="Quick search customer..." 
              className="pl-9 w-full md:w-[300px] bg-secondary border-none"
            />
          </div>
          <Button className="bg-accent text-accent-foreground hover:bg-accent/90">
            Reports
          </Button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title} className="border-none shadow-xl overflow-hidden group">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className={`${stat.bg} p-3 rounded-2xl`}>
                  <stat.icon className={`h-6 w-6 ${stat.color}`} />
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-muted-foreground">{stat.title}</p>
                  <h3 className="text-2xl font-bold text-card-foreground mt-1">{stat.value}</h3>
                </div>
              </div>
              <div className="mt-4 flex items-center text-xs text-muted-foreground">
                <span className="text-green-500 flex items-center font-medium mr-1">
                  <ArrowUpRight className="h-3 w-3 mr-0.5" /> 12%
                </span>
                since last month
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="border-none shadow-xl">
          <CardHeader>
            <CardTitle className="text-card-foreground flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-destructive" />
              Critical Overdue Accounts
            </CardTitle>
            <CardDescription>Accounts overdue by more than 5 days</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex items-center justify-between p-4 rounded-xl bg-slate-50 border border-slate-100">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-slate-200 flex items-center justify-center font-bold text-slate-600">
                      JS
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900">John Smith {i}</p>
                      <p className="text-xs text-muted-foreground">ID: #CUST-10{i}2</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-destructive">Rs. 12,500</p>
                    <p className="text-[10px] uppercase font-bold text-destructive/70">8 Days Late</p>
                  </div>
                </div>
              ))}
              <Button variant="outline" className="w-full text-primary border-primary/20 hover:bg-primary/5">
                View All Overdue
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-xl">
          <CardHeader>
            <CardTitle className="text-card-foreground flex items-center gap-2">
              <CalendarClock className="h-5 w-5 text-accent" />
              Recent Collections
            </CardTitle>
            <CardDescription>Last 5 installment payments received</CardDescription>
          </CardHeader>
          <CardContent>
             <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex items-center justify-between p-4 rounded-xl bg-slate-50 border border-slate-100">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-accent/20 flex items-center justify-center font-bold text-accent-foreground">
                      AK
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900">Ahmed Khan {i}</p>
                      <p className="text-xs text-muted-foreground">Cash Payment</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-green-600">+Rs. 8,200</p>
                    <p className="text-[10px] text-muted-foreground uppercase">Today, 10:30 AM</p>
                  </div>
                </div>
              ))}
              <Button variant="outline" className="w-full text-primary border-primary/20 hover:bg-primary/5">
                View Full Ledger
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}