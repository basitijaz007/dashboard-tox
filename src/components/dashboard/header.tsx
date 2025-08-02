"use client"

import { useState } from "react"
import { useTheme } from "next-themes"
import { Bell, Moon, Search, Sun, Bot } from "lucide-react"

import { SidebarTrigger } from "@/components/ui/sidebar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { SmartLayoutDialog } from "@/components/dashboard/smart-layout-dialog"

export function DashboardHeader() {
  const [isSmartLayoutOpen, setIsSmartLayoutOpen] = useState(false)
  
  return (
    <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-background px-4 md:px-6">
      <SidebarTrigger className="md:hidden" />
      <div className="flex-1">
        <h1 className="text-2xl font-bold">Dashboard</h1>
      </div>
      <div className="flex flex-1 items-center justify-end gap-4">
        <div className="relative flex-shrink">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search..."
            className="w-full rounded-full bg-muted pl-10 md:w-[200px] lg:w-[300px]"
          />
        </div>
        <Button variant="outline" onClick={() => setIsSmartLayoutOpen(true)}>
          <Bot className="mr-2 h-4 w-4" />
          Smart Layout
        </Button>
        <SmartLayoutDialog open={isSmartLayoutOpen} onOpenChange={setIsSmartLayoutOpen} />
        
        <Button variant="ghost" size="icon" className="rounded-full">
          <Bell className="h-5 w-5" />
          <span className="sr-only">Toggle notifications</span>
        </Button>

        <UserDropdown />
      </div>
    </header>
  )
}

function UserDropdown() {
  const { theme, setTheme } = useTheme()

  const handleThemeChange = (checked: boolean) => {
    setTheme(checked ? "dark" : "light")
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" className="rounded-full">
          <Avatar className="h-8 w-8">
            <AvatarImage src="https://placehold.co/40x40.png" alt="User" data-ai-hint="user avatar"/>
            <AvatarFallback>U</AvatarFallback>
          </Avatar>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem>My Account</DropdownMenuItem>
        <DropdownMenuItem>Settings</DropdownMenuItem>
        <DropdownMenuItem>Support</DropdownMenuItem>
        <DropdownMenuSeparator />
        <div className="px-2 py-1.5">
          <Label htmlFor="theme-switcher" className="flex items-center gap-2 cursor-pointer">
            {theme === 'dark' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
            <span>Theme</span>
            <Switch
              id="theme-switcher"
              checked={theme === 'dark'}
              onCheckedChange={handleThemeChange}
              className="ml-auto"
            />
          </Label>
        </div>
        <DropdownMenuSeparator />
        <DropdownMenuItem>Log out</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
