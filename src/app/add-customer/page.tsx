"use client"

import React, { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { 
  UserPlus, 
  Info, 
  CreditCard, 
  Loader2,
  ChevronLeft,
  CheckCircle2
} from "lucide-react"
import Link from "next/link"

import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { calculateInstallment, formatCurrency } from "@/lib/utils"
import { useToast } from "@/hooks/use-toast"
import { useFirestore, setDocumentNonBlocking } from "@/firebase"
import { doc } from "firebase/firestore"

const customerSchema = z.object({
  fullName: z.string().min(2, "Full Name is required"),
  cnicNumber: z.string().length(13, "CNIC must be 13 digits (No dashes)"),
  phoneNumber: z.string().min(10, "Valid phone number is required"),
  address: z.string().min(5, "Full address is required"),
  guarantorName: z.string().min(2, "Guarantor Name is required"),
  guarantorCnic: z.string().length(13, "Guarantor CNIC must be 13 digits"),
  itemName: z.string().min(2, "Item name is required"),
  invoiceAmount: z.coerce.number().min(1000),
  downPayment: z.coerce.number().min(0),
  installmentPlanMonths: z.coerce.number().min(1),
  installmentStartDate: z.string(),
})

export default function AddCustomerPage() {
  const { toast } = useToast()
  const router = useRouter()
  const firestore = useFirestore()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [calculatedInstallment, setCalculatedInstallment] = useState(0)

  const form = useForm<z.infer<typeof customerSchema>>({
    resolver: zodResolver(customerSchema),
    defaultValues: {
      fullName: "",
      cnicNumber: "",
      phoneNumber: "",
      address: "",
      guarantorName: "",
      guarantorCnic: "",
      itemName: "",
      invoiceAmount: 0,
      downPayment: 0,
      installmentPlanMonths: 6,
      installmentStartDate: new Date().toISOString().split('T')[0],
    },
  })

  const { watch } = form
  const invoiceAmount = watch("invoiceAmount")
  const downPayment = watch("downPayment")
  const planMonths = watch("installmentPlanMonths")

  useEffect(() => {
    const amount = calculateInstallment(invoiceAmount, downPayment, planMonths)
    setCalculatedInstallment(amount)
  }, [invoiceAmount, downPayment, planMonths])

  async function onSubmit(values: z.infer<typeof customerSchema>) {
    setIsSubmitting(true)
    const customerId = `GZ-${Math.floor(100000 + Math.random() * 900000)}`
    
    const customerData = {
      id: customerId,
      ...values,
      monthlyInstallment: calculatedInstallment,
      remainingBalance: values.invoiceAmount - values.downPayment,
      status: "Active",
      nextDueDate: values.installmentStartDate,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }

    try {
      const customerRef = doc(firestore, "customerProfiles", customerId)
      // Using the non-blocking utility provided in index.ts
      setDocumentNonBlocking(customerRef, customerData, { merge: true })

      toast({
        title: "REGISTRATION SUCCESSFUL",
        description: `Customer account #${customerId} created. Redirecting...`,
      })
      
      // Navigate to the newly created customer page
      setTimeout(() => {
        router.push(`/customer/${customerId}`)
      }, 1000)

    } catch (error: any) {
      console.error("Submission Error:", error)
      toast({
        variant: "destructive",
        title: "ERROR",
        description: "Submission failed. Please check permissions.",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="max-w-4xl mx-auto pb-32 space-y-8 animate-in fade-in duration-500">
      <div className="flex items-center gap-4 no-print">
        <Button variant="ghost" size="icon" asChild className="hover:bg-white/5">
          <Link href="/dashboard"><ChevronLeft className="h-6 w-6 text-accent" /></Link>
        </Button>
        <div>
          <h2 className="text-3xl font-black text-white tracking-tighter flex items-center gap-3 uppercase">
            <UserPlus className="h-8 w-8 text-accent" />
            Registration
          </h2>
          <p className="text-white/50 text-[10px] font-black uppercase tracking-[0.2em]">New Installment Agreement</p>
        </div>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            <Card className="border-white/10 bg-secondary/30 shadow-2xl rounded-3xl overflow-hidden">
              <CardHeader className="bg-white/5 py-4 px-6 border-b border-white/5">
                <CardTitle className="text-white text-xs font-black flex items-center gap-2 uppercase tracking-widest">
                  <Info className="h-4 w-4 text-accent" />
                  PERSONAL INFORMATION
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-4">
                <FormField control={form.control} name="fullName" render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-white/60 text-[10px] font-black uppercase tracking-widest">Full Name</FormLabel>
                    <FormControl><Input className="h-12 text-base font-bold bg-background border-white/10 text-white" placeholder="Muhammad Ahmed" {...field} /></FormControl>
                    <FormMessage className="text-[10px] text-red-400 font-bold" />
                  </FormItem>
                )} />
                <FormField control={form.control} name="cnicNumber" render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-white/60 text-[10px] font-black uppercase tracking-widest">CNIC (13 Digits)</FormLabel>
                    <FormControl><Input type="number" className="h-12 text-base font-bold bg-background border-white/10 text-white" placeholder="4210112345671" {...field} /></FormControl>
                    <FormMessage className="text-[10px] text-red-400 font-bold" />
                  </FormItem>
                )} />
                <FormField control={form.control} name="phoneNumber" render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-white/60 text-[10px] font-black uppercase tracking-widest">Phone Number</FormLabel>
                    <FormControl><Input className="h-12 text-base font-bold bg-background border-white/10 text-white" placeholder="03001234567" {...field} /></FormControl>
                    <FormMessage className="text-[10px] text-red-400 font-bold" />
                  </FormItem>
                )} />
                <FormField control={form.control} name="address" render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-white/60 text-[10px] font-black uppercase tracking-widest">Full Address</FormLabel>
                    <FormControl><Input className="h-12 text-base font-bold bg-background border-white/10 text-white" {...field} /></FormControl>
                    <FormMessage className="text-[10px] text-red-400 font-bold" />
                  </FormItem>
                )} />
              </CardContent>
            </Card>

            <Card className="border-white/10 bg-secondary/30 shadow-2xl rounded-3xl overflow-hidden">
              <CardHeader className="bg-white/5 py-4 px-6 border-b border-white/5">
                <CardTitle className="text-white text-xs font-black flex items-center gap-2 uppercase tracking-widest">
                  <CreditCard className="h-4 w-4 text-accent" />
                  AGREEMENT DETAILS
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-4">
                <FormField control={form.control} name="itemName" render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-white/60 text-[10px] font-black uppercase tracking-widest">Item / Product Name</FormLabel>
                    <FormControl><Input className="h-12 text-base font-bold bg-background border-white/10 text-white" placeholder="Samsung LED 43" {...field} /></FormControl>
                    <FormMessage className="text-[10px] text-red-400 font-bold" />
                  </FormItem>
                )} />
                <div className="grid grid-cols-2 gap-4">
                  <FormField control={form.control} name="invoiceAmount" render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-white/60 text-[10px] font-black uppercase tracking-widest">Invoice Price</FormLabel>
                      <FormControl><Input type="number" className="h-12 text-base font-bold bg-background border-white/10 text-white" {...field} /></FormControl>
                    </FormItem>
                  )} />
                  <FormField control={form.control} name="downPayment" render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-white/60 text-[10px] font-black uppercase tracking-widest">Advance Pay</FormLabel>
                      <FormControl><Input type="number" className="h-12 text-base font-bold bg-background border-white/10 text-white" {...field} /></FormControl>
                    </FormItem>
                  )} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <FormField control={form.control} name="installmentPlanMonths" render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-white/60 text-[10px] font-black uppercase tracking-widest">Duration</FormLabel>
                      <Select onValueChange={(val) => field.onChange(parseInt(val))} defaultValue={field.value.toString()}>
                        <FormControl><SelectTrigger className="h-12 bg-background border-white/10 font-bold text-white"><SelectValue /></SelectTrigger></FormControl>
                        <SelectContent className="bg-secondary border-white/10 text-white">
                          <SelectItem value="3">3 Months</SelectItem>
                          <SelectItem value="6">6 Months</SelectItem>
                          <SelectItem value="9">9 Months</SelectItem>
                          <SelectItem value="12">12 Months</SelectItem>
                          <SelectItem value="18">18 Months</SelectItem>
                        </SelectContent>
                      </Select>
                    </FormItem>
                  )} />
                   <FormField control={form.control} name="installmentStartDate" render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-white/60 text-[10px] font-black uppercase tracking-widest">Start Date</FormLabel>
                      <FormControl><Input type="date" className="h-12 text-base font-bold bg-background border-white/10 text-white" {...field} /></FormControl>
                    </FormItem>
                  )} />
                </div>
                <div className="bg-accent/10 p-4 rounded-2xl border border-accent/30 text-center">
                  <p className="text-[10px] font-black text-accent uppercase tracking-widest mb-1">Monthly Installment</p>
                  <h4 className="text-3xl font-black text-white">{formatCurrency(calculatedInstallment)}</h4>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card className="border-white/10 bg-secondary/30 shadow-2xl rounded-3xl overflow-hidden">
            <CardHeader className="bg-white/5 py-4 px-6 border-b border-white/5">
              <CardTitle className="text-white text-xs font-black flex items-center gap-2 uppercase tracking-widest">
                GUARANTOR INFORMATION
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 grid gap-4 md:grid-cols-2">
              <FormField control={form.control} name="guarantorName" render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-white/60 text-[10px] font-black uppercase tracking-widest">Guarantor Name</FormLabel>
                  <FormControl><Input className="h-12 text-base font-bold bg-background border-white/10 text-white" {...field} /></FormControl>
                  <FormMessage className="text-[10px] text-red-400 font-bold" />
                </FormItem>
              )} />
              <FormField control={form.control} name="guarantorCnic" render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-white/60 text-[10px] font-black uppercase tracking-widest">Guarantor CNIC</FormLabel>
                  <FormControl><Input type="number" className="h-12 text-base font-bold bg-background border-white/10 text-white" {...field} /></FormControl>
                  <FormMessage className="text-[10px] text-red-400 font-bold" />
                </FormItem>
              )} />
            </CardContent>
          </Card>

          <Button type="submit" className="w-full h-16 bg-accent text-accent-foreground font-black text-xl rounded-2xl shadow-xl hover:shadow-accent/40 transition-all uppercase tracking-widest" disabled={isSubmitting}>
            {isSubmitting ? <Loader2 className="animate-spin h-8 w-8" /> : "Save Agreement"}
          </Button>
        </form>
      </Form>
    </div>
  )
}
