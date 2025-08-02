import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardDescription,
} from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

const salesData = [
  { name: "Olivia Martin", email: "olivia.martin@email.com", amount: "+$1,999.00", fallback: "OM", avatar: "https://placehold.co/40x40.png" },
  { name: "Jackson Lee", email: "jackson.lee@email.com", amount: "+$39.00", fallback: "JL", avatar: "https://placehold.co/40x40.png" },
  { name: "Isabella Nguyen", email: "isabella.nguyen@email.com", amount: "+$299.00", fallback: "IN", avatar: "https://placehold.co/40x40.png" },
  { name: "William Kim", email: "will@email.com", amount: "+$99.00", fallback: "WK", avatar: "https://placehold.co/40x40.png" },
  { name: "Sofia Davis", email: "sofia.davis@email.com", amount: "+$39.00", fallback: "SD", avatar: "https://placehold.co/40x40.png" },
]

export function RecentSales() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>New Customers</CardTitle>
        <CardDescription>You made 265 sales this month.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {salesData.map((sale, index) => (
          <div key={index} className="flex items-center gap-4">
            <Avatar className="h-9 w-9">
              <AvatarImage src={sale.avatar} alt="Avatar" data-ai-hint="user avatar" />
              <AvatarFallback>{sale.fallback}</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <p className="text-sm font-medium leading-none">{sale.name}</p>
              <p className="text-sm text-muted-foreground">{sale.email}</p>
            </div>
            <div className="font-medium">{sale.amount}</div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
