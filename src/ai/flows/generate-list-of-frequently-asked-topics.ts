'use server';

/**
 * @fileOverview A flow that generates a list of frequently asked topics.
 *
 * - generateListOfFrequentlyAskedTopics - A function that generates a list of frequently asked topics.
 * - FrequentlyAskedTopicsOutput - The output type for the generateListOfFrequentlyAskedTopics function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const FrequentlyAskedTopicsOutputSchema = z.array(
  z.string().describe('A frequently asked topic.')
);
export type FrequentlyAskedTopicsOutput = z.infer<
  typeof FrequentlyAskedTopicsOutputSchema
>;

export async function generateListOfFrequentlyAskedTopics(): Promise<{
  topics: FrequentlyAskedTopicsOutput;
}> {
  return generateListOfFrequentlyAskedTopicsFlow({});
}

const prompt = ai.definePrompt({
  name: 'frequentlyAskedTopicsPrompt',
  output: {schema: FrequentlyAskedTopicsOutputSchema},
  prompt: `You are an expert at understanding what information students need from a university.

  Generate a list of the most frequently asked topics that students would ask a university chatbot about. Include topics like: Admission Details, Department Details, Scholarships, Fee Structure, Hall Ticket and Results, Bonafide Certificate, Academic Support.
  Return the topics as a list.
  `,
});

const generateListOfFrequentlyAskedTopicsFlow = ai.defineFlow(
  {
    name: 'generateListOfFrequentlyAskedTopicsFlow',
    inputSchema: z.object({}),
    outputSchema: z.object({topics: FrequentlyAskedTopicsOutputSchema}),
  },
  async () => {
    const {output} = await prompt({});
    return {topics: output!};
  }
);
