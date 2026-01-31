"use client";

import * as React from "react";
import type { ChatSession } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Plus, Trash2, MessageSquare, History } from "lucide-react";
import {
  SidebarGroup,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarMenuAction,
} from "@/components/ui/sidebar";

interface ChatHistorySidebarProps {
  history: ChatSession[];
  activeChatId?: string;
  onSelectChat: (id: string) => void;
  onNewChat: () => void;
  onDeleteChat: (id: string) => void;
}

export function ChatHistorySidebar({
  history,
  activeChatId,
  onSelectChat,
  onNewChat,
  onDeleteChat,
}: ChatHistorySidebarProps) {
  return (
    <div className="flex flex-col h-full">
      <div className="p-2">
        <Button className="w-full" onClick={onNewChat} variant="outline">
          <Plus className="mr-2 h-4 w-4" />
          New Chat
        </Button>
      </div>
      <div className="flex items-center gap-2 text-sm font-medium p-2 text-muted-foreground">
        <History className="h-4 w-4" />
        <span>Chat History</span>
      </div>
      <div className="flex-1 overflow-y-auto px-2">
        <SidebarGroup className="p-0">
          <SidebarMenu>
            {history.length > 0 ? (
              history.map((chat) => (
                <SidebarMenuItem key={chat.id}>
                  <SidebarMenuButton
                    onClick={() => onSelectChat(chat.id)}
                    isActive={chat.id === activeChatId}
                    className="truncate"
                    tooltip={chat.title}
                  >
                    <MessageSquare />
                    <span>{chat.title}</span>
                  </SidebarMenuButton>
                  <SidebarMenuAction
                    onClick={(e) => {
                      e.stopPropagation();
                      onDeleteChat(chat.id);
                    }}
                    aria-label="Delete chat"
                    showOnHover
                  >
                    <Trash2 />
                  </SidebarMenuAction>
                </SidebarMenuItem>
              ))
            ) : (
              <p className="text-xs text-muted-foreground p-2 text-center">
                No recent chats.
              </p>
            )}
          </SidebarMenu>
        </SidebarGroup>
      </div>
    </div>
  );
}
