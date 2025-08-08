import React from 'react';
import { User, Bot, FileText, Star, X } from 'lucide-react';
import { ChatMessage } from '../types';
import ReactMarkdown from 'react-markdown';

interface ChatMessageProps {
  message: ChatMessage;
  onDocumentClick?: (documentInfo: NonNullable<ChatMessage['documentInfo']>) => void;
}

const ChatMessageComponent: React.FC<ChatMessageProps> = ({ message, onDocumentClick }) => {
  const isUser = message.type === 'human';

  const handleDocumentClick = () => {
    if (message.documentInfo && onDocumentClick) {
      onDocumentClick(message.documentInfo);
    }
  };

  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div className={`flex items-start space-x-2 max-w-xs lg:max-w-md xl:max-w-lg 2xl:max-w-xl`}>
        {!isUser && (
          <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
            <Bot className="w-4 h-4 text-white" />
          </div>
        )}
        
        <div className={`relative ${isUser ? 'order-2' : 'order-1'}`}>
          <div className={`rounded-lg px-4 py-2 ${
            isUser 
              ? 'bg-blue-600 text-white' 
              : 'bg-gray-100 text-gray-900'
          }`}>
            <div className="prose prose-sm max-w-none">
              <ReactMarkdown
                components={{
                  p: ({ children }) => <p className="mb-2 last:mb-0">{children}</p>,
                  strong: ({ children }) => <strong className="font-semibold">{children}</strong>,
                  ul: ({ children }) => <ul className="list-disc list-inside space-y-1">{children}</ul>,
                  li: ({ children }) => <li>{children}</li>,
                }}
              >
                {message.content}
              </ReactMarkdown>
            </div>
            
            {/* Document Reference */}
            {message.documentInfo && (
              <div className="mt-2 p-2 bg-blue-50 rounded border border-blue-200">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <FileText className="w-4 h-4 text-blue-600" />
                    <span className="text-sm text-blue-700 font-medium">
                      (ref doc {message.documentInfo.fileName})
                    </span>
                  </div>
                  <button
                    onClick={handleDocumentClick}
                    className="text-blue-600 hover:text-blue-700 text-xs underline"
                  >
                    View Document
                  </button>
                </div>
              </div>
            )}
          </div>
          
          {/* AI Response Indicator */}
          {!isUser && message.documentInfo && (
            <div className="absolute -top-1 -right-1">
              <Star className="w-4 h-4 text-blue-600 fill-current" />
            </div>
          )}
          
          {/* Close Button for AI Messages */}
          {!isUser && (
            <button className="absolute -top-1 -right-6 p-1 rounded-full bg-gray-200 hover:bg-gray-300 transition-colors duration-200 opacity-0 group-hover:opacity-100">
              <X className="w-3 h-3 text-gray-600" />
            </button>
          )}
        </div>
        
        {isUser && (
          <div className="w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center flex-shrink-0">
            <User className="w-4 h-4 text-white" />
          </div>
        )}
      </div>
    </div>
  );
};

export default ChatMessageComponent;