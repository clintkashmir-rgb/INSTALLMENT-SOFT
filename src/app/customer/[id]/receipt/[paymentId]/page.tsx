"use client"

import React from "react"
import { useParams } from "next/navigation"
import { Building2, Phone, Mail, MapPin, CheckCircle2, Loader2 } from "lucide-react"
import { formatCurrency } from "@/lib/utils"
import { useDoc, useFirestore, useMemoFirebase } from "@/firebase"
import { doc } from "firebase/firestore"

export default function PaymentReceiptPage() {
  const params = useParams()
  const customerId = params.id as string
  const paymentId = params.paymentId as string
  const firestore = useFirestore()

  const customerRef = useMemoFirebase(() => doc(firestore, "customerProfiles", customerId), [firestore, customerId])
  const { data: customer, isLoading: isCustomerLoading } = useDoc(customerRef)

  const paymentRef = useMemoFirebase(() => doc(firestore, "customerProfiles", customerId, "installmentPayments", paymentId), [firestore, customerId, paymentId])
  const { data: payment, isLoading: isPaymentLoading } = useDoc(paymentRef)

  if (isCustomerLoading || isPaymentLoading) {
    return (
      <div className="flex h-screen items-center justify-center bg-white text-black">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    )
  }

  if (!customer || !payment) {
    return (
      <div className="p-10 text-center bg-white text-black">
        <h1 className="text-2xl font-bold">Receipt Not Found</h1>
      </div>
    )
  }

  return (
    <div className="max-w-[15cm] mx-auto p-10 bg-white text-black min-h-[20cm] border shadow-xl print:border-none print:shadow-none font-sans">
      {/* Header */}
      <div className="flex justify-between items-center border-b-2 border-primary pb-4 mb-6">
        <div className="flex gap-3 items-center">
          <div className="bg-primary p-2 rounded-xl">
            <Building2 className="h-6 w-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-black text-primary tracking-tighter uppercase">GULZAR ALI CORPORATION</h1>
            <p className="text-[8px] font-bold tracking-[0.2em] text-accent-foreground opacity-70">PREMIUM INSTALLMENT MANAGEMENT</p>
          </div>
        </div>
        <div className="text-right text-[8px] font-medium leading-tight text-black">
          <p>+92 300 1234567</p>
          <p>info@gulzarali.com</p>
          <p>Main Market, Shop #12, Karachi</p>
        </div>
      </div>

      <div className="text-center mb-6">
        <div className="inline-flex items-center gap-2 bg-green-50 px-4 py-2 rounded-full border border-green-200">
          <CheckCircle2 className="h-4 w-4 text-green-600" />
          <span className="text-sm font-bold text-green-700 uppercase tracking-widest">Payment Receipt</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6 text-sm text-black">
        <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
          <p className="text-[10px] text-slate-500 font-bold uppercase mb-1">Receipt Information</p>
          <div className="space-y-1">
            <p><span className="font-semibold">Receipt No:</span> <span className="font-mono text-primary font-bold">{payment.id}</span></p>
            <p><span className="font-semibold">Date:</span> {payment.paymentDate}</p>
            <p><span className="font-semibold">Installment #:</span> {payment.installmentNumber}</p>
          </div>
        </div>
        <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
          <p className="text-[10px] text-slate-500 font-bold uppercase mb-1">Customer Information</p>
          <div className="space-y-1">
            <p><span className="font-semibold">Name:</span> {customer.fullName}</p>
            <p><span className="font-semibold">ID:</span> {customer.id}</p>
            <p><span className="font-semibold">Item:</span> {customer.itemName}</p>
          </div>
        </div>
      </div>

      <div className="border rounded-lg overflow-hidden mb-6 text-black">
        <table className="w-full text-sm">
          <thead className="bg-slate-100 border-b">
            <tr>
              <th className="px-4 py-2 text-left font-bold text-slate-700">Description</th>
              <th className="px-4 py-2 text-right font-bold text-slate-700">Amount</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b">
              <td className="px-4 py-4">Installment Payment for {customer.itemName}</td>
              <td className="px-4 py-4 text-right font-bold">{formatCurrency(payment.amountPaid)}</td>
            </tr>
            <tr className="bg-slate-50/50">
              <td className="px-4 py-3 text-right text-slate-500 font-medium">Payment Method</td>
              <td className="px-4 py-3 text-right font-semibold">{payment.paymentMethod}</td>
            </tr>
            <tr className="bg-primary text-white">
              <td className="px-4 py-3 text-right font-bold uppercase text-[10px]">Total Received</td>
              <td className="px-4 py-3 text-right text-lg font-black">{formatCurrency(payment.amountPaid)}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 mb-8 text-black">
        <div className="flex justify-between items-center text-xs">
          <div>
            <p className="text-slate-500 font-bold uppercase mb-1">Remaining Balance</p>
            <p className="text-lg font-black text-slate-900">{formatCurrency(customer.remainingBalance)}</p>
          </div>
          <div className="text-right">
            <p className="text-slate-500 font-bold uppercase mb-1">Status</p>
            <p className={`font-bold uppercase ${customer.remainingBalance <= 0 ? 'text-green-600' : 'text-primary'}`}>
              {customer.remainingBalance <= 0 ? 'Completed' : 'Active'}
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-12 mt-12 mb-10 text-black">
        <div className="text-center">
          <div className="border-b border-black h-10 mb-2"></div>
          <p className="text-[10px] font-bold uppercase">Customer Signature</p>
        </div>
        <div className="text-center">
          <div className="border-b border-black h-10 mb-2"></div>
          <p className="text-[10px] font-bold uppercase">Authorized Stamp</p>
        </div>
      </div>

      <div className="pt-4 border-t border-slate-100 text-[8px] text-center text-slate-400 font-medium space-y-1">
        <p>This is a computer generated payment receipt and does not require a physical signature for validity.</p>
        <p>© 2026 AAMIR ENGINEERING • SYSTEM V2.1.0</p>
      </div>

      <div className="mt-8 no-print flex justify-center">
        <button 
          onClick={() => window.print()}
          className="bg-primary text-white px-6 py-2 rounded-full text-sm font-bold shadow-lg hover:shadow-xl transition-all"
        >
          Print Receipt
        </button>
      </div>
    </div>
  )
}
