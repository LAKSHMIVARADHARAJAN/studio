"use client";

import { Card } from "@/components/ui/card";
import { CampusConnectLogo } from "@/components/icons";
import { Lightbulb, BookOpen, GraduationCap, Banknote, FileText } from "lucide-react";

interface WelcomeViewProps {
  topics: string[];
  onTopicSelect: (topic: string) => void;
}

const topicIcons: { [key: string]: React.ElementType } = {
    "Admission Details": GraduationCap,
    "Department Details": BookOpen,
    "Scholarships": Banknote,
    "Fee Structure": Banknote,
    "Hall Ticket and Results": FileText,
    "Bonafide Certificate": FileText,
    "Academic Support": Lightbulb,
};


export function WelcomeView({ topics, onTopicSelect }: WelcomeViewProps) {
  return (
    <div className="flex flex-col items-center justify-center min-h-full p-4 text-center">
      <div className="flex-grow flex flex-col items-center justify-center">
        <CampusConnectLogo className="h-16 w-16 text-primary mb-4" />
        <h1 className="text-3xl font-bold tracking-tight text-foreground">
          Hello, Student!
        </h1>
        <p className="mt-2 text-lg text-muted-foreground">
          How can I help you today?
        </p>
      </div>

      <div className="w-full max-w-3xl pb-24">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {topics.map((topic, index) => {
             const Icon = topicIcons[topic] || Lightbulb;
             return(
            <Card
              key={index}
              onClick={() => onTopicSelect(topic)}
              className="p-4 flex flex-col items-start gap-2 cursor-pointer hover:bg-muted/50 hover:shadow-lg transition-all transform hover:-translate-y-1"
            >
                <Icon className="h-6 w-6 text-primary"/>
              <h3 className="font-semibold text-left">{topic}</h3>
            </Card>
          )})}
        </div>
      </div>
    </div>
  );
}
