"use client"
import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts"
import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

const data = [
  { name: "Completed", value: 72, color: "#2196F3" },
  { name: "Remaining", value: 28, color: "#E0E0E0" },
]

export function MyProgress() {
    const [isClient, setIsClient] = React.useState(false)

    React.useEffect(() => {
        setIsClient(true)
    }, [])

    if (!isClient) {
        return null
    }

  return (
    <>
      <Card className="shadow-md">
        <CardContent className="p-6">
          <div className="flex items-center gap-4">
            <Avatar className="h-16 w-16">
              <AvatarImage src="https://placehold.co/64x64.png" alt="Lussa Wood" data-ai-hint="woman portrait" />
              <AvatarFallback>LW</AvatarFallback>
            </Avatar>
            <div>
              <h3 className="text-lg font-bold">Lussa Wood</h3>
              <p className="text-sm text-muted-foreground">You've almost reached your goal. 75% of your goals are completed just complete 25% of remaining goals to achieve your target.</p>
            </div>
          </div>
        </CardContent>
      </Card>
      <Card className="shadow-md">
        <CardContent className="p-6">
          <h3 className="text-lg font-bold mb-4 text-center">My Progress</h3>
          <div className="w-full h-48 relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  startAngle={90}
                  endAngle={450}
                  dataKey="value"
                  stroke="none"
                >
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-4xl font-bold">72%</span>
            </div>
          </div>
          <div className="flex justify-around mt-4 text-center">
            <div>
              <p className="text-2xl font-bold">54</p>
              <p className="text-sm text-muted-foreground">Task Done</p>
            </div>
            <div>
              <p className="text-2xl font-bold">24</p>
              <p className="text-sm text-muted-foreground">On Progress</p>
            </div>
            <div>
              <p className="text-2xl font-bold">$18</p>
              <p className="text-sm text-muted-foreground">Still Waiting</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </>
  )
}
