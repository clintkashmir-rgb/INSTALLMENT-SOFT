"use client"

import React, { useState } from "react"
import Link from "next/link"
import { Search, UserPlus, Filter, MoreHorizontal, Eye, Phone, CreditCard } from "lucide-react"
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu"
import { formatCurrency } from "@/lib/utils"

const mockCustomers = [
  { id: "GZ-1001", name: "Zubair Ahmed", phone: "03001234567", item: "iPhone 15 Pro", balance: 145000, status: "active", nextDue: "2024-05-10" },
  { id: "GZ-1002", name: "Sara Malik", phone: "03219876543", item: "LED TV 55 inch", balance: 35000, status: "overdue", nextDue: "2024-04-15" },
  { id: "GZ-1003", name: "Usman Tariq", phone: "03335552211", item: "Split AC 1.5 Ton", balance: 82000, status: "active", nextDue: "2024-05-05" },
  { id: "GZ-1004", name: "Ayesha Bibi", phone: "03456667788", item: "Washing Machine", balance: 0, status: "completed", nextDue: "-" },
]

export default function CustomersPage() {
  const [searchTerm, setSearchTerm] = useState("")

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-headline font-bold text-white tracking-tight">Customer Database</h2>
          <p className="text-muted-foreground mt-1">Manage all registered installment accounts.</p>
        </div>
        <Button asChild className="bg-accent text-accent-foreground hover:bg-accent/90">
          <Link href="/add-customer">
            <UserPlus className="h-4 w-4 mr-2" />
            New Account
          </Link>
        </Button>
      </div>

      <div className="bg-card rounded-2xl shadow-xl overflow-hidden border-none">
        <div className="p-6 border-b flex flex-col md:flex-row gap-4 justify-between bg-slate-50/50">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="Search by name, ID or phone..." 
              className="pl-10 bg-white"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="bg-white">
              <Filter className="h-4 w-4 mr-2" />
              Filter
            </Button>
            <Button variant="outline" className="bg-white">Export</Button>
          </div>
        </div>

        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent bg-slate-50">
              <TableHead className="w-[100px]">ID</TableHead>
              <TableHead>Customer</TableHead>
              <TableHead>Purchased Item</TableHead>
              <TableHead>Remaining Balance</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Next Due Date</TableHead>
              <TableHead className="text-right">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {mockCustomers.map((customer) => (
              <TableRow key={customer.id} className="cursor-pointer group hover:bg-slate-50">
                <TableCell className="font-mono text-xs font-bold text-primary">{customer.id}</TableCell>
                <TableCell>
                  <div className="flex flex-col">
                    <span className="font-semibold text-slate-900">{customer.name}</span>
                    <span className="text-xs text-muted-foreground flex items-center gap-1">
                      <Phone className="h-3 w-3" /> {customer.phone}
                    </span>
                  </div>
                </TableCell>
                <TableCell className="text-slate-600 italic">{customer.item}</TableCell>
                <TableCell className="font-bold text-slate-900">{formatCurrency(customer.balance)}</TableCell>
                <TableCell>
                  <Badge 
                    variant={customer.status === 'overdue' ? 'destructive' : customer.status === 'completed' ? 'secondary' : 'default'}
                    className="rounded-lg px-2 py-0.5"
                  >
                    {customer.status.toUpperCase()}
                  </Badge>
                </TableCell>
                <TableCell className="text-slate-600">{customer.nextDue}</TableCell>
                <TableCell className="text-right">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-40">
                      <DropdownMenuItem asChild>
                        <Link href={`/customer/${customer.id}`}>
                          <Eye className="h-4 w-4 mr-2" /> View Ledger
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <CreditCard className="h-4 w-4 mr-2" /> Add Payment
                      </DropdownMenuItem>
                      <DropdownMenuItem className="text-destructive">Delete</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}