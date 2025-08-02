import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Video } from "lucide-react";

export function CallMeetingCard() {
  return (
    <Card className="bg-blue-500 text-white p-6 rounded-2xl flex flex-col justify-between h-full relative overflow-hidden">
       <div className="absolute -right-10 -bottom-10 text-white/20">
        <svg width="200" height="200" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path>
        </svg>
      </div>

      <div className="relative z-10">
        <h2 className="text-4xl font-bold leading-tight">
          Call Meeting<br />Today
        </h2>

        <div className="flex items-center gap-3 mt-4">
          <Avatar className="h-12 w-12 border-2 border-white">
            <AvatarImage src="https://placehold.co/48x48.png" alt="David Chua" data-ai-hint="man portrait" />
            <AvatarFallback>DC</AvatarFallback>
          </Avatar>
          <div>
            <p className="font-semibold">David Chua</p>
            <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-green-400"></span>
                <span className="text-xs">Online</span>
            </div>
          </div>
        </div>
      </div>
      
      <div className="relative z-10 mt-6">
        <Button variant="secondary" className="w-full bg-white text-blue-500 hover:bg-gray-100">
          Join Meeting Now
          <Video className="ml-2 h-5 w-5" />
        </Button>
      </div>
    </Card>
  )
}
