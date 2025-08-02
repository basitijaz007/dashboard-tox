"use client"
import { Home, FileText, BarChart2, Users, Settings, MoreHorizontal, LifeBuoy } from "lucide-react"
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
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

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
                    <Users />
                    <span>Analytics</span>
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
                    <span>Project Alpha</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton href="#">
                    <BarChart2 />
                    <span>Project Beta</span>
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
        <SidebarSeparator />
         <div className="flex items-center gap-3 p-3">
            <Avatar className="h-10 w-10">
                <AvatarImage src="https://placehold.co/40x40.png" alt="User Avatar" data-ai-hint="user avatar" />
                <AvatarFallback>U</AvatarFallback>
            </Avatar>
            <div className="flex flex-col">
                <span className="font-semibold text-sm text-foreground">John Doe</span>
                <span className="text-xs text-muted-foreground">john.doe@email.com</span>
            </div>
         </div>
      </SidebarFooter>
    </>
  )
}
