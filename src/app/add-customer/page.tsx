"use client"

import React, { useState, useEffect } from "react"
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
  Signature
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
import { Separator } from "@/components/ui/separator"
import { calculateInstallment, formatCurrency } from "@/lib/utils"
import { useToast } from "@/hooks/use-toast"

const customerSchema = z.object({
  fullName: z.string().min(2, "Name is required"),
  cnic: z.string().length(13, "CNIC must be 13 digits"),
  phone: z.string().min(10, "Phone is required"),
  address: z.string().min(5, "Address is required"),
  guarantorName: z.string().min(2, "Guarantor Name is required"),
  guarantorCnic: z.string().length(13, "Guarantor CNIC must be 13 digits"),
  itemName: z.string().min(2, "Item name is required"),
  invoiceAmount: z.coerce.number().min(1000),
  downPayment: z.coerce.number().min(0),
  installmentPlan: z.coerce.string(),
  startDate: z.string(),
  dueDate: z.coerce.string(),
})

export default function AddCustomerPage() {
  const { toast } = useToast()
  const [calculatedInstallment, setCalculatedInstallment] = useState(0)

  const form = useForm<z.infer<typeof customerSchema>>({
    resolver: zodResolver(customerSchema),
    defaultValues: {
      fullName: "",
      cnic: "",
      phone: "",
      address: "",
      guarantorName: "",
      guarantorCnic: "",
      itemName: "",
      invoiceAmount: 0,
      downPayment: 0,
      installmentPlan: "6",
      startDate: new Date().toISOString().split('T')[0],
      dueDate: "10",
    },
  })

  const { watch } = form
  const invoiceAmount = watch("invoiceAmount")
  const downPayment = watch("downPayment")
  const plan = watch("installmentPlan")

  useEffect(() => {
    const amount = calculateInstallment(invoiceAmount, downPayment, parseInt(plan))
    setCalculatedInstallment(amount)
  }, [invoiceAmount, downPayment, plan])

  function onSubmit(values: z.infer<typeof customerSchema>) {
    console.log(values)
    toast({
      title: "Customer Added Successfully",
      description: "Account #GZ-1082 has been created.",
    })
    form.reset()
  }

  return (
    <div className="max-w-4xl mx-auto pb-20">
      <div className="mb-8">
        <h2 className="text-3xl font-headline font-bold text-white tracking-tight flex items-center gap-3">
          <UserPlus className="h-8 w-8 text-accent" />
          Customer Onboarding
        </h2>
        <p className="text-muted-foreground mt-2">Open a new installment account for a customer.</p>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          <Card className="border-none shadow-xl">
            <CardHeader className="border-b bg-slate-50/50">
              <CardTitle className="text-primary flex items-center gap-2">
                <Info className="h-5 w-5" />
                Basic Information
              </CardTitle>
              <CardDescription>Customer personal details and identification.</CardDescription>
            </CardHeader>
            <CardContent className="p-6 grid gap-6 md:grid-cols-2">
              <FormField
                control={form.control}
                name="fullName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Full Name</FormLabel>
                    <FormControl>
                      <Input placeholder="Muhammad Ali" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="cnic"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>CNIC Number</FormLabel>
                    <FormControl>
                      <Input placeholder="42101xxxxxxxx" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="phone"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Phone Number</FormLabel>
                    <FormControl>
                      <Input placeholder="03001234567" {...field} />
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
                    <FormLabel>Home Address</FormLabel>
                    <FormControl>
                      <Input placeholder="House #, Street, Area, City" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
          </Card>

          <Card className="border-none shadow-xl">
            <CardHeader className="border-b bg-slate-50/50">
              <CardTitle className="text-primary flex items-center gap-2">
                <ShieldCheck className="h-5 w-5" />
                Guarantor Details
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 grid gap-6 md:grid-cols-2">
              <FormField
                control={form.control}
                name="guarantorName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Guarantor Full Name</FormLabel>
                    <FormControl>
                      <Input placeholder="Ahmad Khan" {...field} />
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
                    <FormLabel>Guarantor CNIC</FormLabel>
                    <FormControl>
                      <Input placeholder="42101xxxxxxxx" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
          </Card>

          <Card className="border-none shadow-xl">
            <CardHeader className="border-b bg-slate-50/50">
              <CardTitle className="text-primary flex items-center gap-2">
                <CreditCard className="h-5 w-5" />
                Installment Plan
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-6">
              <div className="grid gap-6 md:grid-cols-2">
                <FormField
                  control={form.control}
                  name="itemName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Item Name</FormLabel>
                      <FormControl>
                        <Input placeholder="Haier Refrigerator 12cuft" {...field} />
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
                      <FormLabel>Invoice Amount (Rs.)</FormLabel>
                      <FormControl>
                        <Input type="number" placeholder="85000" {...field} />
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
                      <FormLabel>Down Payment (Rs.)</FormLabel>
                      <FormControl>
                        <Input type="number" placeholder="15000" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="installmentPlan"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Plan Duration</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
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

              <div className="bg-primary/5 rounded-2xl p-6 border border-primary/10">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="bg-accent p-2 rounded-xl">
                      <Calculator className="h-6 w-6 text-accent-foreground" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Estimated Monthly Payment</p>
                      <h4 className="text-3xl font-bold text-primary">{formatCurrency(calculatedInstallment)}</h4>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-muted-foreground">Remaining Balance</p>
                    <p className="text-xl font-semibold text-primary">{formatCurrency(invoiceAmount - downPayment)}</p>
                  </div>
                </div>
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                <FormField
                  control={form.control}
                  name="startDate"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Start Date</FormLabel>
                      <FormControl>
                        <Input type="date" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="dueDate"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Payment Day (Every Month)</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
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

          <Card className="border-none shadow-xl">
            <CardHeader className="border-b bg-slate-50/50">
              <CardTitle className="text-primary flex items-center gap-2">
                <Camera className="h-5 w-5" />
                Documentation
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 grid gap-6 md:grid-cols-2">
               <div className="space-y-4">
                <FormLabel>Passport Photo Upload</FormLabel>
                <div className="aspect-square w-40 border-2 border-dashed border-slate-200 rounded-2xl flex flex-col items-center justify-center bg-slate-50 hover:bg-slate-100 cursor-pointer transition-colors">
                  <Camera className="h-8 w-8 text-slate-400 mb-2" />
                  <span className="text-[10px] text-slate-500 font-medium">Click to Upload</span>
                </div>
              </div>
              <div className="space-y-4">
                <FormLabel>Signature Capture</FormLabel>
                <div className="h-40 border-2 border-dashed border-slate-200 rounded-2xl flex flex-col items-center justify-center bg-slate-50">
                  <Signature className="h-8 w-8 text-slate-400 mb-2" />
                  <span className="text-[10px] text-slate-500 font-medium italic">Digital Signature Area</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="flex justify-end gap-4">
            <Button variant="outline" type="button" size="lg">Cancel</Button>
            <Button type="submit" size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 px-12">
              Create Account
            </Button>
          </div>
        </form>
      </Form>
    </div>
  )
}