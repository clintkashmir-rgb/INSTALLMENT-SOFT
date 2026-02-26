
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
  Calendar, 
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
  FormDescription,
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
import { useFirestore, addDocumentNonBlocking, setDocumentNonBlocking } from "@/firebase"
import { doc, collection, serverTimestamp } from "firebase/firestore"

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
      nextDueDate: values.installmentStartDate, // Initially set to start date or calculated next month
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }

    try {
      const customerRef = doc(firestore, "customerProfiles", customerId)
      setDocumentNonBlocking(customerRef, customerData, { merge: true })

      toast({
        title: "Customer Added Successfully",
        description: `Account #${customerId} has been created for ${values.fullName}.`,
      })
      
      router.push(`/customer/${customerId}`)
    } catch (error: any) {
      console.error(error)
      toast({
        variant: "destructive",
        title: "Error",
        description: "Could not create account. Check your permissions.",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="max-w-4xl mx-auto pb-20 px-2 md:px-0">
      <div className="mb-8">
        <h2 className="text-2xl md:text-3xl font-headline font-bold text-white tracking-tight flex items-center gap-3">
          <UserPlus className="h-6 w-6 md:h-8 md:w-8 text-accent" />
          Customer Onboarding
        </h2>
        <p className="text-muted-foreground mt-2 text-sm md:text-base">Open a new installment account for a customer.</p>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 md:space-y-8">
          <Card className="border-none shadow-xl bg-card/50 backdrop-blur-sm">
            <CardHeader className="border-b border-white/5 bg-white/5">
              <CardTitle className="text-white text-lg flex items-center gap-2">
                <Info className="h-5 w-5 text-accent" />
                Basic Information
              </CardTitle>
              <CardDescription className="text-slate-400">Customer personal details and identification.</CardDescription>
            </CardHeader>
            <CardContent className="p-4 md:p-6 grid gap-4 md:gap-6 md:grid-cols-2">
              <FormField
                control={form.control}
                name="fullName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-white">Full Name</FormLabel>
                    <FormControl>
                      <Input placeholder="Muhammad Ali" className="bg-background/50 border-white/10 text-white text-base" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="cnicNumber"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-white">CNIC Number (13 digits)</FormLabel>
                    <FormControl>
                      <Input placeholder="42101xxxxxxxx" className="bg-background/50 border-white/10 text-white text-base" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="phoneNumber"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-white">Phone Number</FormLabel>
                    <FormControl>
                      <Input placeholder="03001234567" className="bg-background/50 border-white/10 text-white text-base" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="address"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-white">Home Address</FormLabel>
                    <FormControl>
                      <Input placeholder="House #, Street, Area, City" className="bg-background/50 border-white/10 text-white text-base" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
          </Card>

          <Card className="border-none shadow-xl bg-card/50 backdrop-blur-sm">
            <CardHeader className="border-b border-white/5 bg-white/5">
              <CardTitle className="text-white text-lg flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 text-accent" />
                Guarantor Details
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4 md:p-6 grid gap-4 md:gap-6 md:grid-cols-2">
              <FormField
                control={form.control}
                name="guarantorName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-white">Guarantor Full Name</FormLabel>
                    <FormControl>
                      <Input placeholder="Ahmad Khan" className="bg-background/50 border-white/10 text-white text-base" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="guarantorCnic"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-white">Guarantor CNIC</FormLabel>
                    <FormControl>
                      <Input placeholder="42101xxxxxxxx" className="bg-background/50 border-white/10 text-white text-base" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
          </Card>

          <Card className="border-none shadow-xl bg-card/50 backdrop-blur-sm">
            <CardHeader className="border-b border-white/5 bg-white/5">
              <CardTitle className="text-white text-lg flex items-center gap-2">
                <CreditCard className="h-5 w-5 text-accent" />
                Installment Plan
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4 md:p-6 space-y-6">
              <div className="grid gap-4 md:gap-6 md:grid-cols-2">
                <FormField
                  control={form.control}
                  name="itemName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-white">Item Name</FormLabel>
                      <FormControl>
                        <Input placeholder="Haier Refrigerator 12cuft" className="bg-background/50 border-white/10 text-white text-base" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="invoiceAmount"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-white">Invoice Amount (Rs.)</FormLabel>
                      <FormControl>
                        <Input type="number" placeholder="85000" className="bg-background/50 border-white/10 text-white text-base" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="downPayment"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-white">Down Payment (Rs.)</FormLabel>
                      <FormControl>
                        <Input type="number" placeholder="15000" className="bg-background/50 border-white/10 text-white text-base" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="installmentPlanMonths"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-white">Plan Duration</FormLabel>
                      <Select onValueChange={(val) => field.onChange(parseInt(val))} defaultValue={field.value.toString()}>
                        <FormControl>
                          <SelectTrigger className="bg-background/50 border-white/10 text-white h-12">
                            <SelectValue placeholder="Select plan" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="3">3 Months</SelectItem>
                          <SelectItem value="6">6 Months</SelectItem>
                          <SelectItem value="9">9 Months</SelectItem>
                          <SelectItem value="12">12 Months</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <div className="bg-primary/10 rounded-2xl p-4 md:p-6 border border-primary/20">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="bg-accent p-2 md:p-3 rounded-xl">
                      <Calculator className="h-6 w-6 text-accent-foreground" />
                    </div>
                    <div>
                      <p className="text-[10px] md:text-sm font-medium text-slate-400 uppercase tracking-wider">Monthly Payment</p>
                      <h4 className="text-2xl md:text-3xl font-bold text-white">{formatCurrency(calculatedInstallment)}</h4>
                    </div>
                  </div>
                  <div className="md:text-right border-t md:border-t-0 border-white/5 pt-4 md:pt-0">
                    <p className="text-[10px] md:text-sm text-slate-400 uppercase">Remaining Balance</p>
                    <p className="text-lg md:text-xl font-semibold text-white">{formatCurrency(invoiceAmount - downPayment)}</p>
                  </div>
                </div>
              </div>

              <div className="grid gap-4 md:gap-6 md:grid-cols-2">
                <FormField
                  control={form.control}
                  name="installmentStartDate"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-white">Start Date</FormLabel>
                      <FormControl>
                        <Input type="date" className="bg-background/50 border-white/10 text-white h-12" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="paymentDay"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-white">Payment Day (Every Month)</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger className="bg-background/50 border-white/10 text-white h-12">
                            <SelectValue placeholder="Select day" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {[1, 5, 10, 15, 20, 25].map(day => (
                            <SelectItem key={day} value={day.toString()}>{day}th of month</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </CardContent>
          </Card>

          <Card className="border-none shadow-xl bg-card/50 backdrop-blur-sm">
            <CardHeader className="border-b border-white/5 bg-white/5">
              <CardTitle className="text-white text-lg flex items-center gap-2">
                <Camera className="h-5 w-5 text-accent" />
                Documentation
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4 md:p-6 grid gap-6 md:grid-cols-2">
               <div className="space-y-4">
                <FormLabel className="text-white">Passport Photo Upload</FormLabel>
                <div className="aspect-square w-full max-w-[160px] border-2 border-dashed border-white/10 rounded-2xl flex flex-col items-center justify-center bg-white/5 hover:bg-white/10 cursor-pointer transition-colors">
                  <Camera className="h-8 w-8 text-slate-500 mb-2" />
                  <span className="text-[10px] text-slate-400 font-medium">Click to Upload</span>
                </div>
              </div>
              <div className="space-y-4">
                <FormLabel className="text-white">Signature Capture</FormLabel>
                <div className="h-[160px] w-full border-2 border-dashed border-white/10 rounded-2xl flex flex-col items-center justify-center bg-white/5">
                  <Signature className="h-8 w-8 text-slate-500 mb-2" />
                  <span className="text-[10px] text-slate-400 font-medium italic">Digital Signature Area</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="flex flex-col-reverse md:flex-row justify-end gap-4">
            <Button variant="outline" type="button" size="lg" className="border-white/10 text-white h-14" onClick={() => router.back()}>Cancel</Button>
            <Button type="submit" size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 h-14 md:px-12 font-bold" disabled={isSubmitting}>
              {isSubmitting ? <><Loader2 className="h-5 w-5 animate-spin mr-2" /> Saving...</> : "Create Account"}
            </Button>
          </div>
        </form>
      </Form>
    </div>
  )
}
