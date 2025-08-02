"use client"
import { Home, FileText, BarChart2, Users, Bell, MoreHorizontal } from "lucide-react"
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
} from "@/components/ui/sidebar"

export function DashboardSidebar() {
  return (
    <>
      <SidebarHeader>
        <div className="flex items-center gap-2 p-4">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-8 h-8 fill-primary">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5-10-5-10 5z"></path>
            </svg>
            <span className="font-semibold text-2xl text-primary">DashForge</span>
        </div>
      </SidebarHeader>
      <SidebarContent className="!px-2 flex-grow">
        <Accordion type="multiple" defaultValue={["dashboards", "my-work"]} className="w-full">
            <SidebarMenu>
                <SidebarMenuItem className="px-2">
                    <SidebarMenuButton href="#" isActive>
                        <Home />
                        <span>Home</span>
                    </SidebarMenuButton>
                </SidebarMenuItem>
            </SidebarMenu>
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
           <SidebarMenu>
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
        </Accordion>
      </SidebarContent>
    </>
  )
}
