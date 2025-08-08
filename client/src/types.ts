export interface ChatMessage {
  id: string;
  type: 'human' | 'ai';
  content: string;
  timestamp: string;
  documentInfo?: {
    fileId: string;
    fileName: string;
    fileLink: string;
    from: number;
    to: number;
  };
}

export interface Document {
  link: string;
  name: string;
}

export interface ChatResponse {
  output: string;
}

export interface Session {
  session_id: string;
}