import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Phone } from "lucide-react";

const meetingData = [
  { day: "Today", time: "Morning", duration: "2 Hour", team: ["1", "2", "3", "4"] },
  { day: "Tuesday", time: "Evening", duration: "5 Hour", team: ["1", "2", "3"] },
  { day: "Wednesday", time: "Morning", duration: "4 Hour", team: ["1", "2", "3", "4", "5"] },
  { day: "Thursday", time: "Evening", duration: "3 Hour", team: ["1", "2"] },
];

const timeColors: { [key: string]: string } = {
  Morning: "text-teal-500",
  Evening: "text-purple-500",
};

function TeamAvatars({ team }: { team: string[] }) {
    return (
      <div className="flex items-center">
        {team.map((_, index) => (
          <Avatar key={index} className="h-8 w-8 -ml-3 border-2 border-background bg-gray-200">
            <AvatarImage src={`https://placehold.co/32x32.png`} alt="Team member" data-ai-hint="person face" />
            <AvatarFallback></AvatarFallback>
          </Avatar>
        ))}
      </div>
    );
  }

export function LastMeetingList() {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Last Meeting</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {meetingData.map((meeting, index) => (
            <div key={index} className="flex items-center gap-4 p-3 rounded-lg bg-muted/30">
              <div className="w-24 font-medium">{meeting.day}</div>
              <div className="flex-1 flex items-center gap-4">
                <div className="w-20">
                    <p className={`${timeColors[meeting.time]} text-sm font-medium`}>{meeting.time}</p>
                </div>
                <p className="text-muted-foreground text-sm">{meeting.duration}</p>
              </div>
              <TeamAvatars team={meeting.team} />
              <Button variant="ghost" size="icon" className="rounded-full bg-green-100 text-green-600 hover:bg-green-200 hover:text-green-700">
                  <Phone className="h-5 w-5" />
              </Button>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
