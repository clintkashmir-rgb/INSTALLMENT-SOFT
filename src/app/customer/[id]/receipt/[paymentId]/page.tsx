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
        <Loader2 className="h-10 w-10 animate-spin text-primary" />
      </div>
    )
  }

  if (!customer || !payment) {
    return (
      <div className="p-20 text-center bg-white text-black font-black">
        <h1 className="text-2xl">RECEIPT NOT FOUND</h1>
      </div>
    )
  }

  return (
    <div className="max-w-[15cm] mx-auto p-10 bg-white text-black min-h-[20cm] border shadow-2xl print:border-none print:shadow-none font-sans">
      {/* Header */}
      <div className="flex justify-between items-center border-b-2 border-primary pb-5 mb-8">
        <div className="flex gap-4 items-center">
          <div className="bg-primary p-2 rounded-xl">
            <Building2 className="h-8 w-8 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-black text-primary tracking-tighter uppercase leading-none">GULZAR ALI CORPORATION</h1>
            <p className="text-[8px] font-black tracking-[0.2em] text-accent opacity-70 mt-1 uppercase">Installment Management</p>
          </div>
        </div>
        <div className="text-right text-[8px] font-black uppercase leading-tight text-black">
          <p>+92 300 1234567</p>
          <p>Karachi, Pakistan</p>
        </div>
      </div>

      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 bg-green-50 px-6 py-3 rounded-full border border-green-200 shadow-sm">
          <CheckCircle2 className="h-5 w-5 text-green-600" />
          <span className="text-sm font-black text-green-700 uppercase tracking-widest">OFFICIAL PAYMENT RECEIPT</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6 mb-8 text-xs text-black">
        <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
          <p className="text-[9px] text-slate-500 font-black uppercase mb-2 tracking-widest">Receipt Info</p>
          <div className="space-y-1">
            <p><span className="font-bold uppercase opacity-60">No:</span> <span className="font-black text-primary font-mono">{payment.id}</span></p>
            <p><span className="font-bold uppercase opacity-60">Date:</span> <span className="font-black">{payment.paymentDate}</span></p>
            <p><span className="font-bold uppercase opacity-60">Inst #:</span> <span className="font-black"># {payment.installmentNumber}</span></p>
          </div>
        </div>
        <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
          <p className="text-[9px] text-slate-500 font-black uppercase mb-2 tracking-widest">Customer Info</p>
          <div className="space-y-1">
            <p><span className="font-bold uppercase opacity-60">Name:</span> <span className="font-black uppercase">{customer.fullName}</span></p>
            <p><span className="font-bold uppercase opacity-60">ID:</span> <span className="font-black font-mono">{customer.id}</span></p>
            <p><span className="font-bold uppercase opacity-60">Item:</span> <span className="font-black uppercase">{customer.itemName}</span></p>
          </div>
        </div>
      </div>

      <div className="border-2 border-slate-100 rounded-2xl overflow-hidden mb-8 text-black shadow-sm">
        <table className="w-full text-xs">
          <thead className="bg-slate-50 border-b-2 border-slate-100">
            <tr>
              <th className="px-6 py-4 text-left font-black text-slate-700 uppercase tracking-widest">Description</th>
              <th className="px-6 py-4 text-right font-black text-slate-700 uppercase tracking-widest">Amount</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-slate-100">
              <td className="px-6 py-6 font-bold uppercase">Installment Payment for {customer.itemName}</td>
              <td className="px-6 py-6 text-right font-black text-lg">{formatCurrency(payment.amountPaid)}</td>
            </tr>
            <tr className="bg-slate-50/50">
              <td className="px-6 py-4 text-right text-slate-500 font-black uppercase tracking-tighter">Method</td>
              <td className="px-6 py-4 text-right font-black uppercase">{payment.paymentMethod}</td>
            </tr>
            <tr className="bg-primary text-white">
              <td className="px-6 py-4 text-right font-black uppercase text-[10px] tracking-widest">Total Received</td>
              <td className="px-6 py-4 text-right text-2xl font-black">{formatCurrency(payment.amountPaid)}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="bg-slate-50 p-6 rounded-2xl border-2 border-slate-100 mb-10 text-black">
        <div className="flex justify-between items-center">
          <div>
            <p className="text-slate-500 font-black uppercase mb-1 text-[9px] tracking-widest">Outstanding Balance</p>
            <p className="text-xl font-black text-slate-900 leading-none">{formatCurrency(customer.remainingBalance)}</p>
          </div>
          <div className="text-right">
            <p className="text-slate-500 font-black uppercase mb-1 text-[9px] tracking-widest">Current Status</p>
            <p className={`font-black uppercase text-lg leading-none ${customer.remainingBalance <= 0 ? 'text-green-600' : 'text-primary'}`}>
              {customer.remainingBalance <= 0 ? 'COMPLETED' : 'ACTIVE'}
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-16 mt-16 mb-12 text-black">
        <div className="text-center">
          <div className="border-b-2 border-black h-12 mb-3"></div>
          <p className="text-[10px] font-black uppercase tracking-widest">Customer Sign</p>
        </div>
        <div className="text-center">
          <div className="border-b-2 border-black h-12 mb-3"></div>
          <p className="text-[10px] font-black uppercase tracking-widest">Authorized Stamp</p>
        </div>
      </div>

      <div className="pt-6 border-t border-slate-100 text-[8px] text-center text-slate-400 font-black space-y-2 uppercase tracking-[0.3em]">
        <p>Computer generated document. No physical signature required for validity.</p>
        <p>© 2026 AAMIR ENGINEERING • SYSTEM V2.1.0</p>
      </div>

      <div className="mt-8 no-print flex justify-center">
        <button 
          onClick={() => window.print()}
          className="bg-primary text-white px-10 py-3 rounded-2xl text-sm font-black shadow-2xl hover:scale-105 transition-transform"
        >
          PRINT RECEIPT
        </button>
      </div>
    </div>
  )
}