"use client"

import React, { useState } from "react"
import Link from "next/link"
import { useParams } from "next/navigation"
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
  CheckCircle2,
  CreditCard
} from "lucide-react"
import { 
  Card, 
  CardContent, 
  CardHeader, 
  CardTitle, 
  CardDescription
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
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger,
  DialogFooter,
  DialogDescription
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { formatCurrency } from "@/lib/utils"
import { generateReminderMessage } from "@/ai/flows/generate-reminder-message"
import { useDoc, useCollection, useFirestore, useMemoFirebase, updateDocumentNonBlocking, addDocumentNonBlocking } from "@/firebase"
import { doc, collection, serverTimestamp } from "firebase/firestore"
import { useToast } from "@/hooks/use-toast"

export default function CustomerLedgerPage() {
  const params = useParams()
  const customerId = params.id as string
  const { toast } = useToast()
  const firestore = useFirestore()

  const customerRef = useMemoFirebase(() => doc(firestore, "customerProfiles", customerId), [firestore, customerId])
  const { data: customer, isLoading: isCustomerLoading } = useDoc(customerRef)

  const paymentsQuery = useMemoFirebase(() => collection(firestore, "customerProfiles", customerId, "installmentPayments"), [firestore, customerId])
  const { data: payments, isLoading: isPaymentsLoading } = useCollection(paymentsQuery)

  const [aiMessage, setAiMessage] = useState("")
  const [loadingAi, setLoadingAi] = useState(false)
  const [copied, setCopied] = useState(false)

  // Payment Form State
  const [isPaymentDialogOpen, setIsPaymentDialogOpen] = useState(false)
  const [paymentAmount, setPaymentAmount] = useState("")
  const [paymentMethod, setPaymentMethod] = useState("Cash")
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleGenerateAiMessage = async () => {
    if (!customer) return
    setLoadingAi(true)
    try {
      const result = await generateReminderMessage({
        fullName: customer.fullName,
        itemName: customer.itemName,
        monthlyInstallment: customer.monthlyInstallment,
        remainingBalance: customer.remainingBalance,
        nextDueDate: customer.nextDueDate,
        overdueStatus: customer.status === 'Overdue' ? 'overdue' : 'due soon'
      })
      setAiMessage(result.reminderMessage)
    } catch (error) {
      console.error(error)
    } finally {
      setLoadingAi(false)
    }
  }

  const handleRecordPayment = () => {
    if (!customer || !paymentAmount) return
    setIsSubmitting(true)

    const amount = parseFloat(paymentAmount)
    const newRemainingBalance = customer.remainingBalance - amount
    const paymentId = `PAY-${Date.now()}`

    const paymentData = {
      id: paymentId,
      customerId: customerId,
      paymentDate: new Date().toISOString().split('T')[0],
      amountPaid: amount,
      installmentNumber: (payments?.length || 0) + 1,
      paymentMethod: paymentMethod,
      createdAt: new Date().toISOString()
    }

    const paymentsRef = collection(firestore, "customerProfiles", customerId, "installmentPayments")
    addDocumentNonBlocking(paymentsRef, paymentData)

    updateDocumentNonBlocking(customerRef, {
      remainingBalance: newRemainingBalance,
      status: newRemainingBalance <= 0 ? 'Completed' : customer.status,
      updatedAt: new Date().toISOString()
    })

    toast({
      title: "Payment Recorded",
      description: `${formatCurrency(amount)} has been added to the ledger.`,
    })

    setIsSubmitting(false)
    setIsPaymentDialogOpen(false)
    setPaymentAmount("")
    
    // Suggest printing receipt
    toast({
      title: "Print Receipt?",
      description: "Do you want to print the receipt for this payment?",
      action: (
        <Button size="sm" asChild>
          <Link href={`/customer/${customerId}/receipt/${paymentId}`}>Print</Link>
        </Button>
      )
    })
  }

  const copyToClipboard = () => {
    navigator.clipboard.writeText(aiMessage)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  if (isCustomerLoading) {
    return (
      <div className="flex h-[50vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-accent" />
      </div>
    )
  }

  if (!customer) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold text-white">Customer not found</h2>
        <Button asChild className="mt-4">
          <Link href="/customers">Back to List</Link>
        </Button>
      </div>
    )
  }

  const progress = ((customer.invoiceAmount - customer.remainingBalance) / customer.invoiceAmount) * 100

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
            <Link href={`/customer/${customerId}/print`}>
              <Printer className="h-4 w-4 mr-2" />
              Print Agreement
            </Link>
          </Button>
          
          <Dialog open={isPaymentDialogOpen} onOpenChange={setIsPaymentDialogOpen}>
            <DialogTrigger asChild>
              <Button className="bg-accent text-accent-foreground hover:bg-accent/90">
                <PlusCircle className="h-4 w-4 mr-2" />
                Record Payment
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
              <DialogHeader>
                <DialogTitle>Record New Payment</DialogTitle>
                <DialogDescription>
                  Enter the installment details for {customer.fullName}.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="amount" className="text-right">Amount</Label>
                  <Input 
                    id="amount" 
                    type="number" 
                    value={paymentAmount} 
                    onChange={(e) => setPaymentAmount(e.target.value)}
                    className="col-span-3" 
                    placeholder={customer.monthlyInstallment.toString()}
                  />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="method" className="text-right">Method</Label>
                  <Select value={paymentMethod} onValueChange={setPaymentMethod}>
                    <SelectTrigger className="col-span-3">
                      <SelectValue placeholder="Select method" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Cash">Cash</SelectItem>
                      <SelectItem value="Bank Transfer">Bank Transfer</SelectItem>
                      <SelectItem value="JazzCash">JazzCash/Easypaisa</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <DialogFooter>
                <Button type="submit" onClick={handleRecordPayment} disabled={isSubmitting || !paymentAmount}>
                  {isSubmitting ? "Recording..." : "Record & Close"}
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <Card className="md:col-span-2 border-none shadow-xl">
          <CardHeader className="bg-primary text-primary-foreground rounded-t-2xl">
            <div className="flex justify-between items-start">
              <div className="flex gap-4">
                <div className="h-20 w-20 rounded-2xl bg-white/20 flex items-center justify-center backdrop-blur-md">
                  <User className="h-10 w-10 text-white" />
                </div>
                <div>
                  <CardTitle className="text-2xl font-bold text-white">{customer.fullName}</CardTitle>
                  <CardDescription className="text-primary-foreground/80 mt-1">ID: {customer.id} | Account {customer.status}</CardDescription>
                  <div className="flex gap-2 mt-3">
                    <Badge className="bg-accent text-accent-foreground">{customer.status}</Badge>
                    {customer.remainingBalance > 0 && customer.status === 'Overdue' && (
                      <Badge variant="destructive">Needs Attention</Badge>
                    )}
                  </div>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm opacity-80 uppercase tracking-tighter text-white">Remaining Balance</p>
                <h3 className="text-3xl font-bold text-white">{formatCurrency(customer.remainingBalance)}</h3>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
              <div>
                <p className="text-xs text-muted-foreground uppercase font-bold tracking-widest">Phone</p>
                <p className="font-semibold text-slate-900">{customer.phoneNumber}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground uppercase font-bold tracking-widest">CNIC</p>
                <p className="font-semibold text-slate-900">{customer.cnicNumber}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground uppercase font-bold tracking-widest">Monthly Installment</p>
                <p className="font-semibold text-slate-900 text-primary">{formatCurrency(customer.monthlyInstallment)}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground uppercase font-bold tracking-widest">Next Due Date</p>
                <p className={`font-semibold ${customer.status === 'Overdue' ? 'text-destructive' : 'text-slate-900'}`}>{customer.nextDueDate}</p>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Payment Progress ({Math.round(progress)}%)</span>
                <span className="font-bold text-slate-900">{formatCurrency(customer.invoiceAmount - customer.remainingBalance)} / {formatCurrency(customer.invoiceAmount)}</span>
              </div>
              <Progress value={progress} className="h-3 bg-slate-100" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-xl overflow-hidden flex flex-col">
          <CardHeader className="bg-slate-50 border-b">
            <CardTitle className="text-lg flex items-center gap-2 text-primary">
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
                  <Button size="sm" className="flex-1 bg-green-600 hover:bg-green-700 text-white">
                    <Send className="h-4 w-4 mr-2" /> WhatsApp
                  </Button>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-10 text-center space-y-4">
                <AlertCircle className="h-10 w-10 text-slate-300" />
                <div>
                  <p className="text-sm font-medium text-slate-600">Need to remind {customer.fullName}?</p>
                  <p className="text-xs text-muted-foreground">Generate a professional payment reminder using AI.</p>
                </div>
                <Button 
                  onClick={handleGenerateAiMessage} 
                  disabled={loadingAi}
                  className="bg-primary w-full text-white"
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
                  <TableHead>Inst. #</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Method</TableHead>
                  <TableHead className="text-right">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {isPaymentsLoading ? (
                  <TableRow>
                    <TableCell colSpan={6} className="text-center py-10">
                      <Loader2 className="h-6 w-6 animate-spin mx-auto text-accent" />
                    </TableCell>
                  </TableRow>
                ) : !payments || payments.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={6} className="text-center py-10 text-muted-foreground">
                      No payments recorded yet.
                    </TableCell>
                  </TableRow>
                ) : (
                  payments.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).map((p) => (
                    <TableRow key={p.id}>
                      <TableCell className="font-mono text-xs font-bold text-primary">{p.id}</TableCell>
                      <TableCell>{p.paymentDate}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className="font-normal">#{p.installmentNumber}</Badge>
                      </TableCell>
                      <TableCell className="font-bold text-slate-900">{formatCurrency(p.amountPaid)}</TableCell>
                      <TableCell>{p.paymentMethod}</TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="sm" asChild>
                           <Link href={`/customer/${customerId}/receipt/${p.id}`}>Receipt</Link>
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))
                )}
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
                      <span className="text-sm font-semibold">{customer.fullName}</span>
                      <span className="text-sm text-muted-foreground">CNIC</span>
                      <span className="text-sm font-semibold">{customer.cnicNumber}</span>
                      <span className="text-sm text-muted-foreground">Phone</span>
                      <span className="text-sm font-semibold">{customer.phoneNumber}</span>
                      <span className="text-sm text-muted-foreground">Address</span>
                      <span className="text-sm font-semibold">{customer.address}</span>
                      <span className="text-sm text-muted-foreground">Guarantor</span>
                      <span className="text-sm font-semibold">{customer.guarantorName}</span>
                    </div>
                  </div>
                </div>
                <div className="space-y-6">
                   <div>
                    <h3 className="text-lg font-bold text-primary border-b pb-2 mb-4">Agreement Details</h3>
                    <div className="grid grid-cols-2 gap-y-4">
                      <span className="text-sm text-muted-foreground">Item Name</span>
                      <span className="text-sm font-semibold">{customer.itemName}</span>
                      <span className="text-sm text-muted-foreground">Invoice Amount</span>
                      <span className="text-sm font-semibold">{formatCurrency(customer.invoiceAmount)}</span>
                      <span className="text-sm text-muted-foreground">Plan Duration</span>
                      <span className="text-sm font-semibold">{customer.installmentPlanMonths} Months</span>
                      <span className="text-sm text-muted-foreground">Account Status</span>
                      <span className={`text-sm font-semibold uppercase ${customer.status === 'Overdue' ? 'text-destructive' : 'text-green-600'}`}>{customer.status}</span>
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
