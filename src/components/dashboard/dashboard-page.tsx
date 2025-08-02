"use client"
import { Sidebar, SidebarProvider } from "@/components/ui/sidebar"
import { DashboardSidebar } from "@/components/dashboard/sidebar"
import { DashboardHeader } from "@/components/dashboard/header"
import { DashboardSubHeader } from "@/components/dashboard/sub-header"
import { SummaryCard } from "@/components/dashboard/summary-card"
import { ProjectCard } from "@/components/dashboard/project-card"
import { TomorrowNote } from "@/components/dashboard/tomorrow-note"
import { CallMeetingCard } from "@/components/dashboard/call-meeting-card"
import { LastMeetingList } from "@/components/dashboard/last-meeting-list"
import { MyProgress } from "@/components/dashboard/my-progress"

const AllTaskIcon = () => (
  <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="48" height="48" rx="12" fill="#E3F2FD"/>
    <path d="M29.5 16H18.5C17.6716 16 17 16.6716 17 17.5V30.5C17 31.3284 17.6716 32 18.5 32H29.5C30.3284 32 31 31.3284 31 30.5V17.5C31 16.6716 30.3284 16 29.5 16Z" stroke="#2196F3" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M21 22H27" stroke="#2196F3" strokeWidth="2" strokeLinecap="round"/>
    <path d="M21 26H25" stroke="#2196F3" strokeWidth="2" strokeLinecap="round"/>
  </svg>
);
  
const InProgressIcon = () => (
  <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="48" height="48" rx="12" fill="#FFF9C4"/>
    <path d="M24 16C28.4183 16 32 19.5817 32 24C32 28.4183 28.4183 32 24 32C19.5817 32 16 28.4183 16 24C16 19.5817 19.5817 16 24 16Z" fill="#FFFDE7"/>
    <path d="M24 32C19.5817 32 16 28.4183 16 24" stroke="#FFC107" strokeWidth="2" strokeLinecap="round"/>
    <path d="M24 16C28.4183 16 32 19.5817 32 24" stroke="#FFC107" strokeWidth="2" strokeLinecap="round"/>
  </svg>
);

const StuckIcon = () => (
  <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="48" height="48" rx="12" fill="#FCE4EC"/>
    <path d="M26.73 19.9L24 16L21.27 19.9L16 21.27L19.9 24L16 26.73L21.27 28.1L24 32L26.73 28.1L32 26.73L28.1 24L32 21.27L26.73 19.9Z" stroke="#E91E63" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const DoneIcon = () => (
  <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="48" height="48" rx="12" fill="#E8F5E9"/>
      <path d="M24 32C28.4183 32 32 28.4183 32 24C32 19.5817 28.4183 16 24 16C19.5817 16 16 19.5817 16 24C16 28.4183 19.5817 32 24 32Z" stroke="#4CAF50" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M22 24.5L23.5 26L26.5 23" stroke="#4CAF50" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const projectData = [
    { status: "Up Coming", title: "Mobile App Development", description: "UI component library for design system", deadline: "Nov 15, 2023", progress: 65, startDate: "Oct 1, 2023", priority: "High", team: ["/avatars/01.png", "/avatars/02.png", "/avatars/03.png"], tasks: 24, activities: 128 },
    { status: "In Progress", title: "Web App Redesign", description: "Marketing materials for new campaign", deadline: "Dec 1, 2023", progress: 45, startDate: "Oct 15, 2023", priority: "Low", team: ["/avatars/01.png", "/avatars/02.png", "/avatars/03.png"], tasks: 18, activities: 95 },
    { status: "Stuck", title: "API Integration", description: "Connecting to third-party data provider", deadline: "Nov 20, 2023", progress: 20, startDate: "Sep 25, 2023", priority: "High", team: ["/avatars/01.png", "/avatars/02.png", "/avatars/03.png"], tasks: 8, activities: 42 },
    { status: "Done", title: "Brand Identity Update", description: "New logo and style guide", deadline: "Oct 30, 2023", progress: 100, startDate: "Sep 1, 2023", priority: "Medium", team: ["/avatars/01.png", "/avatars/02.png", "/avatars/03.png"], tasks: 32, activities: 150 },
]
  
export function DashboardPage() {
  return (
    <SidebarProvider>
      <div className="relative min-h-screen w-full bg-secondary md:grid md:grid-cols-[auto_1fr]">
        <Sidebar>
          <DashboardSidebar />
        </Sidebar>
        <div className="flex flex-col">
          <DashboardHeader />
          <DashboardSubHeader />
          <main className="flex-1 p-4 sm:p-6 lg:p-8">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              <SummaryCard title="All Task" value="32,981" change="+5% From Last Month" icon={<AllTaskIcon />} badgeVariant="info" />
              <SummaryCard title="In Progress" value="2500" change="+12% From Last Month" icon={<InProgressIcon />} badgeVariant="warning" />
              <SummaryCard title="Stuck" value="1255" change="-8% From Last Month" icon={<StuckIcon />} badgeVariant="destructive" />
              <SummaryCard title="Done" value="4,678" change="+20% From Last Month" icon={<DoneIcon />} badgeVariant="success" />
            </div>
            
            <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
                <div className="grid gap-6 lg:col-span-2 md:grid-cols-2">
                    {projectData.map((project, index) => (
                    <ProjectCard key={index} {...project} />
                    ))}
                </div>
                <div className="grid gap-6 lg:col-span-1 grid-rows-[auto_1fr]">
                    <TomorrowNote />
                    <MyProgress />
                </div>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
              <div className="lg:col-span-1">
                <CallMeetingCard />
              </div>
              <div className="lg:col-span-2">
                <LastMeetingList />
              </div>
            </div>

          </main>
        </div>
      </div>
    </SidebarProvider>
  )
}
