import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"
import { Label, Pie, PieChart } from "recharts"

const chartData = [
  { task: "Task Done", value: 72, fill: "hsl(var(--primary))" },
  { task: "On Progress", value: 18, fill: "hsl(var(--accent))" },
  { task: "Still Waiting", value: 10, fill: "hsl(var(--muted))" },
]

const chartConfig = {
  value: {
    label: "Value",
  },
  "Task Done": {
    label: "Task Done",
  },
  "On Progress": {
    label: "On Progress",
  },
  "Still Waiting": {
    label: "Still Waiting",
  },
}

export function MyProgress() {
  return (
    <Card className="bg-primary text-primary-foreground">
      <CardContent className="p-6">
        <div className="flex items-center gap-4">
          <Avatar className="h-20 w-20 border-4 border-white">
            <AvatarImage src="https://placehold.co/80x80.png" alt="Lussa Wood" data-ai-hint="woman portrait" />
            <AvatarFallback>LW</AvatarFallback>
          </Avatar>
          <div>
            <h3 className="text-xl font-bold">Lussa Wood</h3>
            <p className="text-sm text-primary-foreground/80">You've almost reached your goal. 75% of your goals are completed just complete 25% of remaining goals to achieve your target.</p>
          </div>
        </div>
        <Card className="mt-6 bg-card text-card-foreground">
          <CardHeader>
            <CardTitle>My Progress</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col items-center">
            <div className="h-[200px] w-full">
              <ChartContainer
                config={chartConfig}
                className="mx-auto aspect-square h-full"
              >
                <PieChart>
                  <ChartTooltip
                    cursor={false}
                    content={<ChartTooltipContent hideLabel />}
                  />
                  <Pie
                    data={chartData}
                    dataKey="value"
                    nameKey="task"
                    innerRadius={60}
                    strokeWidth={5}
                    startAngle={90}
                    endAngle={450}
                  >
                     <Label
                      content={({ viewBox }) => {
                        if (viewBox && "cx" in viewBox && "cy" in viewBox) {
                          return (
                            <text
                              x={viewBox.cx}
                              y={viewBox.cy}
                              textAnchor="middle"
                              dominantBaseline="middle"
                            >
                              <tspan
                                x={viewBox.cx}
                                y={viewBox.cy}
                                className="fill-foreground text-4xl font-bold"
                              >
                                {chartData[0].value.toLocaleString()}%
                              </tspan>
                            </text>
                          )
                        }
                      }}
                    />
                  </Pie>
                </PieChart>
              </ChartContainer>
            </div>
            <div className="mt-4 flex w-full justify-around">
              <div className="text-center">
                <p className="text-2xl font-bold">54</p>
                <p className="text-sm text-muted-foreground flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-primary"></span>
                  Task Done
                </p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold">24</p>
                <p className="text-sm text-muted-foreground flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-accent"></span>
                  On Progress
                </p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold">$18</p>
                <p className="text-sm text-muted-foreground flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-muted"></span>
                  Still Waiting
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </CardContent>
    </Card>
  )
}
