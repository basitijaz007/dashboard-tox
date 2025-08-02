"use client"
import { Home, FileText, Bell, BarChart2, Users, MoreHorizontal, LifeBuoy, Settings } from "lucide-react"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import {
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarSeparator,
} from "@/components/ui/sidebar"

export function DashboardSidebar() {
  return (
    <>
      <SidebarHeader className="p-4">
        <div className="flex items-center gap-2">
            <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                className="h-8 w-8 fill-primary"
            >
                <path d="M4 4h16v16H4V4zm2 2v12h12V6H6zm2 2h8v2H8V8zm0 4h5v2H8v-2z" />
            </svg>
            <span className="font-semibold text-xl text-primary">Taskox</span>
        </div>
      </SidebarHeader>

      <SidebarContent className="!px-2 flex-grow">
        <SidebarMenu>
            <SidebarMenuItem className="px-2">
                <SidebarMenuButton href="#" isActive>
                    <Home />
                    <span>Home</span>
                </SidebarMenuButton>
            </SidebarMenuItem>
        </SidebarMenu>

        <Accordion type="multiple" defaultValue={["dashboards", "my-work"]} className="w-full">
          <AccordionItem value="dashboards" className="border-b-0">
            <AccordionTrigger className="text-xs font-bold uppercase text-muted-foreground px-4 py-2 hover:no-underline">Dashboards</AccordionTrigger>
            <AccordionContent className="pb-0">
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton href="#">
                    <FileText />
                    <span>Reporting</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton href="#">
                    <Bell />
                    <span>Notifications</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="my-work" className="border-b-0">
            <AccordionTrigger className="text-xs font-bold uppercase text-muted-foreground px-4 py-2 hover:no-underline">My Work</AccordionTrigger>
            <AccordionContent className="pb-0">
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton href="#">
                    <BarChart2 />
                    <span>Test Project 1</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton href="#">
                    <BarChart2 />
                    <span>Test Project 2</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
        
        <SidebarMenu className="mt-2">
            <SidebarMenuItem className="px-2">
                <SidebarMenuButton href="#">
                    <Users />
                    <span>Teams</span>
                </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem className="px-2">
                <SidebarMenuButton href="#">
                    <MoreHorizontal />
                    <span>More</span>
                </SidebarMenuButton>
            </SidebarMenuItem>
        </SidebarMenu>
      </SidebarContent>

      <SidebarFooter>
        <SidebarSeparator />
        <SidebarMenu>
            <SidebarMenuItem>
                <SidebarMenuButton href="#">
                    <LifeBuoy/>
                    <span>Support</span>
                </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
                <SidebarMenuButton href="#">
                    <Settings/>
                    <span>Settings</span>
                </SidebarMenuButton>
            </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </>
  )
}
