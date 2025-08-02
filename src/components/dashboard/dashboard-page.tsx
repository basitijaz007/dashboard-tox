"use client"
import {
  Activity,
  BarChart3,
  ClipboardCheck,
  CreditCard,
  DollarSign,
  FolderKanban,
  LayoutDashboard,
  Settings,
  Users,
} from "lucide-react"
import { Sidebar, SidebarProvider, SidebarInset } from "@/components/ui/sidebar"
import { DashboardSidebar } from "@/components/dashboard/sidebar"
import { DashboardHeader } from "@/components/dashboard/header"
import { SummaryCard } from "@/components/dashboard/summary-card"
import { OverviewChart } from "@/components/dashboard/overview-chart"
import { RecentSales } from "@/components/dashboard/recent-sales"
import { RecentProjects } from "@/components/dashboard/recent-projects"

const navItems = [
  { href: "#", icon: LayoutDashboard, label: "Dashboard" },
  { href: "#", icon: FolderKanban, label: "Projects" },
  { href: "#", icon: ClipboardCheck, label: "Tasks" },
  { href: "#", icon: BarChart3, label: "Reports" },
  { href: "#", icon: Settings, label: "Settings" },
];

export function DashboardPage() {
  return (
    <SidebarProvider>
      <div className="min-h-screen bg-background">
        <Sidebar>
          <DashboardSidebar navItems={navItems} />
        </Sidebar>
        <SidebarInset>
          <DashboardHeader />
          <main className="p-4 sm:p-6 lg:p-8">
            <div className="mb-8">
              <h1 className="text-3xl font-bold tracking-tight">Welcome Back!</h1>
              <p className="text-muted-foreground">Here's a summary of your dashboard.</p>
            </div>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              <SummaryCard title="Total Revenue" value="$45,231.89" change="+20.1% from last month" icon={DollarSign} />
              <SummaryCard title="Subscriptions" value="+2350" change="+180.1% from last month" icon={Users} />
              <SummaryCard title="Sales" value="+12,234" change="+19% from last month" icon={CreditCard} />
              <SummaryCard title="Active Now" value="+573" change="+201 since last hour" icon={Activity} />
            </div>
            <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
              <div className="lg:col-span-2">
                <OverviewChart />
              </div>
              <div>
                <RecentSales />
              </div>
            </div>
            <div className="mt-6">
              <RecentProjects />
            </div>
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  )
}
