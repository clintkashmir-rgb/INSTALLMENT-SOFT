"use client"

import React, { useState } from "react"
import Link from "next/link"
import { Search, UserPlus, Filter, MoreHorizontal, Eye, Phone, CreditCard, Loader2 } from "lucide-react"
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
import { useCollection, useFirestore, useMemoFirebase } from "@/firebase"
import { collection } from "firebase/firestore"

export default function CustomersPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const firestore = useFirestore()
  
  const customersQuery = useMemoFirebase(() => collection(firestore, "customerProfiles"), [firestore])
  const { data: customers, isLoading } = useCollection(customersQuery)

  const filteredCustomers = customers?.filter(c => 
    c.fullName.toLowerCase().includes(searchTerm.toLowerCase()) || 
    c.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.phoneNumber.includes(searchTerm)
  )

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-headline font-bold text-white tracking-tight">Customer Database</h2>
          <p className="text-muted-foreground mt-1 text-lg">Manage all registered installment accounts for GULZAR ALI CORPORATION.</p>
        </div>
        <Button asChild className="bg-accent text-accent-foreground hover:bg-accent/90 h-12 px-6 rounded-xl">
          <Link href="/add-customer">
            <UserPlus className="h-5 w-5 mr-2" />
            New Account
          </Link>
        </Button>
      </div>

      <div className="bg-card rounded-2xl shadow-2xl overflow-hidden border border-white/5">
        <div className="p-6 border-b border-white/5 flex flex-col md:flex-row gap-4 justify-between bg-secondary/30">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="Search by name, ID or phone..." 
              className="pl-10 bg-background border-none text-white h-10"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="border-white/10 text-white hover:bg-white/5 h-10">
              <Filter className="h-4 w-4 mr-2" />
              Filter
            </Button>
            <Button variant="outline" className="border-white/10 text-white hover:bg-white/5 h-10">Export</Button>
          </div>
        </div>

        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent bg-secondary/50 border-white/5">
              <TableHead className="w-[100px] text-white">ID</TableHead>
              <TableHead className="text-white">Customer</TableHead>
              <TableHead className="text-white">Purchased Item</TableHead>
              <TableHead className="text-white">Balance</TableHead>
              <TableHead className="text-white">Status</TableHead>
              <TableHead className="text-white">Next Due</TableHead>
              <TableHead className="text-right text-white">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              <TableRow>
                <TableCell colSpan={7} className="text-center py-20">
                  <Loader2 className="h-10 w-10 animate-spin mx-auto text-accent" />
                  <p className="text-muted-foreground mt-4">Loading customers...</p>
                </TableCell>
              </TableRow>
            ) : !filteredCustomers || filteredCustomers.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} className="text-center py-20 text-muted-foreground">
                  No customers found.
                </TableCell>
              </TableRow>
            ) : (
              filteredCustomers.map((customer) => (
                <TableRow key={customer.id} className="cursor-pointer group hover:bg-white/5 border-white/5">
                  <TableCell className="font-mono text-xs font-bold text-accent">{customer.id}</TableCell>
                  <TableCell>
                    <div className="flex flex-col">
                      <span className="font-semibold text-white">{customer.fullName}</span>
                      <span className="text-xs text-muted-foreground flex items-center gap-1">
                        <Phone className="h-3 w-3" /> {customer.phoneNumber}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell className="text-muted-foreground italic">{customer.itemName}</TableCell>
                  <TableCell className="font-bold text-white">{formatCurrency(customer.remainingBalance)}</TableCell>
                  <TableCell>
                    <Badge 
                      variant={customer.status === 'Overdue' ? 'destructive' : customer.status === 'Completed' ? 'secondary' : 'default'}
                      className="rounded-lg px-2 py-0.5"
                    >
                      {customer.status.toUpperCase()}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-muted-foreground">{customer.nextDueDate}</TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="text-white hover:bg-white/10">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="w-40 bg-card border-white/10 text-white">
                        <DropdownMenuItem asChild className="hover:bg-white/10">
                          <Link href={`/customer/${customer.id}`}>
                            <Eye className="h-4 w-4 mr-2" /> View Ledger
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild className="hover:bg-white/10">
                           <Link href={`/customer/${customer.id}`}>
                            <CreditCard className="h-4 w-4 mr-2" /> Add Payment
                           </Link>
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
