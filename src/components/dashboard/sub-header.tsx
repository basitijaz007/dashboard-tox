"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { LayoutGrid, Plus, Users, Filter, Search } from "lucide-react"

export function DashboardSubHeader() {
  return (
    <div className="flex items-center justify-between border-b bg-background p-4">
      <div className="flex items-center gap-2">
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Add widget
        </Button>
        <Button variant="outline">
          <LayoutGrid className="mr-2 h-4 w-4" />
          1 connected Board
        </Button>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Type to filter"
            className="w-full rounded-md bg-muted pl-10"
          />
        </div>
      </div>
      <div className="flex items-center gap-2">
        <Button variant="outline">
          <Users className="mr-2 h-4 w-4" />
          People
        </Button>
        <Button variant="outline">
          <Filter className="mr-2 h-4 w-4" />
          Filter
        </Button>
      </div>
    </div>
  )
}
