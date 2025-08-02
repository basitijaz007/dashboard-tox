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
        {team.map((avatar, index) => (
          <Avatar key={index} className="h-8 w-8 -ml-2 border-2 border-card">
            <AvatarImage src={`https://placehold.co/32x32.png`} alt="Team member" data-ai-hint="person face" />
            <AvatarFallback>{avatar}</AvatarFallback>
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
            <div key={index} className="grid grid-cols-5 items-center gap-4 p-3 rounded-lg bg-muted/50">
              <p className="font-medium col-span-1">{meeting.day}</p>
              <p className={`${timeColors[meeting.time]} font-semibold col-span-1`}>{meeting.time}</p>
              <p className="text-muted-foreground col-span-1">{meeting.duration}</p>
              <div className="col-span-1">
                <TeamAvatars team={meeting.team} />
              </div>
              <div className="col-span-1 flex justify-end">
                <button className="p-2 rounded-full bg-green-100 text-green-600 hover:bg-green-200">
                    <Phone className="h-5 w-5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
