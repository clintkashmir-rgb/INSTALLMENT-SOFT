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
  ShieldCheck,
  Calculator,
  Camera,
  Signature,
  Loader2
} from "lucide-react"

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
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { calculateInstallment, formatCurrency } from "@/lib/utils"
import { useToast } from "@/hooks/use-toast"
import { useFirestore, setDocumentNonBlocking } from "@/firebase"
import { doc } from "firebase/firestore"

const customerSchema = z.object({
  fullName: z.string().min(2, "Name is required"),
  cnicNumber: z.string().length(13, "CNIC must be 13 digits"),
  phoneNumber: z.string().min(10, "Phone is required"),
  address: z.string().min(5, "Address is required"),
  guarantorName: z.string().min(2, "Guarantor Name is required"),
  guarantorCnic: z.string().length(13, "Guarantor CNIC must be 13 digits"),
  itemName: z.string().min(2, "Item name is required"),
  invoiceAmount: z.coerce.number().min(1000),
  downPayment: z.coerce.number().min(0),
  installmentPlanMonths: z.coerce.number().min(1),
  installmentStartDate: z.string(),
  paymentDay: z.string(),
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
      paymentDay: "10",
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
    const customerId = `GZ-${Date.now().toString().slice(-6)}`
    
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
      setDocumentNonBlocking(customerRef, customerData, { merge: true })

      toast({
        title: "Success",
        description: `Account #${customerId} created.`,
      })
      
      router.push(`/customer/${customerId}`)
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Check internet and try again.",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="max-w-4xl mx-auto pb-24 px-1">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2">
          <UserPlus className="h-6 w-6 text-accent" />
          New Customer
        </h2>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <Card className="border-none bg-card shadow-lg">
            <CardHeader className="bg-white/5 py-4">
              <CardTitle className="text-white text-base flex items-center gap-2">
                <Info className="h-4 w-4 text-accent" />
                Personal Info
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4 grid gap-4 md:grid-cols-2">
              <FormField control={form.control} name="fullName" render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-white text-xs">Full Name</FormLabel>
                  <FormControl><Input className="bg-background border-white/10 h-12" {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
              <FormField control={form.control} name="cnicNumber" render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-white text-xs">CNIC (13 Digits)</FormLabel>
                  <FormControl><Input type="number" className="bg-background border-white/10 h-12" {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
              <FormField control={form.control} name="phoneNumber" render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-white text-xs">Phone</FormLabel>
                  <FormControl><Input className="bg-background border-white/10 h-12" {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
              <FormField control={form.control} name="address" render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-white text-xs">Address</FormLabel>
                  <FormControl><Input className="bg-background border-white/10 h-12" {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
            </CardContent>
          </Card>

          <Card className="border-none bg-card shadow-lg">
            <CardHeader className="bg-white/5 py-4">
              <CardTitle className="text-white text-base flex items-center gap-2">
                <CreditCard className="h-4 w-4 text-accent" />
                Plan Details
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4 space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <FormField control={form.control} name="itemName" render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-white text-xs">Item Name</FormLabel>
                    <FormControl><Input className="bg-background border-white/10 h-12" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
                <FormField control={form.control} name="invoiceAmount" render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-white text-xs">Total Amount</FormLabel>
                    <FormControl><Input type="number" className="bg-background border-white/10 h-12" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
              </div>

              <div className="bg-primary/10 p-4 rounded-xl border border-primary/20 text-center">
                <p className="text-[10px] text-slate-400 uppercase">Monthly Installment</p>
                <h4 className="text-2xl font-bold text-white">{formatCurrency(calculatedInstallment)}</h4>
              </div>

              <div className="grid gap-4 grid-cols-2">
                <FormField control={form.control} name="downPayment" render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-white text-xs">Advance</FormLabel>
                    <FormControl><Input type="number" className="bg-background border-white/10 h-12" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
                <FormField control={form.control} name="installmentPlanMonths" render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-white text-xs">Months</FormLabel>
                    <Select onValueChange={(val) => field.onChange(parseInt(val))} defaultValue={field.value.toString()}>
                      <FormControl><SelectTrigger className="h-12 bg-background border-white/10"><SelectValue /></SelectTrigger></FormControl>
                      <SelectContent>
                        <SelectItem value="3">3 M</SelectItem>
                        <SelectItem value="6">6 M</SelectItem>
                        <SelectItem value="12">12 M</SelectItem>
                      </SelectContent>
                    </Select>
                  </FormItem>
                )} />
              </div>
            </CardContent>
          </Card>

          <Button type="submit" className="w-full h-14 bg-accent text-accent-foreground font-bold text-lg rounded-xl" disabled={isSubmitting}>
            {isSubmitting ? <Loader2 className="animate-spin" /> : "Save Customer"}
          </Button>
        </form>
      </Form>
    </div>
  )
}