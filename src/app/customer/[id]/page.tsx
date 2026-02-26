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
  CreditCard,
  FileText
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
import { doc, collection } from "firebase/firestore"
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

    // Reference to the subcollection
    const paymentsRef = collection(firestore, "customerProfiles", customerId, "installmentPayments")
    
    // Add payment document (non-blocking)
    addDocumentNonBlocking(paymentsRef, paymentData)

    // Update parent document's balance and status (non-blocking)
    updateDocumentNonBlocking(customerRef, {
      remainingBalance: newRemainingBalance,
      status: newRemainingBalance <= 0 ? 'Completed' : customer.status,
      updatedAt: new Date().toISOString()
    })

    toast({
      title: "PAYMENT RECORDED",
      description: `${formatCurrency(amount)} successfully added to ledger.`,
    })

    setIsSubmitting(false)
    setIsPaymentDialogOpen(false)
    setPaymentAmount("")
    
    // Notify about receipt
    toast({
      title: "GENERATE RECEIPT",
      description: "Payment successful. You can now print the receipt.",
      action: (
        <Button size="sm" asChild className="bg-accent text-accent-foreground font-black">
          <Link href={`/customer/${customerId}/receipt/${paymentId}`}>PRINT RECEIPT</Link>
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
      <div className="flex h-[80vh] items-center justify-center">
        <Loader2 className="h-12 w-12 animate-spin text-accent" />
      </div>
    )
  }

  if (!customer) {
    return (
      <div className="text-center py-20 space-y-4">
        <h2 className="text-3xl font-black text-white uppercase tracking-tighter">Account Not Found</h2>
        <Button asChild variant="outline" className="border-white/10 text-white hover:bg-white/5">
          <Link href="/customers">Back to Database</Link>
        </Button>
      </div>
    )
  }

  const progress = ((customer.invoiceAmount - customer.remainingBalance) / customer.invoiceAmount) * 100

  return (
    <div className="space-y-8 animate-in fade-in duration-700 pb-20">
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 no-print">
        <Button variant="ghost" asChild className="hover:bg-white/5 self-start text-white">
          <Link href="/customers">
            <ArrowLeft className="h-5 w-5 mr-2" /> Back to Database
          </Link>
        </Button>
        <div className="flex flex-wrap gap-2 w-full md:w-auto">
          <Button variant="outline" className="border-white/10 text-white hover:bg-white/5 flex-1 md:flex-none font-bold" asChild>
            <Link href={`/customer/${customerId}/print`}>
              <Printer className="h-4 w-4 mr-2" /> Print Agreement
            </Link>
          </Button>
          
          <Dialog open={isPaymentDialogOpen} onOpenChange={setIsPaymentDialogOpen}>
            <DialogTrigger asChild>
              <Button className="bg-accent text-accent-foreground hover:bg-accent/90 flex-1 md:flex-none font-black shadow-lg uppercase tracking-widest">
                <PlusCircle className="h-4 w-4 mr-2" /> Add Installment
              </Button>
            </DialogTrigger>
            <DialogContent className="bg-secondary border-white/10 text-white">
              <DialogHeader>
                <DialogTitle className="text-white font-black uppercase tracking-widest">Add Payment</DialogTitle>
                <DialogDescription className="text-white/50">
                  Record installment for {customer.fullName}
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-6 py-4">
                <div className="space-y-2">
                  <Label htmlFor="amount" className="text-white font-bold uppercase text-[10px] tracking-widest">Payment Amount (Rs.)</Label>
                  <Input 
                    id="amount" 
                    type="number" 
                    value={paymentAmount} 
                    onChange={(e) => setPaymentAmount(e.target.value)}
                    className="h-14 text-xl font-black bg-background border-white/10 text-white" 
                    placeholder={customer.monthlyInstallment.toString()}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="method" className="text-white font-bold uppercase text-[10px] tracking-widest">Payment Method</Label>
                  <Select value={paymentMethod} onValueChange={setPaymentMethod}>
                    <SelectTrigger className="h-14 bg-background border-white/10 font-bold text-white">
                      <SelectValue placeholder="Select method" />
                    </SelectTrigger>
                    <SelectContent className="bg-secondary text-white border-white/10">
                      <SelectItem value="Cash">Cash Payment</SelectItem>
                      <SelectItem value="Bank Transfer">Bank Transfer</SelectItem>
                      <SelectItem value="JazzCash">JazzCash / EasyPaisa</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <DialogFooter>
                <Button type="submit" onClick={handleRecordPayment} className="w-full h-14 bg-accent text-accent-foreground font-black text-lg uppercase tracking-widest" disabled={isSubmitting || !paymentAmount}>
                  {isSubmitting ? <Loader2 className="animate-spin mr-2" /> : "Confirm & Save"}
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <div className="grid gap-8 md:grid-cols-3">
        <Card className="md:col-span-2 border-none bg-secondary/30 shadow-2xl rounded-[2rem] overflow-hidden">
          <CardHeader className="bg-primary/20 p-8 border-b border-white/5">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
              <div className="flex gap-5 items-center">
                <div className="h-20 w-20 rounded-3xl bg-accent/20 flex items-center justify-center border border-accent/20 shadow-inner">
                  <User className="h-10 w-10 text-accent" />
                </div>
                <div>
                  <h3 className="text-3xl font-black text-white tracking-tighter uppercase">{customer.fullName}</h3>
                  <div className="flex gap-2 mt-2">
                    <Badge className="bg-accent text-accent-foreground font-black text-[10px] tracking-widest px-3">ID: {customer.id}</Badge>
                    <Badge variant={customer.status === 'Overdue' ? 'destructive' : 'default'} className="font-black text-[10px] tracking-widest px-3 uppercase">{customer.status}</Badge>
                  </div>
                </div>
              </div>
              <div className="text-left md:text-right w-full md:w-auto p-6 md:p-0 bg-white/5 md:bg-transparent rounded-2xl border border-white/5 md:border-none">
                <p className="text-[10px] font-black text-white/40 uppercase tracking-[0.3em]">Remaining Balance</p>
                <h3 className="text-4xl font-black text-accent mt-1 drop-shadow-md">{formatCurrency(customer.remainingBalance)}</h3>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-10">
              <div className="space-y-1">
                <p className="text-[10px] text-white/40 uppercase font-black tracking-widest">Phone</p>
                <p className="font-bold text-white text-lg">{customer.phoneNumber}</p>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] text-white/40 uppercase font-black tracking-widest">CNIC</p>
                <p className="font-bold text-white text-lg">{customer.cnicNumber}</p>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] text-white/40 uppercase font-black tracking-widest">Monthly Inst.</p>
                <p className="font-black text-accent text-lg">{formatCurrency(customer.monthlyInstallment)}</p>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] text-white/40 uppercase font-black tracking-widest">Next Due</p>
                <p className={`font-black text-lg ${customer.status === 'Overdue' ? 'text-red-500' : 'text-white'}`}>{customer.nextDueDate}</p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex justify-between items-end">
                <div className="space-y-1">
                  <p className="text-[10px] font-black text-white/40 uppercase tracking-widest">Repayment Progress</p>
                  <p className="text-sm font-black text-white uppercase">{Math.round(progress)}% Recovered</p>
                </div>
                <div className="text-right">
                   <p className="text-sm font-black text-white">{formatCurrency(customer.invoiceAmount - customer.remainingBalance)} / {formatCurrency(customer.invoiceAmount)}</p>
                </div>
              </div>
              <Progress value={progress} className="h-5 bg-white/5 border border-white/10 shadow-inner rounded-full" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-none bg-secondary/30 shadow-2xl rounded-[2rem] overflow-hidden flex flex-col">
          <CardHeader className="bg-white/5 border-b border-white/5 p-6">
            <CardTitle className="text-sm font-black flex items-center gap-2 text-white uppercase tracking-widest">
              <Sparkles className="h-4 w-4 text-accent" />
              AI WhatsApp Recovery
            </CardTitle>
          </CardHeader>
          <CardContent className="p-8 flex-1 flex flex-col justify-center">
            {aiMessage ? (
              <div className="space-y-6 animate-in zoom-in duration-300">
                <div className="bg-background/80 p-6 rounded-2xl border border-accent/20 text-sm leading-relaxed text-white italic font-medium shadow-2xl">
                  "{aiMessage}"
                </div>
                <div className="flex gap-3">
                  <Button variant="outline" size="lg" className="flex-1 border-white/10 font-bold text-white hover:bg-white/5" onClick={copyToClipboard}>
                    {copied ? <CheckCircle2 className="h-5 w-5 mr-2 text-green-400" /> : <Copy className="h-5 w-5 mr-2" />}
                    {copied ? "COPIED" : "COPY"}
                  </Button>
                  <Button size="lg" className="flex-1 bg-green-600 hover:bg-green-700 text-white font-black uppercase tracking-widest shadow-lg shadow-green-900/20">
                    <Send className="h-5 w-5 mr-2" /> SEND
                  </Button>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center text-center space-y-6 py-6">
                <div className="h-16 w-16 rounded-full bg-accent/10 flex items-center justify-center border border-accent/20">
                  <AlertCircle className="h-8 w-8 text-accent" />
                </div>
                <div className="space-y-2">
                  <h4 className="text-lg font-black text-white uppercase tracking-tighter">Collection Assist</h4>
                  <p className="text-[10px] text-white/50 font-bold uppercase tracking-widest max-w-[200px] mx-auto">Generate a professional reminder message for this account.</p>
                </div>
                <Button 
                  onClick={handleGenerateAiMessage} 
                  disabled={loadingAi}
                  className="bg-accent text-accent-foreground font-black w-full h-14 rounded-2xl uppercase tracking-widest shadow-xl"
                >
                  {loadingAi ? <Loader2 className="h-5 w-5 animate-spin mr-2" /> : <Sparkles className="h-5 w-5 mr-2" />}
                  Generate Msg
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="history" className="w-full">
        <TabsList className="bg-secondary/50 p-1 mb-8 h-14 rounded-2xl border border-white/10">
          <TabsTrigger value="history" className="flex gap-2 h-12 rounded-xl px-10 font-black uppercase tracking-widest data-[state=active]:bg-accent data-[state=active]:text-accent-foreground transition-all">
            <History className="h-4 w-4" /> History
          </TabsTrigger>
          <TabsTrigger value="info" className="flex gap-2 h-12 rounded-xl px-10 font-black uppercase tracking-widest data-[state=active]:bg-accent data-[state=active]:text-accent-foreground transition-all">
            <User className="h-4 w-4" /> Account
          </TabsTrigger>
        </TabsList>
        
        <TabsContent value="history">
          <Card className="border-white/10 bg-secondary/30 shadow-2xl rounded-3xl overflow-hidden">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="hover:bg-transparent bg-white/5 border-white/10">
                    <TableHead className="text-white font-black uppercase text-[10px] tracking-widest py-6 px-8">TRX ID</TableHead>
                    <TableHead className="text-white font-black uppercase text-[10px] tracking-widest">DATE</TableHead>
                    <TableHead className="text-white font-black uppercase text-[10px] tracking-widest">INST #</TableHead>
                    <TableHead className="text-white font-black uppercase text-[10px] tracking-widest">AMOUNT</TableHead>
                    <TableHead className="text-white font-black uppercase text-[10px] tracking-widest">METHOD</TableHead>
                    <TableHead className="text-right text-white font-black uppercase text-[10px] tracking-widest px-8">ACTION</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {isPaymentsLoading ? (
                    <TableRow>
                      <TableCell colSpan={6} className="text-center py-20">
                        <Loader2 className="h-10 w-10 animate-spin mx-auto text-accent" />
                      </TableCell>
                    </TableRow>
                  ) : !payments || payments.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={6} className="text-center py-20 text-white/30 font-black uppercase tracking-widest">
                        Zero Transactions Recorded
                      </TableCell>
                    </TableRow>
                  ) : (
                    payments.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).map((p) => (
                      <TableRow key={p.id} className="border-white/5 hover:bg-white/5 transition-colors">
                        <TableCell className="font-mono text-[10px] font-black text-accent px-8">{p.id}</TableCell>
                        <TableCell className="font-bold text-white text-xs">{p.paymentDate}</TableCell>
                        <TableCell>
                          <Badge variant="outline" className="font-black border-white/20 text-[10px] text-white uppercase px-3"># {p.installmentNumber}</Badge>
                        </TableCell>
                        <TableCell className="font-black text-white text-base">{formatCurrency(p.amountPaid)}</TableCell>
                        <TableCell className="text-[10px] font-black text-white/70 uppercase tracking-widest">{p.paymentMethod}</TableCell>
                        <TableCell className="text-right px-8">
                          <Button variant="ghost" size="sm" asChild className="hover:bg-accent hover:text-accent-foreground font-black h-10 rounded-xl transition-all">
                             <Link href={`/customer/${customerId}/receipt/${p.id}`}><FileText className="h-4 w-4 mr-2" /> Receipt</Link>
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="info">
           <Card className="border-white/10 bg-secondary/30 shadow-2xl rounded-3xl overflow-hidden p-10">
              <div className="grid md:grid-cols-2 gap-16">
                <div className="space-y-10">
                  <div className="space-y-6">
                    <h3 className="text-xl font-black text-accent border-b border-white/5 pb-4 uppercase tracking-widest">Customer Profile</h3>
                    <div className="grid grid-cols-2 gap-y-6">
                      <span className="text-[10px] font-black text-white/40 uppercase tracking-widest">Full Name</span>
                      <span className="text-sm font-bold text-white uppercase">{customer.fullName}</span>
                      <span className="text-[10px] font-black text-white/40 uppercase tracking-widest">CNIC Number</span>
                      <span className="text-sm font-bold text-white">{customer.cnicNumber}</span>
                      <span className="text-[10px] font-black text-white/40 uppercase tracking-widest">Contact</span>
                      <span className="text-sm font-bold text-white">{customer.phoneNumber}</span>
                      <span className="text-[10px] font-black text-white/40 uppercase tracking-widest">Address</span>
                      <span className="text-sm font-bold text-white uppercase">{customer.address}</span>
                      <span className="text-[10px] font-black text-white/40 uppercase tracking-widest">Guarantor</span>
                      <span className="text-sm font-bold text-white uppercase">{customer.guarantorName}</span>
                      <span className="text-[10px] font-black text-white/40 uppercase tracking-widest">Guarantor CNIC</span>
                      <span className="text-sm font-bold text-white">{customer.guarantorCnic}</span>
                    </div>
                  </div>
                </div>
                <div className="space-y-10">
                   <div className="space-y-6">
                    <h3 className="text-xl font-black text-accent border-b border-white/5 pb-4 uppercase tracking-widest">Agreement Stats</h3>
                    <div className="grid grid-cols-2 gap-y-6">
                      <span className="text-[10px] font-black text-white/40 uppercase tracking-widest">Product Item</span>
                      <span className="text-sm font-bold text-white uppercase">{customer.itemName}</span>
                      <span className="text-[10px] font-black text-white/40 uppercase tracking-widest">Total Invoice</span>
                      <span className="text-sm font-bold text-white">{formatCurrency(customer.invoiceAmount)}</span>
                      <span className="text-[10px] font-black text-white/40 uppercase tracking-widest">Down Payment</span>
                      <span className="text-sm font-bold text-white">{formatCurrency(customer.downPayment)}</span>
                      <span className="text-[10px] font-black text-white/40 uppercase tracking-widest">Plan Duration</span>
                      <span className="text-sm font-bold text-white">{customer.installmentPlanMonths} Months</span>
                      <span className="text-[10px] font-black text-white/40 uppercase tracking-widest">Account Status</span>
                      <Badge variant={customer.status === 'Overdue' ? 'destructive' : 'default'} className="w-fit font-black text-[10px] tracking-widest uppercase px-4">{customer.status}</Badge>
                    </div>
                  </div>
                </div>
              </div>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
