import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Plus } from "lucide-react"

const notes = [
  "Team meeting at 10:00 AM with design",
  "Review design system updates for Figma comp",
  "Finalize project timeline for Keep development",
  "Prepare presentation for meeting at 2:00 PM",
  "Follow up with marketing team on assets",
  "Team at 10:00 AM with design department",
  "Review design system for Figma components",
]

export function TomorrowNote() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-4">
        <CardTitle className="text-lg">Tomorrow Note</CardTitle>
        <Badge variant="outline" className="font-normal">Private</Badge>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground mb-4">Your personal notes for tomorrow</p>
        <ul className="space-y-4">
          {notes.map((note, index) => (
            <li key={index} className="flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <span className="h-2 w-2 rounded-full bg-primary flex-shrink-0" />
                <span className="text-sm">{note}</span>
              </div>
              {index < notes.length - 1 && <Separator />}
            </li>
          ))}
        </ul>
        <div className="mt-6 flex justify-between">
            <Button variant="outline">
                <Plus className="mr-2 h-4 w-4" />
                Add Note
            </Button>
            <Button variant="ghost">Edit Notes</Button>
        </div>
      </CardContent>
    </Card>
  )
}
