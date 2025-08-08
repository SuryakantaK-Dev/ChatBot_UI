import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import ChatInterface from './components/ChatInterface';
import DocumentViewer from './components/DocumentViewer';
import DocumentList from './components/DocumentList';
import { ChatMessage, Document, ChatResponse } from './types';

const App: React.FC = () => {
  const [currentSession, setCurrentSession] = useState<string>('my-session-007');
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([]);
  const [documents, setDocuments] = useState<Document[]>([]);
  const [selectedDocument, setSelectedDocument] = useState<Document | null>(null);
  const [showDocumentList, setShowDocumentList] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    loadDocuments();
    loadChatHistory();
  }, [currentSession]);

  const loadDocuments = async () => {
    try {
      const response = await fetch('http://localhost:3001/api/documents', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
      });
      const data = await response.json();
      setDocuments(data);
    } catch (error) {
      console.error('Error loading documents:', error);
    }
  };

  const loadChatHistory = async () => {
    try {
      const response = await fetch(`http://localhost:3001/api/chat-history/${currentSession}`);
      const data = await response.json();
      const parsedHistory = data.map((item: any) => {
        const message = JSON.parse(item.message);
        return {
          id: item.id,
          type: message.type,
          content: message.content,
          timestamp: new Date().toISOString(),
        };
      });
      setChatHistory(parsedHistory);
    } catch (error) {
      console.error('Error loading chat history:', error);
    }
  };

  const handleSendMessage = async (message: string) => {
    if (!message.trim()) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      type: 'human',
      content: message,
      timestamp: new Date().toISOString(),
    };

    setChatHistory(prev => [...prev, userMessage]);
    setIsLoading(true);

    try {
      const response = await fetch('http://localhost:3001/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          chatInput: message,
          sessionId: currentSession,
        }),
      });

      const data: ChatResponse = await response.json();
      
      // Parse the JSON response
      const parsedOutput = JSON.parse(data.output.replace(/```json\n|\n```/g, ''));
      
      const aiMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        type: 'ai',
        content: parsedOutput.answer,
        timestamp: new Date().toISOString(),
        documentInfo: parsedOutput.FileID ? {
          fileId: parsedOutput.FileID,
          fileName: parsedOutput.FileName,
          fileLink: parsedOutput.FileLink,
          from: parsedOutput.From,
          to: parsedOutput.To,
        } : undefined,
      };

      setChatHistory(prev => [...prev, aiMessage]);

      // Save messages to database
      await fetch('http://localhost:3001/api/chat-history', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          session_id: currentSession,
          message: userMessage,
        }),
      });

      await fetch('http://localhost:3001/api/chat-history', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          session_id: currentSession,
          message: aiMessage,
        }),
      });

    } catch (error) {
      console.error('Error sending message:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDocumentSelect = (document: Document) => {
    setSelectedDocument(document);
    setShowDocumentList(false);
  };

  const handleCloseDocument = () => {
    setSelectedDocument(null);
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar
        currentSession={currentSession}
        onSessionChange={setCurrentSession}
        onNewChat={() => {
          const newSession = `session-${Date.now()}`;
          setCurrentSession(newSession);
          setChatHistory([]);
        }}
      />
      
      <div className="flex-1 flex flex-col">
        <div className="flex-1 flex">
          <div className="flex-1 flex flex-col">
            <ChatInterface
              chatHistory={chatHistory}
              onSendMessage={handleSendMessage}
              isLoading={isLoading}
              onViewDocuments={() => setShowDocumentList(true)}
            />
          </div>
          
          {showDocumentList && (
            <DocumentList
              documents={documents}
              onDocumentSelect={handleDocumentSelect}
              onClose={() => setShowDocumentList(false)}
            />
          )}
          
          {selectedDocument && (
            <DocumentViewer
              document={selectedDocument}
              onClose={handleCloseDocument}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default App;