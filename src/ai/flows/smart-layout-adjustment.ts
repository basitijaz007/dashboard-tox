'use server';

/**
 * @fileOverview Implements a smart layout adjustment flow that dynamically adjusts dashboard elements for optimal user experience.
 *
 * - adjustDashboardLayout - A function that adjusts the dashboard layout based on user preferences.
 * - AdjustDashboardLayoutInput - The input type for the adjustDashboardLayout function.
 * - AdjustDashboardLayoutOutput - The return type for the adjustDashboardLayout function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AdjustDashboardLayoutInputSchema = z.object({
  userPreferences: z
    .string()
    .describe('A description of the user preferences and usage patterns.'),
  currentLayout: z.string().describe('The current layout of the dashboard.'),
});
export type AdjustDashboardLayoutInput = z.infer<typeof AdjustDashboardLayoutInputSchema>;

const AdjustDashboardLayoutOutputSchema = z.object({
  adjustedLayout: z.string().describe('The adjusted layout of the dashboard.'),
  explanation: z
    .string()
    .describe('An explanation of why the layout was adjusted in this way.'),
});
export type AdjustDashboardLayoutOutput = z.infer<typeof AdjustDashboardLayoutOutputSchema>;

export async function adjustDashboardLayout(
  input: AdjustDashboardLayoutInput
): Promise<AdjustDashboardLayoutOutput> {
  return adjustDashboardLayoutFlow(input);
}

const adjustDashboardLayoutPrompt = ai.definePrompt({
  name: 'adjustDashboardLayoutPrompt',
  input: {schema: AdjustDashboardLayoutInputSchema},
  output: {schema: AdjustDashboardLayoutOutputSchema},
  prompt: `You are an AI assistant that helps users optimize their dashboard layout based on their usage patterns and preferences.

You will receive the user's preferences and the current dashboard layout. Based on this information, you will suggest an adjusted layout that improves the user experience.

User Preferences: {{{userPreferences}}}
Current Layout: {{{currentLayout}}}

Adjusted Layout:`,
});

const adjustDashboardLayoutFlow = ai.defineFlow(
  {
    name: 'adjustDashboardLayoutFlow',
    inputSchema: AdjustDashboardLayoutInputSchema,
    outputSchema: AdjustDashboardLayoutOutputSchema,
  },
  async input => {
    const {output} = await adjustDashboardLayoutPrompt(input);
    return output!;
  }
);
