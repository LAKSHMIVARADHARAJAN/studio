"use client";

import { cn } from "@/lib/utils";
import type { Message } from "@/lib/types";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Bot, User, Volume2 } from "lucide-react";

interface ChatMessageProps {
  message: Message;
  isThinking?: boolean;
  onSpeak?: (text: string) => void;
  isSpeaking?: boolean;
}

export function ChatMessage({ message, isThinking = false, onSpeak, isSpeaking }: ChatMessageProps) {
  const isUser = message.role === "user";

  return (
    <div
      className={cn(
        "flex items-start gap-4 max-w-2xl mx-auto",
        isUser && "justify-end"
      )}
    >
      {!isUser && (
        <Avatar className="h-9 w-9 border">
          <AvatarFallback>
            <Bot className="h-5 w-5" />
          </AvatarFallback>
        </Avatar>
      )}
      <div
        className={cn(
          "group relative rounded-2xl px-4 py-3 text-card-foreground shadow-md",
          isUser
            ? "bg-primary text-primary-foreground rounded-br-none"
            : "bg-card rounded-bl-none",
            isThinking ? 'animate-pulse' : 'animate-in fade-in'
        )}
      >
        <div className="prose prose-sm text-inherit whitespace-pre-wrap break-words">
            {isThinking ? '...' : message.content}
        </div>
        {!isUser && onSpeak && !isThinking && (
           <Button
             variant="ghost"
             size="icon"
             className={cn(
                "absolute -right-12 top-1/2 -translate-y-1/2 h-7 w-7 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity",
                isSpeaking && 'opacity-100 text-primary'
             )}
             onClick={() => onSpeak(message.content)}
             aria-label="Read message aloud"
           >
             <Volume2 className="h-4 w-4" />
           </Button>
        )}
      </div>
      {isUser && (
        <Avatar className="h-9 w-9 border">
          <AvatarFallback>
            <User className="h-5 w-5" />
          </AvatarFallback>
        </Avatar>
      )}
    </div>
  );
}
