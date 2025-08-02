"use client"
import {
  Briefcase,
  DollarSign,
  TrendingUp,
  Users,
} from "lucide-react"
import { Sidebar, SidebarProvider, SidebarInset } from "@/components/ui/sidebar"
import { DashboardSidebar } from "@/components/dashboard/sidebar"
import { DashboardHeader } from "@/components/dashboard/header"
import { DashboardSubHeader } from "@/components/dashboard/sub-header"
import { SummaryCard } from "@/components/dashboard/summary-card"
import { OverviewChart } from "@/components/dashboard/overview-chart"
import { RecentSales } from "@/components/dashboard/recent-sales"
import { TasksTable } from "@/components/dashboard/tasks-table"

export function DashboardPage() {
  return (
    <SidebarProvider>
      <div className="flex min-h-screen bg-background">
        <Sidebar>
          <DashboardSidebar />
        </Sidebar>
        <div className="flex-1">
          <DashboardHeader />
          <DashboardSubHeader />
          <main className="p-4 sm:p-6 lg:p-8">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              <SummaryCard title="Total Revenue" value="$45,231.89" change="+20.1% from last month" icon={DollarSign} />
              <SummaryCard title="New Customers" value="+2,350" change="+180.1% from last month" icon={Users} />
              <SummaryCard title="Sales" value="+12,234" change="+19% from last month" icon={TrendingUp} />
              <SummaryCard title="Projects" value="+573" change="+201 since last hour" icon={Briefcase} />
            </div>
            <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-5">
              <div className="lg:col-span-3">
                <OverviewChart />
              </div>
              <div className="lg:col-span-2">
                <RecentSales />
              </div>
            </div>
            <div className="mt-6">
                <TasksTable />
            </div>
          </main>
        </div>
      </div>
    </SidebarProvider>
  )
}
