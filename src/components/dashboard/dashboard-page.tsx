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
      <div className="flex min-h-screen w-full bg-background">
        <Sidebar>
          <DashboardSidebar />
        </Sidebar>
        <div className="flex-1">
          <DashboardHeader />
          <DashboardSubHeader />
          <main className="p-4 sm:p-6 lg:p-8">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              <SummaryCard title="All Task" value="32,981" change="Form Last Month" icon={Briefcase} />
              <SummaryCard title="In Progress" value="2500" change="Form Last Month" icon={TrendingUp} />
              <SummaryCard title="Stuck" value="1255" change="Form Last Month" icon={Users} />
              <SummaryCard title="Done" value="4,678" change="Form Last Month" icon={DollarSign} />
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
