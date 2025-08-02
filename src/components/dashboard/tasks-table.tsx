import {
    Card,
    CardHeader,
    CardTitle,
    CardContent,
    CardDescription,
  } from "@/components/ui/card"
  import {
    Table,
    TableHeader,
    TableRow,
    TableHead,
    TableBody,
    TableCell,
  } from "@/components/ui/table"
  import { Badge } from "@/components/ui/badge"
  import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
  
  const tasksData = [
      {
          projectName: "Website Redesign",
          team: ["https://placehold.co/32x32.png", "https://placehold.co/32x32.png", "https://placehold.co/32x32.png"],
          status: "In Progress",
          completion: 75,
      },
      {
          projectName: "Mobile App Launch",
          team: ["https://placehold.co/32x32.png", "https://placehold.co/32x32.png"],
          status: "On Track",
          completion: 90,
      },
      {
          projectName: "Marketing Campaign",
          team: ["https://placehold.co/32x32.png", "https://placehold.co/32x32.png", "https://placehold.co/32x32.png", "https://placehold.co/32x32.png"],
          status: "Completed",
          completion: 100,
      },
      {
          projectName: "API Integration",
          team: ["https://placehold.co/32x32.png"],
          status: "At Risk",
          completion: 30,
      },
  ]
  
  const statusColors: { [key: string]: "default" | "secondary" | "destructive" } = {
      "In Progress": "secondary",
      "On Track": "default",
      "Completed": "default",
      "At Risk": "destructive",
  }
  
  function TeamAvatars({ team }: { team: string[] }) {
      return (
          <div className="flex">
              {team.map((avatar, index) => (
                  <Avatar key={index} className="h-8 w-8 -ml-2 border-2 border-card">
                      <AvatarImage src={avatar} alt="Team member" data-ai-hint="team member" />
                      <AvatarFallback>T</AvatarFallback>
                  </Avatar>
              ))}
          </div>
      )
  }
  
  export function TasksTable() {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Recent Projects</CardTitle>
          <CardDescription>An overview of your recent project activities.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Project Name</TableHead>
                <TableHead>Team</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Completion</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {tasksData.map((task, index) => (
                <TableRow key={index}>
                  <TableCell className="font-medium">{task.projectName}</TableCell>
                  <TableCell>
                    <TeamAvatars team={task.team} />
                  </TableCell>
                  <TableCell>
                    <Badge variant={statusColors[task.status] || "default"}>{task.status}</Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <div className="w-full bg-muted rounded-full h-2">
                        <div className="bg-primary h-2 rounded-full" style={{ width: `${task.completion}%` }}></div>
                      </div>
                      <span className="text-sm text-muted-foreground">{task.completion}%</span>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    )
  }
  