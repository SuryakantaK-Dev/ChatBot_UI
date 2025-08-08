import React, { useState, useEffect } from 'react';
import { Search, MessageCircle, Plus, ChevronLeft } from 'lucide-react';
import { Session } from '../types';

interface SidebarProps {
  currentSession: string;
  onSessionChange: (sessionId: string) => void;
  onNewChat: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentSession, onSessionChange, onNewChat }) => {
  const [sessions, setSessions] = useState<Session[]>([]);
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    loadSessions();
  }, []);

  const loadSessions = async () => {
    try {
      const response = await fetch('http://localhost:3001/api/sessions');
      const data = await response.json();
      setSessions(data);
    } catch (error) {
      console.error('Error loading sessions:', error);
    }
  };

  const filteredSessions = sessions.filter(session =>
    session.session_id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className={`bg-white border-r border-gray-200 flex flex-col transition-all duration-300 ${
      isCollapsed ? 'w-16' : 'w-64'
    }`}>
      {/* Header */}
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center justify-between">
          {!isCollapsed && (
            <div className="flex items-center space-x-2">
              <div className="text-2xl font-bold text-gray-800">WISSEN</div>
              <div className="text-2xl font-bold text-blue-600">W</div>
            </div>
          )}
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="p-1 rounded-md hover:bg-gray-100"
          >
            <ChevronLeft className={`w-4 h-4 transition-transform ${isCollapsed ? 'rotate-180' : ''}`} />
          </button>
        </div>
      </div>

      {/* Search */}
      {!isCollapsed && (
        <div className="p-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>
      )}

      {/* Chat History */}
      <div className="flex-1 overflow-y-auto">
        {!isCollapsed && (
          <div className="px-4 py-2">
            <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
              Chats
            </h3>
          </div>
        )}
        
        <div className="space-y-1">
          {filteredSessions.map((session) => (
            <button
              key={session.session_id}
              onClick={() => onSessionChange(session.session_id)}
              className={`w-full text-left px-4 py-2 text-sm font-medium transition-colors duration-200 ${
                currentSession === session.session_id
                  ? 'bg-blue-100 text-blue-700'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              {!isCollapsed && (
                <div className="flex items-center space-x-2">
                  <MessageCircle className="w-4 h-4" />
                  <span className="truncate">
                    {session.session_id === 'my-session-007' 
                      ? 'Client Engagement Overview'
                      : session.session_id === 'session-1428'
                      ? 'Project Milestones'
                      : session.session_id === 'session-1429'
                      ? 'Team Collab Insights'
                      : session.session_id === 'session-1430'
                      ? 'Weekly Progress Summary'
                      : session.session_id === 'session-1450'
                      ? 'Feedback and Adjustments Log'
                      : `Session ${session.session_id}`
                    }
                  </span>
                </div>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* New Chat Button */}
      <div className="p-4 border-t border-gray-200">
        <button
          onClick={onNewChat}
          className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors duration-200 flex items-center justify-center space-x-2"
        >
          {!isCollapsed && <Plus className="w-4 h-4" />}
          {!isCollapsed && <span>New Chat</span>}
        </button>
      </div>
    </div>
  );
};

export default Sidebar;