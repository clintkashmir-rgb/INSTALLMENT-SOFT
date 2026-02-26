"use client"

import React, { useEffect } from "react"
import { Building2, Phone, Mail, MapPin } from "lucide-react"
import { formatCurrency } from "@/lib/utils"

export default function PrintAgreementPage({ params }: { params: { id: string } }) {
  const customer = {
    id: params.id || "GZ-1002",
    name: "Sara Malik",
    phone: "03219876543",
    cnic: "42101-9876543-2",
    address: "B-42, Gulshan-e-Iqbal, Karachi",
    guarantor: "Muhammad Saleem",
    guarantorCnic: "42101-1234567-8",
    item: "LED TV 55 inch Samsung UHD 4K",
    invoice: 85000,
    downPayment: 15000,
    plan: 6,
    monthly: 11667,
    startDate: "2023-11-15",
    dueDate: "10th"
  }

  useEffect(() => {
    // Optional: auto-trigger print dialog after a small delay
    // window.print()
  }, [])

  return (
    <div className="max-w-[21cm] mx-auto p-12 bg-white text-black min-h-[29.7cm] border shadow-2xl print:border-none print:shadow-none">
      {/* Header */}
      <div className="flex justify-between items-start border-b-4 border-primary pb-6 mb-8">
        <div className="flex gap-4 items-center">
          <div className="bg-primary p-3 rounded-2xl">
            <Building2 className="h-10 w-10 text-white" />
          </div>
          <div>
            <h1 className="text-4xl font-black text-primary tracking-tighter">GULZAR ALI CORPORATION</h1>
            <p className="text-sm font-bold tracking-[0.2em] text-accent-foreground opacity-70">PREMIUM INSTALLMENT MANAGEMENT</p>
          </div>
        </div>
        <div className="text-right text-xs space-y-1 font-medium text-black">
          <p className="flex items-center justify-end gap-1"><Phone className="h-3 w-3" /> +92 300 1234567</p>
          <p className="flex items-center justify-end gap-1"><Mail className="h-3 w-3" /> info@gulzarali.com</p>
          <p className="flex items-center justify-end gap-1"><MapPin className="h-3 w-3" /> Main Market, Shop #12, Karachi</p>
        </div>
      </div>

      <div className="flex justify-between items-center mb-8 bg-slate-100 p-3 rounded-lg border border-slate-200">
        <h2 className="text-xl font-bold uppercase tracking-widest text-primary">Installment Agreement Form</h2>
        <div className="text-right">
          <p className="text-xs font-bold text-slate-500 uppercase">Customer ID</p>
          <p className="text-lg font-black font-mono text-black">{customer.id}</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-8 mb-8">
        <div className="space-y-6">
          <section>
            <h3 className="text-sm font-black text-primary border-b mb-3 uppercase tracking-wider">Customer Information</h3>
            <div className="grid grid-cols-2 gap-2 text-sm text-black">
              <span className="font-semibold">Full Name:</span>
              <span>{customer.name}</span>
              <span className="font-semibold">CNIC:</span>
              <span>{customer.cnic}</span>
              <span className="font-semibold">Phone:</span>
              <span>{customer.phone}</span>
              <span className="font-semibold">Address:</span>
              <span className="text-xs">{customer.address}</span>
            </div>
          </section>

          <section>
            <h3 className="text-sm font-black text-primary border-b mb-3 uppercase tracking-wider">Guarantor Information</h3>
            <div className="grid grid-cols-2 gap-2 text-sm text-black">
              <span className="font-semibold">Full Name:</span>
              <span>{customer.guarantor}</span>
              <span className="font-semibold">CNIC:</span>
              <span>{customer.guarantorCnic}</span>
            </div>
          </section>
        </div>

        <div className="flex flex-col items-center">
          <div className="w-40 h-48 border-2 border-slate-300 rounded-lg flex items-center justify-center bg-slate-50 text-slate-300 text-xs text-center p-4">
            AFFIX PASSPORT SIZE PHOTO HERE
          </div>
          <p className="text-[10px] text-slate-400 mt-2 italic">Official Document - Photo Mandatory</p>
        </div>
      </div>

      <section className="mb-8">
        <h3 className="text-sm font-black text-primary border-b mb-3 uppercase tracking-wider">Plan & Product Details</h3>
        <div className="bg-slate-50 rounded-xl p-6 border border-slate-200 grid grid-cols-2 md:grid-cols-4 gap-6 text-black">
          <div>
            <p className="text-[10px] text-slate-500 font-bold uppercase">Item Name</p>
            <p className="text-sm font-bold">{customer.item}</p>
          </div>
          <div>
            <p className="text-[10px] text-slate-500 font-bold uppercase">Invoice Amount</p>
            <p className="text-sm font-bold">{formatCurrency(customer.invoice)}</p>
          </div>
          <div>
            <p className="text-[10px] text-slate-500 font-bold uppercase">Down Payment</p>
            <p className="text-sm font-bold">{formatCurrency(customer.downPayment)}</p>
          </div>
          <div>
            <p className="text-[10px] text-slate-500 font-bold uppercase">Plan Duration</p>
            <p className="text-sm font-bold">{customer.plan} Months</p>
          </div>
          <div>
            <p className="text-[10px] text-slate-500 font-bold uppercase">Start Date</p>
            <p className="text-sm font-bold">{customer.startDate}</p>
          </div>
          <div>
            <p className="text-[10px] text-slate-500 font-bold uppercase">Monthly Installment</p>
            <p className="text-lg font-black text-primary">{formatCurrency(customer.monthly)}</p>
          </div>
          <div>
            <p className="text-[10px] text-slate-500 font-bold uppercase">Remaining Balance</p>
            <p className="text-sm font-bold">{formatCurrency(customer.invoice - customer.downPayment)}</p>
          </div>
          <div>
            <p className="text-[10px] text-slate-500 font-bold uppercase">Payment Day</p>
            <p className="text-sm font-bold">{customer.dueDate} of Month</p>
          </div>
        </div>
      </section>

      <section className="mb-12">
        <h3 className="text-sm font-black text-primary border-b mb-3 uppercase tracking-wider">Terms & Conditions</h3>
        <ol className="text-[10px] list-decimal pl-4 space-y-1 text-slate-600">
          <li>The customer agrees to pay the monthly installment on or before the {customer.dueDate} of every month.</li>
          <li>In case of late payment (after 5 days), a penalty of Rs. 500 will be charged.</li>
          <li>The ownership of the item will be transferred to the customer only after full payment is received.</li>
          <li>The company reserves the right to repossess the item if 2 consecutive installments are missed.</li>
          <li>Repairs and maintenance during the installment period are the responsibility of the customer.</li>
        </ol>
      </section>

      <div className="grid grid-cols-3 gap-12 mt-20">
        <div className="text-center space-y-4">
          <div className="border-b border-black h-12"></div>
          <p className="text-xs font-bold uppercase text-black">Customer Signature</p>
        </div>
        <div className="text-center space-y-4">
          <div className="border-b border-black h-12"></div>
          <p className="text-xs font-bold uppercase text-black">Guarantor Signature</p>
        </div>
        <div className="text-center space-y-4">
          <div className="border-b border-black h-12"></div>
          <p className="text-xs font-bold uppercase text-black">Authorized Stamp</p>
        </div>
      </div>

      <div className="mt-20 pt-4 border-t border-slate-100 text-[10px] text-center text-slate-400 font-medium">
        © 2026 AAMIR ENGINEERING • SYSTEM V2.1.0
      </div>

      <div className="mt-8 no-print flex justify-center">
        <button 
          onClick={() => window.print()}
          className="bg-primary text-white px-8 py-3 rounded-full font-bold shadow-lg hover:shadow-xl transition-all"
        >
          Proceed to Print A4
        </button>
      </div>
    </div>
  )
}
