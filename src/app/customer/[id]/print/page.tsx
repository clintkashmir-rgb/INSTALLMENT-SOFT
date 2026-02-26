"use client"

import React, { useEffect } from "react"
import { useParams } from "next/navigation"
import { Building2, Phone, Mail, MapPin, Loader2 } from "lucide-react"
import { formatCurrency } from "@/lib/utils"
import { useDoc, useFirestore, useMemoFirebase } from "@/firebase"
import { doc } from "firebase/firestore"

export default function PrintAgreementPage() {
  const params = useParams()
  const customerId = params.id as string
  const firestore = useFirestore()

  const customerRef = useMemoFirebase(() => doc(firestore, "customerProfiles", customerId), [firestore, customerId])
  const { data: customer, isLoading } = useDoc(customerRef)

  if (isLoading) return <div className="flex h-screen items-center justify-center"><Loader2 className="animate-spin" /></div>
  if (!customer) return <div className="p-20 text-center">NOT FOUND</div>

  return (
    <div className="max-w-[21cm] mx-auto p-12 bg-white text-black min-h-[29.7cm] border shadow-2xl print:border-none print:shadow-none font-sans">
      {/* Header */}
      <div className="flex justify-between items-start border-b-4 border-primary pb-6 mb-8">
        <div className="flex gap-4 items-center">
          <div className="bg-primary p-3 rounded-2xl">
            <Building2 className="h-10 w-10 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-black text-primary tracking-tighter uppercase leading-none">GULZAR ALI CORPORATION</h1>
            <p className="text-[10px] font-black tracking-[0.3em] text-accent opacity-70 mt-1 uppercase">Premium Installment Management</p>
          </div>
        </div>
        <div className="text-right text-[10px] space-y-1 font-bold text-black uppercase">
          <p className="flex items-center justify-end gap-1"><Phone className="h-3 w-3" /> +92 300 1234567</p>
          <p className="flex items-center justify-end gap-1"><Mail className="h-3 w-3" /> info@gulzarali.com</p>
          <p className="flex items-center justify-end gap-1"><MapPin className="h-3 w-3" /> Main Market, Karachi</p>
        </div>
      </div>

      <div className="flex justify-between items-center mb-8 bg-slate-100 p-4 rounded-xl border border-slate-200">
        <h2 className="text-xl font-black uppercase tracking-widest text-primary">INSTALLMENT AGREEMENT</h2>
        <div className="text-right">
          <p className="text-[10px] font-black text-slate-500 uppercase">ACCOUNT ID</p>
          <p className="text-xl font-black font-mono text-black leading-none">{customer.id}</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-8 mb-8">
        <div className="space-y-6">
          <section>
            <h3 className="text-[10px] font-black text-primary border-b border-primary/20 mb-3 uppercase tracking-widest">CUSTOMER INFORMATION</h3>
            <div className="grid grid-cols-2 gap-y-2 text-xs text-black">
              <span className="font-bold uppercase opacity-60">Full Name:</span>
              <span className="font-black">{customer.fullName}</span>
              <span className="font-bold uppercase opacity-60">CNIC Number:</span>
              <span className="font-black">{customer.cnicNumber}</span>
              <span className="font-bold uppercase opacity-60">Phone Number:</span>
              <span className="font-black">{customer.phoneNumber}</span>
              <span className="font-bold uppercase opacity-60">Home Address:</span>
              <span className="font-bold">{customer.address}</span>
            </div>
          </section>

          <section>
            <h3 className="text-[10px] font-black text-primary border-b border-primary/20 mb-3 uppercase tracking-widest">GUARANTOR INFORMATION</h3>
            <div className="grid grid-cols-2 gap-y-2 text-xs text-black">
              <span className="font-bold uppercase opacity-60">Full Name:</span>
              <span className="font-black">{customer.guarantorName}</span>
              <span className="font-bold uppercase opacity-60">CNIC Number:</span>
              <span className="font-black">{customer.guarantorCnic}</span>
            </div>
          </section>
        </div>

        <div className="flex flex-col items-center">
          <div className="w-44 h-52 border-2 border-dashed border-slate-300 rounded-2xl flex items-center justify-center bg-slate-50 text-slate-400 text-[9px] text-center p-6 font-bold uppercase tracking-widest">
            AFFIX PASSPORT PHOTO HERE
          </div>
          <p className="text-[8px] text-slate-400 mt-2 font-black italic">ORIGINAL PHOTO MANDATORY FOR VERIFICATION</p>
        </div>
      </div>

      <section className="mb-8">
        <h3 className="text-[10px] font-black text-primary border-b border-primary/20 mb-3 uppercase tracking-widest">PLAN & PRODUCT DETAILS</h3>
        <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200 grid grid-cols-2 md:grid-cols-4 gap-6 text-black">
          <div className="space-y-1">
            <p className="text-[9px] text-slate-500 font-black uppercase tracking-tighter">Product Item</p>
            <p className="text-xs font-black uppercase">{customer.itemName}</p>
          </div>
          <div className="space-y-1">
            <p className="text-[9px] text-slate-500 font-black uppercase tracking-tighter">Invoice Price</p>
            <p className="text-xs font-black">{formatCurrency(customer.invoiceAmount)}</p>
          </div>
          <div className="space-y-1">
            <p className="text-[9px] text-slate-500 font-black uppercase tracking-tighter">Advance Paid</p>
            <p className="text-xs font-black">{formatCurrency(customer.downPayment)}</p>
          </div>
          <div className="space-y-1">
            <p className="text-[9px] text-slate-500 font-black uppercase tracking-tighter">Duration</p>
            <p className="text-xs font-black uppercase">{customer.installmentPlanMonths} Months</p>
          </div>
          <div className="space-y-1">
            <p className="text-[9px] text-slate-500 font-black uppercase tracking-tighter">Start Date</p>
            <p className="text-xs font-black">{customer.installmentStartDate}</p>
          </div>
          <div className="space-y-1">
            <p className="text-[9px] text-slate-500 font-black uppercase tracking-tighter">Monthly Pay</p>
            <p className="text-lg font-black text-primary leading-none">{formatCurrency(customer.monthlyInstallment)}</p>
          </div>
          <div className="space-y-1">
            <p className="text-[9px] text-slate-500 font-black uppercase tracking-tighter">Outstanding</p>
            <p className="text-xs font-black">{formatCurrency(customer.remainingBalance)}</p>
          </div>
        </div>
      </section>

      <section className="mb-12">
        <h3 className="text-[10px] font-black text-primary border-b border-primary/20 mb-3 uppercase tracking-widest">AGREEMENT TERMS</h3>
        <ol className="text-[9px] list-decimal pl-4 space-y-1 text-slate-600 font-bold">
          <li>The customer agrees to pay the monthly installment on or before the due date.</li>
          <li>Late payments (after 5 days) will attract a fixed penalty as per company policy.</li>
          <li>Ownership transfer occurs only after 100% payment clearance.</li>
          <li>The company reserves the right to repossess items after 2 consecutive missed payments.</li>
          <li>Any technical fault/maintenance is the responsibility of the customer during the tenure.</li>
        </ol>
      </section>

      <div className="grid grid-cols-3 gap-12 mt-20">
        <div className="text-center space-y-4">
          <div className="border-b-2 border-black h-12"></div>
          <p className="text-[10px] font-black uppercase text-black">Customer Signature</p>
        </div>
        <div className="text-center space-y-4">
          <div className="border-b-2 border-black h-12"></div>
          <p className="text-[10px] font-black uppercase text-black">Guarantor Signature</p>
        </div>
        <div className="text-center space-y-4">
          <div className="border-b-2 border-black h-12"></div>
          <p className="text-[10px] font-black uppercase text-black">Authorized Official</p>
        </div>
      </div>

      <div className="mt-20 pt-6 border-t border-slate-100 text-[9px] text-center text-slate-400 font-black uppercase tracking-[0.4em]">
        © 2026 AAMIR ENGINEERING • SYSTEM V2.1.0
      </div>

      <div className="mt-8 no-print flex justify-center">
        <button 
          onClick={() => window.print()}
          className="bg-primary text-white px-10 py-4 rounded-2xl font-black text-lg shadow-2xl hover:scale-105 transition-transform"
        >
          PRINT AGREEMENT (A4)
        </button>
      </div>
    </div>
  )
}