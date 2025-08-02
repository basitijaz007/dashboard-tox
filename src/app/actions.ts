'use server';

import { adjustDashboardLayout } from '@/ai/flows/smart-layout-adjustment';
import type { AdjustDashboardLayoutInput, AdjustDashboardLayoutOutput } from '@/ai/flows/smart-layout-adjustment';
import { z } from 'zod';

const formSchema = z.object({
  userPreferences: z.string().min(10, {
    message: "Please describe your preferences in at least 10 characters.",
  }),
  currentLayout: z.string(),
});

export type FormState = {
  message: string;
  fields?: Record<string, string>;
  issues?: string[];
  data?: AdjustDashboardLayoutOutput;
};

export async function handleAdjustLayout(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const validatedFields = formSchema.safeParse({
    userPreferences: formData.get('userPreferences'),
    currentLayout: formData.get('currentLayout'),
  });

  if (!validatedFields.success) {
    const { errors } = validatedFields.error;
    return {
      message: "Invalid form data.",
      fields: {
        userPreferences: formData.get('userPreferences')?.toString() ?? '',
        currentLayout: formData.get('currentLayout')?.toString() ?? '',
      },
      issues: errors.map((e) => e.message),
    };
  }

  try {
    const result = await adjustDashboardLayout(validatedFields.data as AdjustDashboardLayoutInput);
    return { message: "Layout adjusted successfully.", data: result };
  } catch (error) {
    console.error(error);
    return { message: "An error occurred while adjusting the layout." };
  }
}
