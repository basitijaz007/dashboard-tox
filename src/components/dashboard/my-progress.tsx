"use client"
import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts"
import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

const data = [
  { name: "Completed", value: 54, color: "#2196F3" },
  { name: "On Progress", value: 24, color: "#C084FC" },
  { name: "Remaining", value: 18, color: "#E0E0E0" },
]

const total = data.reduce((acc, item) => acc + item.value, 0);
const completedPercentage = Math.round((data.find(d => d.name === "Completed")!.value / total) * 100);

export function MyProgress() {
    const [isClient, setIsClient] = React.useState(false)

    React.useEffect(() => {
        setIsClient(true)
    }, [])

    if (!isClient) {
        return null
    }

  return (
    <Card className="shadow-md bg-primary text-primary-foreground h-full">
        <CardContent className="p-6 flex flex-col h-full">
            <div className="flex items-center gap-4">
                <Avatar className="h-16 w-16 border-4 border-white/50">
                <AvatarImage src="https://placehold.co/64x64.png" alt="Lussa Wood" data-ai-hint="woman portrait" />
                <AvatarFallback>LW</AvatarFallback>
                </Avatar>
                <div>
                <h3 className="text-lg font-bold">Lussa Wood</h3>
                <p className="text-sm text-primary-foreground/80">You've almost reached your goal. 75% of your goals are completed just complete 25% of remaining goals to achieve your target.</p>
                </div>
            </div>

            <div className='flex-grow flex flex-col justify-center'>
                <Card className="shadow-md bg-card text-card-foreground mt-4">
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
                            startAngle={180}
                            endAngle={0}
                            dataKey="value"
                            stroke="none"
                            >
                            {data.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                            </Pie>
                        </PieChart>
                        </ResponsiveContainer>
                        <div className="absolute inset-0 flex items-center justify-center -translate-y-4">
                            <span className="text-4xl font-bold">{completedPercentage}%</span>
                        </div>
                    </div>
                    <div className="flex justify-around mt-[-2rem] text-center">
                        {data.map(item => (
                            <div key={item.name}>
                                <p className="text-2xl font-bold">{item.name === "Still Waiting" ? `$${item.value}` : item.value}</p>
                                <div className='flex items-center gap-2'>
                                    <span className="h-2 w-2 rounded-full" style={{backgroundColor: item.color}}/>
                                    <p className="text-sm text-muted-foreground">{item.name}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                    </CardContent>
                </Card>
            </div>
        </CardContent>
    </Card>
  )
}
