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
      <SidebarInset className="bg-background flex flex-col min-h-screen w-full overflow-x-hidden">
        <header className="flex h-16 shrink-0 items-center gap-2 px-4 border-b border-white/5 sticky top-0 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 z-30 no-print w-full">
          <SidebarTrigger className="-ml-1 text-white" />
          <Separator orientation="vertical" className="mr-2 h-4 bg-white/10" />
          <div className="flex-1 overflow-hidden">
            <h1 className="text-xs md:text-sm font-black text-accent uppercase tracking-[0.2em] truncate">
              GULZAR ALI CORPORATION
            </h1>
          </div>
        </header>
        <main className="flex flex-1 flex-col p-4 md:p-8 w-full max-w-7xl mx-auto">
          {children}
        </main>
        <footer className="p-10 text-center text-[10px] text-white/30 uppercase tracking-[0.3em] font-black no-print border-t border-white/5 mt-auto">
          © 2026 AAMIR ENGINEERING • SYSTEM V2.1.0
        </footer>
      </SidebarInset>
    </SidebarProvider>
  )
}
