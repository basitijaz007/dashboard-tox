import type { LucideIcon } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

type SummaryCardProps = {
  icon: LucideIcon
  title: string
  value: string
  change: string
}

export function SummaryCard({ icon: Icon, title, value, change }: SummaryCardProps) {
  return (
    <Card>
      <CardContent className="p-4">
        <div className="flex items-center gap-4">
            <div className="bg-primary/10 p-3 rounded-full">
                <Icon className="h-6 w-6 text-primary" />
            </div>
            <div>
                <p className="text-sm font-medium text-muted-foreground">{title}</p>
                <p className="text-2xl font-bold">{value}</p>
                <p className="text-xs text-muted-foreground">{change}</p>
            </div>
        </div>
      </CardContent>
    </Card>
  )
}
