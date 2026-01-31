"use client";

import * as React from "react";
import { useRouter } from 'next/navigation';
import {
  SidebarProvider,
  Sidebar,
  SidebarTrigger,
  SidebarInset,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
} from "@/components/ui/sidebar";
import { useChatHistory } from "@/hooks/use-chat-history";
import { useSpeech } from "@/hooks/use-speech";
import { ChatHistorySidebar } from "@/components/chat-history-sidebar";
import { WelcomeView } from "@/components/welcome-view";
import { ChatMessage } from "@/components/chat-message";
import { ChatInputForm } from "@/components/chat-input-form";
import { ScrollArea } from "@/components/ui/scroll-area";
import type { Message, ChatSession } from "@/lib/types";
import { getAIAnswer } from "@/app/actions";
import { useToast } from "@/hooks/use-toast";
import { Button, buttonVariants } from "@/components/ui/button";
import { Volume2, VolumeX, Trash2 } from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { StaffLoginDialog } from '@/components/staff-login-dialog';
import { useUser, useAuth } from '@/firebase';
import { signOut } from 'firebase/auth';

export default function Home() {
  const {
    history,
    addToHistory,
    updateHistoryEntry,
    deleteHistoryEntry,
    clearHistory,
  } = useChatHistory();

  const [activeChat, setActiveChat] = React.useState<ChatSession | null>(null);
  const [isAiResponding, setIsAiResponding] = React.useState(false);
  const [isAutoPlaying, setIsAutoPlaying] = React.useState(false);
  const scrollAreaRef = React.useRef<HTMLDivElement>(null);

  const { toast } = useToast();
  const {
    isListening,
    transcript,
    startListening,
    stopListening,
    isSpeaking,
    speak,
    cancel,
    speechEnabled,
  } = useSpeech({
    onEnd: () => {
      setIsAutoPlaying(false);
    }
  });
  
  const { user } = useUser();
  const auth = useAuth();
  const router = useRouter();
  const [isLoginDialogOpen, setIsLoginDialogOpen] = React.useState(false);

  const handleLogout = async () => {
    await signOut(auth);
    toast({
      title: 'Logged Out',
    });
    router.push('/');
  };

  React.useEffect(() => {
    if (scrollAreaRef.current) {
        const viewport = scrollAreaRef.current.querySelector('div[data-radix-scroll-area-viewport]');
        if (viewport) {
            viewport.scrollTop = viewport.scrollHeight;
        }
    }
  }, [activeChat?.messages, isAiResponding]);

  const handleNewChat = () => {
    if (isSpeaking) cancel();
    setActiveChat(null);
  };

  const handleSelectChat = (chatId: string) => {
    if (isSpeaking) cancel();
    const chat = history.find((c) => c.id === chatId);
    if (chat) {
      setActiveChat(chat);
    }
  };

  const handleDeleteChat = (chatId: string) => {
    deleteHistoryEntry(chatId);
    if (activeChat?.id === chatId) {
      setActiveChat(null);
    }
  };

  const handleClearHistory = () => {
    if (isSpeaking) cancel();
    clearHistory();
    setActiveChat(null);
    toast({
      title: "Chat History Cleared",
      description: "All your chat sessions have been deleted.",
    });
  };

  const processUserMessage = async (content: string) => {
    if (isAiResponding) return;

    let currentChat = activeChat;
    const userMessage: Message = {
      id: crypto.randomUUID(),
      role: "user",
      content,
    };

    setIsAiResponding(true);

    if (!currentChat) {
      currentChat = {
        id: crypto.randomUUID(),
        title: content.substring(0, 30),
        messages: [],
        createdAt: new Date().toISOString(),
      };
      addToHistory(currentChat);
    }

    const updatedMessages = [...currentChat.messages, userMessage];
    const updatedChat = { ...currentChat, messages: updatedMessages };
    setActiveChat(updatedChat);

    const aiResponseContent = await getAIAnswer(content);
    const aiMessage: Message = {
      id: crypto.randomUUID(),
      role: "assistant",
      content: aiResponseContent,
    };

    const finalMessages = [...updatedMessages, aiMessage];
    const finalChat = { ...updatedChat, messages: finalMessages };
    
    setActiveChat(finalChat);
    updateHistoryEntry(finalChat);
    setIsAiResponding(false);

    if (isAutoPlaying) {
      speak(aiResponseContent);
    }
  };

  const handleSendMessage = (message: string) => {
    if (!message.trim()) return;
    processUserMessage(message.trim());
  };

  const handleTopicSelect = (topic: string) => {
    processUserMessage(topic);
  };
  
  const handleSpeak = (text: string) => {
    if (isSpeaking) {
      cancel();
    }
    speak(text);
  };

  const toggleAutoplay = () => {
    if (!speechEnabled) {
      toast({
        title: "Speech Not Supported",
        description: "Your browser does not support speech synthesis.",
        variant: "destructive",
      });
      return;
    }
    const newAutoplayState = !isAutoPlaying;
    setIsAutoPlaying(newAutoplayState);
    if (isSpeaking) {
      cancel();
    }
    toast({
      title: `Auto-play ${newAutoplayState ? 'Enabled' : 'Disabled'}`,
      description: `AI responses will ${newAutoplayState ? '' : 'not'} be read aloud automatically.`,
    });
  }

  return (
    <SidebarProvider defaultOpen={false}>
      <div className="flex h-screen w-full bg-background">
        <Sidebar>
          <SidebarHeader>
             <Button className="w-full" onClick={handleNewChat}>
              New Chat
            </Button>
          </SidebarHeader>
          <SidebarContent>
            <ChatHistorySidebar
              history={history}
              onSelectChat={handleSelectChat}
              onDeleteChat={handleDeleteChat}
              activeChatId={activeChat?.id}
            />
          </SidebarContent>
          <SidebarFooter>
            {history.length > 0 && (
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button variant="ghost" className="w-full justify-start text-muted-foreground hover:text-destructive">
                    <Trash2 className="mr-2 h-4 w-4" />
                    Clear history
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                    <AlertDialogDescription>
                      This action cannot be undone. This will permanently delete your chat history.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction
                      onClick={handleClearHistory}
                      className={buttonVariants({ variant: "destructive" })}
                    >
                      Delete
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            )}
          </SidebarFooter>
        </Sidebar>
        <SidebarInset className="flex flex-col">
           <header className="flex h-14 items-center gap-4 border-b bg-card px-4 sm:px-6">
            <SidebarTrigger />
            <h1 className="text-lg font-semibold">CampusConnect AI</h1>
            <div className="ml-auto flex items-center gap-4">
                {user ? (
                    <>
                        <Button variant="ghost" onClick={() => router.push('/staff/dashboard')}>Dashboard</Button>
                        <Button variant="outline" onClick={handleLogout}>Logout</Button>
                    </>
                ) : (
                    <Button variant="ghost" onClick={() => setIsLoginDialogOpen(true)}>Staff Portal</Button>
                )}
                {speechEnabled && (
                    <Button variant="ghost" size="icon" onClick={toggleAutoplay} aria-label="Toggle auto-play">
                        {isAutoPlaying ? <Volume2 className="h-5 w-5"/> : <VolumeX className="h-5 w-5" />}
                    </Button>
                )}
            </div>
          </header>
           <main className="flex-1 overflow-hidden relative">
            <ScrollArea className="h-full" ref={scrollAreaRef}>
                <div className="p-4 sm:p-6 space-y-6 pb-24 h-full flex flex-col">
                {!activeChat ? (
                    <WelcomeView onTopicSelect={handleTopicSelect} />
                ) : (
                    <div className="flex-1 space-y-6">
                      {activeChat.messages.map((message) => (
                          <ChatMessage
                          key={message.id}
                          message={message}
                          onSpeak={handleSpeak}
                          isSpeaking={isSpeaking}
                          />
                      ))}
                      {isAiResponding && (
                          <ChatMessage
                          message={{ id: 'thinking', role: 'assistant', content: '...' }}
                          isThinking
                          />
                      )}
                    </div>
                )}
                </div>
            </ScrollArea>
            <ChatInputForm
              onSendMessage={handleSendMessage}
              isSending={isAiResponding}
              isListening={isListening}
              startListening={startListening}
              stopListening={stopListening}
              transcript={transcript}
              speechEnabled={speechEnabled}
            />
           </main>
        </SidebarInset>
      </div>
      <StaffLoginDialog open={isLoginDialogOpen} onOpenChange={setIsLoginDialogOpen} />
    </SidebarProvider>
  );
}
