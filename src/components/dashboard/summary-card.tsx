import { Badge } from "@/components/ui/badge"

type SummaryCardProps = {
  icon: React.ReactNode;
  title: string
  value: string
  change: string
  badgeVariant: "default" | "secondary" | "destructive" | "outline" | "info" | "success" | "warning";
}

export function SummaryCard({ icon, title, value, change, badgeVariant }: SummaryCardProps) {
  return (
    <div className="flex items-center gap-4 p-4 rounded-lg bg-card shadow-sm">
      {icon}
      <div className="flex flex-col items-start gap-1">
        <Badge variant={badgeVariant} className="font-medium">{title}</Badge>
        <p className="text-2xl font-bold">{value}</p>
        <p className="text-xs text-muted-foreground">{change}</p>
      </div>
    </div>
  )
}
