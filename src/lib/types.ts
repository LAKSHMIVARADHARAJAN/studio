export type Message = {
  id: string;
  role: "user" | "assistant";
  content: string;
};

export type ChatSession = {
  id:string;
  title: string;
  messages: Message[];
  createdAt: string;
};

export type Student = {
    name: string;
    studentId: string;
    program: string;
    grades: Record<string, any>;
};
