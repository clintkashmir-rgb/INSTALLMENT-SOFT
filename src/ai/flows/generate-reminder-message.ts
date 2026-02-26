'use server';
/**
 * @fileOverview A Genkit flow to generate personalized reminder messages for customers.
 *
 * - generateReminderMessage - A function that handles the generation of reminder messages.
 * - GenerateReminderMessageInput - The input type for the generateReminderMessage function.
 * - GenerateReminderMessageOutput - The return type for the generateReminderMessage function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateReminderMessageInputSchema = z.object({
  fullName: z.string().describe("The customer's full name."),
  itemName: z.string().describe('The name of the item purchased on installment.'),
  monthlyInstallment: z.number().describe('The monthly installment amount.'),
  remainingBalance: z.number().describe('The total remaining balance for the installment plan.'),
  nextDueDate: z.string().describe('The next due date for an installment payment (e.g., "YYYY-MM-DD").'),
  overdueStatus: z
    .string()
    .describe(
      'The current overdue status of the account (e.g., "due soon", "overdue by 5 days", "overdue by 15 days", "on time").'
    ),
});
export type GenerateReminderMessageInput = z.infer<typeof GenerateReminderMessageInputSchema>;

const GenerateReminderMessageOutputSchema = z.object({
  reminderMessage: z.string().describe('A personalized and contextually appropriate reminder message for the customer.'),
});
export type GenerateReminderMessageOutput = z.infer<typeof GenerateReminderMessageOutputSchema>;

export async function generateReminderMessage(
  input: GenerateReminderMessageInput
): Promise<GenerateReminderMessageOutput> {
  return generateReminderMessageFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateReminderMessagePrompt',
  input: {schema: GenerateReminderMessageInputSchema},
  output: {schema: GenerateReminderMessageOutputSchema},
  prompt: `You are an AI assistant for "GULZAR ALI CORPORATION", a premium installment management system.
Your task is to generate a personalized and polite reminder message for a customer regarding their installment payment.

The message should be clear, concise, and encourage timely payment or provide instructions for overdue situations.
Incorporate the customer's name, item name, monthly installment amount, remaining balance, and the next due date/overdue status.

Customer Details:
- Name: {{{fullName}}}
- Item: {{{itemName}}}
- Monthly Installment: Rs.{{{monthlyInstallment}}}
- Remaining Balance: Rs.{{{remainingBalance}}}
- Payment Status: {{{overdueStatus}}} (Next Due Date: {{{nextDueDate}}})

If the payment is 'due soon' or 'on time', generate a friendly reminder.
If the payment is 'overdue', generate a polite but firm reminder, emphasizing the importance of timely payment and mentioning the overdue period.

Example for 'due soon': "Dear [Customer Name], just a friendly reminder that your installment of Rs.[Amount] for your [Item Name] is due on [Date]. Your remaining balance is Rs.[Balance]. Thank you for your continued business!"
Example for 'overdue by 5 days': "Dear [Customer Name], this is a reminder that your installment of Rs.[Amount] for your [Item Name] was due on [Date] and is now 5 days overdue. Your remaining balance is Rs.[Balance]. Please make your payment as soon as possible to avoid any late fees. Thank you."

Generate the reminder message now:`,
});

const generateReminderMessageFlow = ai.defineFlow(
  {
    name: 'generateReminderMessageFlow',
    inputSchema: GenerateReminderMessageInputSchema,
    outputSchema: GenerateReminderMessageOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    if (!output) {
      throw new Error('Failed to generate reminder message.');
    }
    return output;
  }
);
