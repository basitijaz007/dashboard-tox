import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Video } from "lucide-react";

export function CallMeetingCard() {
  return (
    <Card className="bg-blue-500 text-white p-6 rounded-2xl flex flex-col justify-between h-full relative overflow-hidden">
       <div className="absolute -right-10 -bottom-10 text-white/20">
        <svg width="200" height="200" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
            <path d="M21 8V17C21 18.1046 20.1046 19 19 19H5C3.89543 19 3 18.1046 3 17V7C3 5.89543 3.89543 5 5 5H14L17 8H21Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
            <path d="M12 15L15 12.5L12 10V15Z" fill="currentColor"/>
        </svg>
      </div>

      <div className="relative z-10">
        <h2 className="text-4xl font-bold leading-tight">Call Meeting Today</h2>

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
