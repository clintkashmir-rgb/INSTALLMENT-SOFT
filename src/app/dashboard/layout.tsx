import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar"
import { DashboardSidebar } from "@/components/layout/dashboard-sidebar"
import { Separator } from "@/components/ui/separator"

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <SidebarProvider>
      <DashboardSidebar />
      <SidebarInset className="bg-background">
        <header className="flex h-16 shrink-0 items-center gap-2 px-4 border-b border-border/50 sticky top-0 bg-background/80 backdrop-blur-sm z-10 no-print">
          <SidebarTrigger className="-ml-1" />
          <Separator orientation="vertical" className="mr-2 h-4" />
          <div className="flex-1">
            <h1 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">GulzarPay Manager</h1>
          </div>
        </header>
        <div className="flex flex-1 flex-col p-4 md:p-8 overflow-auto">
          {children}
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}