"use client";

import { useState, useEffect, useCallback } from "react";
import type { ChatSession, Message } from "@/lib/types";
import { getChatSummary } from "@/app/actions";

const HISTORY_KEY = "campus-connect-ai-chat-history";

export function useChatHistory() {
  const [history, setHistory] = useState<ChatSession[]>([]);

  useEffect(() => {
    try {
      const storedHistory = localStorage.getItem(HISTORY_KEY);
      if (storedHistory) {
        setHistory(JSON.parse(storedHistory));
      }
    } catch (error) {
      console.error("Failed to load chat history from localStorage", error);
    }
  }, []);

  const saveHistory = useCallback((updatedHistory: ChatSession[]) => {
    try {
      setHistory(updatedHistory);
      localStorage.setItem(HISTORY_KEY, JSON.stringify(updatedHistory));
    } catch (error) {
      console.error("Failed to save chat history to localStorage", error);
    }
  }, []);

  const addToHistory = useCallback(
    (newChat: ChatSession) => {
      const updatedHistory = [newChat, ...history];
      saveHistory(updatedHistory);
    },
    [history, saveHistory]
  );
  
  const updateHistoryEntry = useCallback(
    async (updatedChat: ChatSession) => {
      // Don't do anything if there is only 1 message (user's first message)
      if (updatedChat.messages.length < 2) {
        return;
      }
      
      const chatIndex = history.findIndex((chat) => chat.id === updatedChat.id);
      
      if (chatIndex !== -1) {
        const chatToUpdate = history[chatIndex];
        
        // Only update title if it's the first AI response
        if(chatToUpdate.messages.length < 2 && updatedChat.messages.length >= 2){
            const chatHistoryText = updatedChat.messages.map(m => `${m.role}: ${m.content}`).join('\n');
            const summary = await getChatSummary(chatHistoryText);
            updatedChat.title = summary;
        }

        const updatedHistory = [...history];
        updatedHistory[chatIndex] = updatedChat;
        saveHistory(updatedHistory);
      }
    },
    [history, saveHistory]
  );

  const deleteHistoryEntry = useCallback(
    (chatId: string) => {
      const updatedHistory = history.filter((chat) => chat.id !== chatId);
      saveHistory(updatedHistory);
    },
    [history, saveHistory]
  );

  const clearHistory = useCallback(() => {
    saveHistory([]);
  }, [saveHistory]);

  return {
    history,
    addToHistory,
    updateHistoryEntry,
    deleteHistoryEntry,
    clearHistory,
  };
}
