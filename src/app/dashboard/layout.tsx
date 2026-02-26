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
      <SidebarInset className="bg-background flex flex-col min-h-screen">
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
        <footer className="p-4 text-center text-[10px] text-muted-foreground/50 uppercase tracking-widest font-bold no-print border-t border-border/10 mt-auto">
          © 2026 AAMIR ENGINEERING • SYSTEM V2.1.0
        </footer>
      </SidebarInset>
    </SidebarProvider>
  )
}
