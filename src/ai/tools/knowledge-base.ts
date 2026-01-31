/**
 * @fileoverview Defines a Genkit tool for searching the Firestore knowledge base.
 */
'use server';

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { collection, getDocs, query, where } from 'firebase/firestore';
import { db } from '@/ai/lib/firestore';

export const knowledgeBaseLookup = ai.defineTool(
  {
    name: 'knowledgeBaseLookup',
    description: 'Searches the university knowledge base for an answer to a given question.',
    inputSchema: z.object({
      question: z.string().describe("The user's question to search for."),
    }),
    outputSchema: z.string(),
  },
  async (input) => {
    try {
      const knowledgeCollection = collection(db, 'knowledge');
      // Simple query: find a document where the 'question' field exactly matches.
      // For a real app, a more advanced search (like Algolia or a vector DB) would be better.
      const q = query(knowledgeCollection, where('question', '==', input.question));

      const querySnapshot = await getDocs(q);

      if (!querySnapshot.empty) {
        // Return the answer from the first matching document.
        const doc = querySnapshot.docs[0];
        return doc.data().answer;
      }

      // Try a more flexible query, searching for keywords. This is very basic.
      // A full-text search solution would be more robust.
      const allDocsSnapshot = await getDocs(knowledgeCollection);
      const lowercasedQuestion = input.question.toLowerCase();
      
      for (const doc of allDocsSnapshot.docs) {
        const docQuestion = doc.data().question?.toLowerCase();
        if (docQuestion && lowercasedQuestion.includes(docQuestion)) {
            return doc.data().answer;
        }
      }

    } catch (error) {
      console.error('Error querying knowledge base:', error);
      return `An error occurred while searching our knowledge base.`;
    }
    
    return 'No specific information found.';
  }
);
