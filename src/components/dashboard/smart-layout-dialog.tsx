"use client"
import { useEffect, useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { Bot, Loader2 } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { handleAdjustLayout, type FormState } from '@/app/actions';

const initialState: FormState = {
  message: '',
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Bot className="mr-2 h-4 w-4" />}
      Adjust Layout
    </Button>
  );
}

type SmartLayoutDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function SmartLayoutDialog({ open, onOpenChange }: SmartLayoutDialogProps) {
  const [state, formAction] = useActionState(handleAdjustLayout, initialState);
  const { toast } = useToast();

  useEffect(() => {
    if (state.message && !state.data) {
       toast({
        variant: "destructive",
        title: "Error",
        description: state.message,
      });
    }
  }, [state, toast]);

  const currentLayout = JSON.stringify({
      widgets: ["SummaryCards", "OverviewChart", "RecentSales", "RecentProjects"],
      positions: {
        SummaryCards: "top",
        OverviewChart: "main-left",
        RecentSales: "main-right",
        RecentProjects: "bottom",
      }
  }, null, 2);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Smart Layout Adjustment</DialogTitle>
          <DialogDescription>
            Describe your preferences and common tasks, and our AI will suggest an optimized layout for you.
          </DialogDescription>
        </DialogHeader>
        
        {state.data ? (
          <div className="space-y-4">
            <div>
              <h3 className="font-semibold">Suggested Layout</h3>
              <pre className="mt-2 w-full rounded-md bg-muted p-4 text-sm overflow-x-auto">
                <code>{state.data.adjustedLayout}</code>
              </pre>
            </div>
            <div>
              <h3 className="font-semibold">Explanation</h3>
              <p className="text-sm text-muted-foreground mt-2">{state.data.explanation}</p>
            </div>
          </div>
        ) : (
          <form action={formAction}>
            <div className="grid gap-4 py-4">
              <div className="grid w-full gap-1.5">
                <Label htmlFor="userPreferences">Your Preferences</Label>
                <Textarea
                  id="userPreferences"
                  name="userPreferences"
                  placeholder="e.g., I focus on sales metrics in the morning and project status in the afternoon."
                  required
                />
                 {state.issues && <p className="text-sm font-medium text-destructive">{state.issues.join(', ')}</p>}
              </div>
              <input type="hidden" name="currentLayout" value={currentLayout} />
            </div>
            <DialogFooter>
              <SubmitButton />
            </DialogFooter>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
