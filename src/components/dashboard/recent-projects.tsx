import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardDescription,
} from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"

const projectsData = [
    { title: "Project Alpha", description: "Developing a new e-commerce platform.", progress: 75 },
    { title: "Project Beta", description: "Mobile app redesign and feature implementation.", progress: 45 },
    { title: "Project Gamma", description: "Data migration to a new cloud infrastructure.", progress: 90 },
]

export function RecentProjects() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Projects</CardTitle>
        <CardDescription>An overview of your recent project activities.</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-6 md:grid-cols-3">
        {projectsData.map((project, index) => (
          <div key={index} className="p-4 border rounded-lg">
            <h3 className="text-lg font-semibold">{project.title}</h3>
            <p className="text-sm text-muted-foreground mt-1 mb-4">{project.description}</p>
            <div className="flex items-center gap-3">
              <Progress value={project.progress} className="h-2 flex-1" />
              <span className="text-sm font-medium text-muted-foreground">{project.progress}%</span>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
