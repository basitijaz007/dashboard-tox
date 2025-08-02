"use client"
import { Home, FileText, Bell, BarChart2, Users, MoreHorizontal, ChevronDown } from "lucide-react"
import {
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "@/components/ui/sidebar"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"

export function DashboardSidebar() {
  return (
    <>
      <SidebarHeader className="border-b">
        <div className="flex items-center gap-2 p-2">
          {/* You can add a logo here if you have one */}
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton href="#" isActive>
              <Home />
              <span>Home</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>

        <Accordion type="multiple" defaultValue={["dashboards", "my-work"]} className="w-full px-2">
          <AccordionItem value="dashboards" className="border-none">
            <AccordionTrigger className="text-xs font-semibold uppercase text-muted-foreground hover:no-underline py-2 justify-start gap-2">
              <span>Dashboards</span>
              <ChevronDown className="h-4 w-4 shrink-0 transition-transform duration-200" />
            </AccordionTrigger>
            <AccordionContent className="p-0">
              <SidebarMenu className="pl-4 border-l ml-2">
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

          <AccordionItem value="my-work" className="border-none">
            <AccordionTrigger className="text-xs font-semibold uppercase text-muted-foreground hover:no-underline py-2 justify-start gap-2">
              <span>My Work</span>
              <ChevronDown className="h-4 w-4 shrink-0 transition-transform duration-200" />
            </AccordionTrigger>
            <AccordionContent className="p-0">
              <SidebarMenu className="pl-4 border-l ml-2">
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
          <SidebarMenuItem>
            <SidebarMenuButton href="#">
              <Users />
              <span>Teams</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton href="#">
              <MoreHorizontal />
              <span>More</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>

      </SidebarContent>
    </>
  )
}
