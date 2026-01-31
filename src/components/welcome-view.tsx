"use client";

import { Card } from "@/components/ui/card";
import { CampusConnectLogo } from "@/components/icons";
import { 
    Building2,
    DollarSign,
    GraduationCap,
    FileText,
    Ticket,
    LifeBuoy,
    FileBadge 
} from "lucide-react";

interface WelcomeViewProps {
  onTopicSelect: (topic: string) => void;
}

const TOPICS = [
    { title: 'Department Details', icon: Building2, question: 'Tell me about the available departments.' },
    { title: 'Fees Details', icon: DollarSign, question: 'What are the fees for different programs?' },
    { title: 'Scholarship Details', icon: GraduationCap, question: 'Are there any scholarships available?' },
    { title: 'Admission Details', icon: FileText, question: 'What is the admission process?' },
    { title: 'Hallticket & Result', icon: Ticket, question: 'How can I get my hall ticket or check my result?' },
    { title: 'Academic Support', icon: LifeBuoy, question: 'What kind of academic support is offered?' },
    { title: 'Bonafide Certificate', icon: FileBadge, question: 'How do I apply for a bonafide certificate?' },
];

export function WelcomeView({ onTopicSelect }: WelcomeViewProps) {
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

      <div className="w-full max-w-4xl">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {TOPICS.map((topic) => {
             const Icon = topic.icon;
             return(
            <Card
              key={topic.title}
              onClick={() => onTopicSelect(topic.question)}
              className="p-4 flex flex-col items-start gap-2 cursor-pointer hover:bg-muted/50 hover:shadow-lg transition-all transform hover:-translate-y-1"
            >
                <Icon className="h-6 w-6 text-primary"/>
              <h3 className="font-semibold text-left">{topic.title}</h3>
            </Card>
          )})}
        </div>
      </div>
    </div>
  );
}
