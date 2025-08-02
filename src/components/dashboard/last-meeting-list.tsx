import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Phone } from "lucide-react";

const meetingData = [
  { day: "Today", time: "Morning", duration: "2 Hour", team: ["1", "2", "3", "4"] },
  { day: "Tuesday", time: "Evening", duration: "5 Hour", team: ["1", "2", "3", "4"] },
  { day: "Wednesday", time: "Morning", duration: "4 Hour", team: ["1", "2", "3", "4"] },
  { day: "Thursday", time: "Evening", duration: "3 Hour", team: ["1", "2", "3", "4"] },
];

const timeColors: { [key: string]: string } = {
  Morning: "text-teal-500",
  Evening: "text-purple-500",
};

function TeamAvatars({ team }: { team: string[] }) {
    return (
      <div className="flex items-center">
        {team.map((_, index) => (
          <Avatar key={index} className="h-8 w-8 -ml-2 border-2 border-card bg-gray-200">
            <AvatarImage src={`https://placehold.co/32x32.png?text=${32+index}x${32+index}`} alt="Team member" data-ai-hint="person face" />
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
        <div className="space-y-4">
          {meetingData.map((meeting, index) => (
            <div key={index} className="grid grid-cols-[1fr_1fr_1fr_auto_auto] items-center gap-4 p-3 rounded-lg bg-muted/50">
              <p className="font-medium">{meeting.day}</p>
              <p className={`${timeColors[meeting.time]} font-semibold`}>{meeting.time}</p>
              <p className="text-muted-foreground">{meeting.duration}</p>
              <TeamAvatars team={meeting.team} />
              <button className="p-2 rounded-full bg-green-100 text-green-600 hover:bg-green-200">
                  <Phone className="h-5 w-5" />
              </button>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
