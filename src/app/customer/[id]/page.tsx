"use client"

import React, { useState } from "react"
import Link from "next/link"
import { 
  ArrowLeft, 
  Printer, 
  Send, 
  PlusCircle, 
  History, 
  User, 
  AlertCircle,
  Sparkles,
  Loader2,
  Copy,
  CheckCircle2
} from "lucide-react"
import { 
  Card, 
  CardContent, 
  CardHeader, 
  CardTitle, 
  CardDescription,
  CardFooter
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table"
import { formatCurrency } from "@/lib/utils"
import { generateReminderMessage } from "@/ai/flows/generate-reminder-message"

export default function CustomerLedgerPage({ params }: { params: { id: string } }) {
  const customer = {
    id: params.id || "GZ-1002",
    name: "Sara Malik",
    phone: "03219876543",
    cnic: "42101-9876543-2",
    address: "B-42, Gulshan-e-Iqbal, Karachi",
    item: "LED TV 55 inch Samsung",
    invoice: 85000,
    paid: 50000,
    plan: 6,
    monthly: 11667,
    status: "overdue",
    dueDate: "2024-04-10",
    payments: [
      { id: "P-001", date: "2023-11-15", amount: 15000, type: "Down Payment" },
      { id: "P-002", date: "2023-12-10", amount: 11667, type: "Installment #1" },
      { id: "P-003", date: "2024-01-12", amount: 11667, type: "Installment #2" },
      { id: "P-004", date: "2024-02-15", amount: 11667, type: "Installment #3" },
    ]
  }

  const [aiMessage, setAiMessage] = useState("")
  const [loadingAi, setLoadingAi] = useState(false)
  const [copied, setCopied] = useState(false)

  const handleGenerateAiMessage = async () => {
    setLoadingAi(true)
    try {
      const result = await generateReminderMessage({
        fullName: customer.name,
        itemName: customer.item,
        monthlyInstallment: customer.monthly,
        remainingBalance: customer.invoice - customer.paid,
        nextDueDate: customer.dueDate,
        overdueStatus: "overdue by 15 days"
      })
      setAiMessage(result.reminderMessage)
    } catch (error) {
      console.error(error)
    } finally {
      setLoadingAi(false)
    }
  }

  const copyToClipboard = () => {
    navigator.clipboard.writeText(aiMessage)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const progress = (customer.paid / customer.invoice) * 100

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between no-print">
        <Button variant="ghost" asChild className="hover:bg-slate-50">
          <Link href="/customers">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Customers
          </Link>
        </Button>
        <div className="flex gap-2">
          <Button variant="outline" className="bg-white" asChild>
            <Link href={`/customer/${customer.id}/print`}>
              <Printer className="h-4 w-4 mr-2" />
              Print Agreement
            </Link>
          </Button>
          <Button className="bg-accent text-accent-foreground hover:bg-accent/90">
            <PlusCircle className="h-4 w-4 mr-2" />
            Record Payment
          </Button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <Card className="md:col-span-2 border-none shadow-xl">
          <CardHeader className="bg-primary text-primary-foreground rounded-t-2xl">
            <div className="flex justify-between items-start">
              <div className="flex gap-4">
                <div className="h-20 w-20 rounded-2xl bg-white/20 flex items-center justify-center backdrop-blur-md">
                  <User className="h-10 w-10" />
                </div>
                <div>
                  <CardTitle className="text-2xl font-bold">{customer.name}</CardTitle>
                  <CardDescription className="text-primary-foreground/80 mt-1">ID: {customer.id} | Account Active</CardDescription>
                  <div className="flex gap-2 mt-3">
                    <Badge className="bg-accent text-accent-foreground">Active</Badge>
                    <Badge variant="destructive">Overdue</Badge>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm opacity-80 uppercase tracking-tighter">Remaining Balance</p>
                <h3 className="text-3xl font-bold">{formatCurrency(customer.invoice - customer.paid)}</h3>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
              <div>
                <p className="text-xs text-muted-foreground uppercase font-bold tracking-widest">Phone</p>
                <p className="font-semibold text-slate-900">{customer.phone}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground uppercase font-bold tracking-widest">CNIC</p>
                <p className="font-semibold text-slate-900">{customer.cnic}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground uppercase font-bold tracking-widest">Monthly Installment</p>
                <p className="font-semibold text-slate-900 text-primary">{formatCurrency(customer.monthly)}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground uppercase font-bold tracking-widest">Next Due Date</p>
                <p className="font-semibold text-destructive">{customer.dueDate}</p>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Payment Progress ({Math.round(progress)}%)</span>
                <span className="font-bold text-slate-900">{formatCurrency(customer.paid)} / {formatCurrency(customer.invoice)}</span>
              </div>
              <Progress value={progress} className="h-3 bg-slate-100" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-xl overflow-hidden flex flex-col">
          <CardHeader className="bg-slate-50 border-b">
            <CardTitle className="text-lg flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-accent" />
              AI Reminder Tool
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6 flex-1">
            {aiMessage ? (
              <div className="space-y-4">
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-sm leading-relaxed text-slate-700 italic">
                  "{aiMessage}"
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" className="flex-1" onClick={copyToClipboard}>
                    {copied ? <CheckCircle2 className="h-4 w-4 mr-2 text-green-500" /> : <Copy className="h-4 w-4 mr-2" />}
                    {copied ? "Copied" : "Copy Text"}
                  </Button>
                  <Button size="sm" className="flex-1 bg-green-600 hover:bg-green-700">
                    <Send className="h-4 w-4 mr-2" /> WhatsApp
                  </Button>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-10 text-center space-y-4">
                <AlertCircle className="h-10 w-10 text-slate-300" />
                <div>
                  <p className="text-sm font-medium text-slate-600">Need to remind {customer.name}?</p>
                  <p className="text-xs text-muted-foreground">Generate a professional payment reminder using AI.</p>
                </div>
                <Button 
                  onClick={handleGenerateAiMessage} 
                  disabled={loadingAi}
                  className="bg-primary w-full"
                >
                  {loadingAi ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <Sparkles className="h-4 w-4 mr-2" />}
                  Generate Message
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="history" className="w-full">
        <TabsList className="bg-slate-100 p-1 mb-4">
          <TabsTrigger value="history" className="flex gap-2">
            <History className="h-4 w-4" /> Payment History
          </TabsTrigger>
          <TabsTrigger value="info" className="flex gap-2">
            <User className="h-4 w-4" /> Full Details
          </TabsTrigger>
        </TabsList>
        <TabsContent value="history">
          <Card className="border-none shadow-xl">
            <Table>
              <TableHeader>
                <TableRow className="bg-slate-50">
                  <TableHead>Trans ID</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Payment Type</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Method</TableHead>
                  <TableHead className="text-right">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {customer.payments.map((p) => (
                  <TableRow key={p.id}>
                    <TableCell className="font-mono text-xs font-bold text-primary">{p.id}</TableCell>
                    <TableCell>{p.date}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className="font-normal">{p.type}</Badge>
                    </TableCell>
                    <TableCell className="font-bold text-slate-900">{formatCurrency(p.amount)}</TableCell>
                    <TableCell>Cash</TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="sm">Receipt</Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
        </TabsContent>
        <TabsContent value="info">
           <Card className="border-none shadow-xl">
            <CardContent className="p-8">
              <div className="grid md:grid-cols-2 gap-12">
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-bold text-primary border-b pb-2 mb-4">Customer Details</h3>
                    <div className="grid grid-cols-2 gap-y-4">
                      <span className="text-sm text-muted-foreground">Full Name</span>
                      <span className="text-sm font-semibold">{customer.name}</span>
                      <span className="text-sm text-muted-foreground">CNIC</span>
                      <span className="text-sm font-semibold">{customer.cnic}</span>
                      <span className="text-sm text-muted-foreground">Phone</span>
                      <span className="text-sm font-semibold">{customer.phone}</span>
                      <span className="text-sm text-muted-foreground">Address</span>
                      <span className="text-sm font-semibold">{customer.address}</span>
                    </div>
                  </div>
                </div>
                <div className="space-y-6">
                   <div>
                    <h3 className="text-lg font-bold text-primary border-b pb-2 mb-4">Agreement Details</h3>
                    <div className="grid grid-cols-2 gap-y-4">
                      <span className="text-sm text-muted-foreground">Item Name</span>
                      <span className="text-sm font-semibold">{customer.item}</span>
                      <span className="text-sm text-muted-foreground">Invoice Amount</span>
                      <span className="text-sm font-semibold">{formatCurrency(customer.invoice)}</span>
                      <span className="text-sm text-muted-foreground">Plan Duration</span>
                      <span className="text-sm font-semibold">{customer.plan} Months</span>
                      <span className="text-sm text-muted-foreground">Account Status</span>
                      <span className="text-sm font-semibold text-destructive uppercase">Overdue</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}