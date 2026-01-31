'use server';

import {
  answerQuestion,
  AnswerQuestionOutput,
} from '@/ai/flows/generate-answer-to-question';
import {
  summarizeChatHistory,
  SummarizeChatHistoryOutput,
} from '@/ai/flows/summarize-chat-history';


export async function getAIAnswer(question: string): Promise<string> {
  try {
    const {answer}: AnswerQuestionOutput = await answerQuestion({question});
    return answer;
  } catch (error) {
    console.error('Error getting AI answer:', error);
    return "I'm sorry, but I'm having trouble connecting to my knowledge base right now. Please try again in a moment.";
  }
}

export async function getChatSummary(chatHistory: string): Promise<string> {
  try {
    const {summary}: SummarizeChatHistoryOutput = await summarizeChatHistory({
      chatHistory,
    });
    // Return the first line of the summary or a default title.
    return summary.split('\n')[0].replace(/^- /,'') || 'New Chat';
  } catch (error) {
    console.error('Error summarizing chat:', error);
    return 'Chat Summary';
  }
}
