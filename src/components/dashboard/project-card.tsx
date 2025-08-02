import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Calendar, MoreHorizontal, Briefcase, Activity } from "lucide-react"

type ProjectCardProps = {
  status: string
  title: string
  description: string
  deadline: string
  progress: number
  startDate: string
  priority: string
  team: string[]
  tasks: number
  activities: number
}

const statusVariantMap: { [key: string]: "info" | "warning" | "destructive" | "success" | "default" } = {
  "Up Coming": "info",
  "In Progress": "warning",
  "Stuck": "destructive",
  "Done": "success",
}

function ProgressDots({ progress }: { progress: number }) {
    const totalDots = 15;
    const filledDots = Math.round((progress / 100) * totalDots);
  
    return (
      <div className="flex gap-1">
        {Array.from({ length: totalDots }).map((_, index) => (
          <span
            key={index}
            className={`h-1.5 w-1.5 rounded-full ${
              index < filledDots ? 'bg-primary' : 'bg-muted'
            }`}
          />
        ))}
      </div>
    );
  }

function TeamAvatars({ team }: { team: string[] }) {
    return (
      <div className="flex">
        {team.map((_, index) => (
          <Avatar key={index} className="h-8 w-8 -ml-2 border-2 border-card">
            <AvatarImage src={`https://placehold.co/32x32.png?text=${index+1}`} alt="Team member" data-ai-hint="team member" />
            <AvatarFallback>T</AvatarFallback>
          </Avatar>
        ))}
      </div>
    );
  }

export function ProjectCard({
  status,
  title,
  description,
  deadline,
  progress,
  startDate,
  priority,
  team,
  tasks,
  activities,
}: ProjectCardProps) {
  return (
    <Card className="shadow-sm">
      <CardHeader className="flex flex-row items-start justify-between pb-2">
        <Badge variant={statusVariantMap[status] || "default"} className="font-medium">{status}</Badge>
        <Button variant="ghost" size="icon" className="h-8 w-8">
          <MoreHorizontal className="h-4 w-4" />
        </Button>
      </CardHeader>
      <CardContent className="pt-2 space-y-4">
        <div>
            <h3 className="text-base font-bold">{title}</h3>
            <p className="text-sm text-muted-foreground">{description}</p>
        </div>
      
        <div className="flex items-center justify-between text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                <span>Deadline: {deadline}</span>
            </div>
        </div>

        <div>
            <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium text-muted-foreground">Progress</span>
                <span className="text-sm font-semibold">{progress}%</span>
            </div>
            <ProgressDots progress={progress} />
        </div>

        <div className="flex justify-between text-sm">
            <p className="text-muted-foreground">Start Date: <span className="font-semibold text-foreground">{startDate}</span></p>
            <p className="text-muted-foreground">Priority: <span className="font-semibold text-foreground">{priority}</span></p>
        </div>

        <div className="border-t border-border pt-4 flex justify-between items-center">
            <TeamAvatars team={team} />
            <div className="flex gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1.5">
                    <Briefcase className="h-4 w-4" />
                    <span>{tasks} tasks</span>
                </div>
                <div className="flex items-center gap-1.5">
                    <Activity className="h-4 w-4" />
                    <span>{activities} activities</span>
                </div>
            </div>
        </div>
      </CardContent>
    </Card>
  )
}
