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
      <SidebarInset className="bg-background flex flex-col min-h-screen w-full">
        <header className="flex h-16 shrink-0 items-center gap-2 px-4 border-b border-border/50 sticky top-0 bg-background/80 backdrop-blur-md z-20 no-print w-full">
          <SidebarTrigger className="-ml-1" />
          <Separator orientation="vertical" className="mr-2 h-4" />
          <div className="flex-1 overflow-hidden">
            <h1 className="text-xs md:text-sm font-medium text-muted-foreground uppercase tracking-wider truncate">
              GulzarPay Manager
            </h1>
          </div>
        </header>
        <div className="flex flex-1 flex-col p-4 md:p-8 w-full max-w-[100vw] overflow-x-hidden">
          {children}
        </div>
        <footer className="p-6 text-center text-[10px] text-muted-foreground/50 uppercase tracking-widest font-bold no-print border-t border-border/10 mt-auto bg-background/50 backdrop-blur-sm">
          © 2026 AAMIR ENGINEERING • SYSTEM V2.1.0
        </footer>
      </SidebarInset>
    </SidebarProvider>
  )
}
