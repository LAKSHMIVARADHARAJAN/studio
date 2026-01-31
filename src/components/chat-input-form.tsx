"use client";

import * as React from "react";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Mic, SendHorizontal, Square } from "lucide-react";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";

interface ChatInputFormProps {
  onSendMessage: (message: string) => void;
  isSending: boolean;
  isListening: boolean;
  startListening: () => void;
  stopListening: () => void;
  transcript: string;
  speechEnabled: boolean;
}

export function ChatInputForm({
  onSendMessage,
  isSending,
  isListening,
  startListening,
  stopListening,
  transcript,
  speechEnabled,
}: ChatInputFormProps) {
  const [message, setMessage] = React.useState("");
  const textareaRef = React.useRef<HTMLTextAreaElement>(null);
  const { toast } = useToast();

  React.useEffect(() => {
    setMessage(transcript);
  }, [transcript]);
  
  React.useEffect(() => {
    if (textareaRef.current) {
        textareaRef.current.style.height = "auto";
        textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  }, [message]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim()) {
      onSendMessage(message);
      setMessage("");
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e as any);
    }
  };

  const handleMicClick = () => {
    if (!speechEnabled) {
      toast({
        title: "Speech Not Supported",
        description: "Your browser does not support speech recognition.",
        variant: "destructive",
      });
      return;
    }
    if (isListening) {
      stopListening();
    } else {
      startListening();
    }
  };

  return (
    <div className="absolute bottom-0 left-0 w-full bg-background/80 backdrop-blur-md p-4">
      <div className="relative max-w-2xl mx-auto">
        <form
          onSubmit={handleSubmit}
          className="relative flex w-full items-end"
        >
          {speechEnabled && (
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className={cn("absolute left-2 bottom-2", isListening ? "text-primary" : "text-muted-foreground")}
              onClick={handleMicClick}
              aria-label={isListening ? "Stop listening" : "Start listening"}
            >
              {isListening ? <Square className="h-5 w-5" fill="currentColor" /> : <Mic className="h-5 w-5" />}
            </Button>
          )}
          <Textarea
            ref={textareaRef}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask CampusConnect AI..."
            className="w-full min-h-[48px] max-h-48 resize-none rounded-full border-2 py-3 pr-20 pl-12 shadow-lg"
            rows={1}
            disabled={isSending}
          />
          <Button
            type="submit"
            size="icon"
            className="absolute right-2 bottom-2 rounded-full w-9 h-9"
            disabled={isSending || !message.trim()}
            aria-label="Send message"
          >
            <SendHorizontal className="h-5 w-5" />
          </Button>
        </form>
      </div>
    </div>
  );
}
