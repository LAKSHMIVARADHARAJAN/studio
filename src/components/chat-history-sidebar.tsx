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
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { ChevronDown } from "lucide-react";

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
  const [isOpen, setIsOpen] = React.useState(true);

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 overflow-y-auto p-2">
        <Collapsible open={isOpen} onOpenChange={setIsOpen}>
          <CollapsibleTrigger className="flex items-center justify-between gap-2 text-sm font-medium w-full p-2 hover:bg-sidebar-accent rounded-md">
            <div className="flex items-center gap-2">
              <History className="h-4 w-4" />
              <span>Chat History</span>
            </div>
            <ChevronDown
              className={`h-4 w-4 transition-transform ${
                isOpen ? "rotate-180" : ""
              }`}
            />
          </CollapsibleTrigger>
          <CollapsibleContent className="space-y-2 pt-2">
            <div className="px-2">
              <Button className="w-full" onClick={onNewChat} variant="outline">
                <Plus className="mr-2 h-4 w-4" />
                New Chat
              </Button>
            </div>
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
          </CollapsibleContent>
        </Collapsible>
      </div>
    </div>
  );
}
