"use client"
import { Sidebar, SidebarProvider } from "@/components/ui/sidebar"
import { DashboardSidebar } from "@/components/dashboard/sidebar"
import { DashboardHeader } from "@/components/dashboard/header"
import { DashboardSubHeader } from "@/components/dashboard/sub-header"
import { SummaryCard } from "@/components/dashboard/summary-card"
import { ProjectCard } from "@/components/dashboard/project-card"
import { TomorrowNote } from "@/components/dashboard/tomorrow-note"
import { MyProgressClient } from "@/components/dashboard/my-progress-client"
import { CallMeetingCard } from "@/components/dashboard/call-meeting-card"
import { LastMeetingList } from "@/components/dashboard/last-meeting-list"

const AllTaskIcon = () => (
    <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="48" height="48" rx="12" fill="#E0F7FA"/>
      <path d="M29.5 16H18.5C17.6716 16 17 16.6716 17 17.5V30.5C17 31.3284 17.6716 32 18.5 32H29.5C30.3284 32 31 31.3284 31 30.5V17.5C31 16.6716 30.3284 16 29.5 16Z" stroke="#00BCD4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M21 22H27" stroke="#00BCD4" strokeWidth="2" strokeLinecap="round"/>
      <path d="M21 26H25" stroke="#00BCD4" strokeWidth="2" strokeLinecap="round"/>
    </svg>
  );
  
  const InProgressIcon = () => (
    <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="48" height="48" rx="12" fill="#FFF9C4"/>
      <path d="M24 29C26.7614 29 29 26.7614 29 24C29 21.2386 26.7614 19 24 19C21.2386 19 19 21.2386 19 24C19 26.7614 21.2386 29 24 29Z" stroke="#FFC107" strokeWidth="2"/>
      <path d="M24 16V19" stroke="#FFC107" strokeWidth="2" strokeLinecap="round"/>
      <path d="M24 29V32" stroke="#FFC107" strokeWidth="2" strokeLinecap="round"/>
      <path d="M19.9395 19.9395L17.8182 17.8182" stroke="#FFC107" strokeWidth="2" strokeLinecap="round"/>
      <path d="M30.1818 30.1818L28.0606 28.0606" stroke="#FFC107" strokeWidth="2" strokeLinecap="round"/>
      <path d="M16 24H19" stroke="#FFC107" strokeWidth="2" strokeLinecap="round"/>
      <path d="M29 24H32" stroke="#FFC107" strokeWidth="2" strokeLinecap="round"/>
      <path d="M19.9395 28.0606L17.8182 30.1818" stroke="#FFC107" strokeWidth="2" strokeLinecap="round"/>
      <path d="M30.1818 17.8182L28.0606 19.9395" stroke="#FFC107" strokeWidth="2" strokeLinecap="round"/>
    </svg>
  );
  
  const StuckIcon = () => (
    <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="48" height="48" rx="12" fill="#F3E5F5"/>
      <path d="M26.73 19.9L24 16L21.27 19.9L16 21.27L19.9 24L16 26.73L21.27 28.1L24 32L26.73 28.1L32 26.73L28.1 24L32 21.27L26.73 19.9Z" stroke="#9C27B0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
  
  const DoneIcon = () => (
    <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="48" height="48" rx="12" fill="#E0F2F1"/>
        <path d="M24 29C26.7614 29 29 26.7614 29 24C29 21.2386 26.7614 19 24 19C21.2386 19 19 21.2386 19 24C19 26.7614 21.2386 29 24 29Z" stroke="#009688" strokeWidth="2"/>
        <path d="M22 24L23.5 25.5L26 23" stroke="#009688" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M24 16V19" stroke="#009688" strokeWidth="2" strokeLinecap="round"/>
        <path d="M24 29V32" stroke="#009688" strokeWidth="2" strokeLinecap="round"/>
    </svg>
  );

const projectData = [
    { status: "Up Coming", title: "Mobile App Development", description: "UI component library for design system", deadline: "Nov 15, 2023", progress: 65, startDate: "Oct 1, 2023", priority: "High", team: ["/avatars/01.png", "/avatars/02.png", "/avatars/03.png"], tasks: 24, activities: 128 },
    { status: "In Progress", title: "Mobile App Development", description: "UI component library for design system", deadline: "Nov 15, 2023", progress: 65, startDate: "Oct 1, 2023", priority: "Low", team: ["/avatars/01.png", "/avatars/02.png", "/avatars/03.png"], tasks: 24, activities: 128 },
    { status: "Stuck", title: "Mobile App Development", description: "UI component library for design system", deadline: "Nov 15, 2023", progress: 65, startDate: "Oct 1, 2023", priority: "Low", team: ["/avatars/01.png", "/avatars/02.png", "/avatars/03.png"], tasks: 24, activities: 128 },
    { status: "Done", title: "Mobile App Development", description: "UI component library for design system", deadline: "Nov 15, 2023", progress: 65, startDate: "Oct 1, 2023", priority: "High", team: ["/avatars/01.png", "/avatars/02.png", "/avatars/03.png"], tasks: 24, activities: 128 },
]
  
export function DashboardPage() {
  return (
    <SidebarProvider>
      <div className="relative min-h-screen w-full bg-background md:grid md:grid-cols-[auto_1fr]">
        <Sidebar>
          <DashboardSidebar />
        </Sidebar>
        <div className="flex flex-col">
          <DashboardHeader />
          <DashboardSubHeader />
          <main className="flex-1 p-4 sm:p-6 lg:p-8">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              <SummaryCard title="All Task" value="32,981" change="Form Last Month" icon={<AllTaskIcon />} badgeVariant="info" />
              <SummaryCard title="In Progress" value="2500" change="Form Last Month" icon={<InProgressIcon />} badgeVariant="warning" />
              <SummaryCard title="Stuck" value="1255" change="Form Last Month" icon={<StuckIcon />} badgeVariant="destructive" />
              <SummaryCard title="Done" value="4,678" change="Form Last Month" icon={<DoneIcon />} badgeVariant="success" />
            </div>
            
            <div className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-3">
              <div className="grid gap-6 xl:col-span-2 md:grid-cols-2">
                {projectData.map((project, index) => (
                  <ProjectCard key={index} {...project} />
                ))}
              </div>
              <div className="grid gap-6">
                <TomorrowNote />
              </div>
            </div>

            <div className="mt-6">
              <MyProgressClient />
            </div>

            <div className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-3">
              <div className="xl:col-span-1">
                <CallMeetingCard />
              </div>
              <div className="xl:col-span-2">
                <LastMeetingList />
              </div>
            </div>

          </main>
        </div>
      </div>
    </SidebarProvider>
  )
}
