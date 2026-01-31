/**
 * @fileoverview Defines a Genkit tool for searching the Firestore knowledge base.
 */
'use server';

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { collection, getDocs, query } from 'firebase/firestore';
import { db } from '@/ai/lib/firestore';

// The public collections to be searched.
const PUBLIC_COLLECTIONS = [
  'Department_details',
  'Fees_details',
  'Scholarship_details',
  'University_Records',
  'admission_details',
];

export const universityInfoLookup = ai.defineTool(
  {
    name: 'universityInfoLookup',
    description: 'Searches the university knowledge base for information on departments, fees, scholarships, admissions, and general university records.',
    inputSchema: z.object({
      question: z.string().describe("The user's question to search for."),
    }),
    outputSchema: z.string(),
  },
  async (input) => {
    const results: string[] = [];
    const lowercasedQuestion = input.question.toLowerCase();
    const questionKeywords = lowercasedQuestion.split(/\s+/).filter(k => k.length > 2); // get keywords

    try {
      for (const collectionName of PUBLIC_COLLECTIONS) {
        const collectionRef = collection(db, collectionName);
        const snapshot = await getDocs(collectionRef);
        
        if (snapshot.empty) {
          continue;
        }

        snapshot.forEach(doc => {
          const data = doc.data();
          let documentText = '';
          let isMatch = false;

          // Concatenate all string fields into a single searchable text block.
          Object.values(data).forEach(value => {
            if (typeof value === 'string') {
              documentText += value.toLowerCase() + ' ';
            }
          });

          // Check if the document text contains any of the question keywords.
          if (questionKeywords.some(keyword => documentText.includes(keyword))) {
            isMatch = true;
          }
          
          // Also check if the document text contains the full question for broader matches.
          if(documentText.includes(lowercasedQuestion)){
            isMatch = true;
          }

          if (isMatch) {
            const formattedResult = `Found in ${collectionName}: ${JSON.stringify(data)}`;
            results.push(formattedResult);
          }
        });
      }

      if (results.length > 0) {
        return `Based on the university's knowledge base, here is what I found:\n${results.join('\n')}`;
      }

    } catch (error) {
      console.error('Error querying university knowledge base:', error);
      return `An error occurred while searching our knowledge base. Please check the Firestore setup and security rules. Error: ${error instanceof Error ? error.message : String(error)}`;
    }
    
    return 'No specific information was found in the university knowledge base regarding that question.';
  }
);
