import { config } from 'dotenv';
config();

import '@/ai/flows/generate-list-of-frequently-asked-topics.ts';
import '@/ai/flows/summarize-chat-history.ts';
import '@/ai/flows/generate-answer-to-question.ts';