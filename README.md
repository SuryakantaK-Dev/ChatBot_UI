# Wissen Chatbot Application

A modern, full-stack chatbot application with document management and RAG (Retrieval-Augmented Generation) capabilities. Built with React, TypeScript, Node.js, and PostgreSQL.

## Features

- 🤖 **AI-Powered Chat**: Intelligent chatbot with RAG capabilities
- 📄 **Document Management**: View, search, and manage documents
- 🎯 **Document Highlighting**: Answers are highlighted in source documents
- 💾 **Chat History**: Persistent chat sessions with PostgreSQL
- 📱 **Responsive Design**: Modern, clean UI that works on all devices
- 🔍 **Document Search**: Search through all available documents
- 📊 **Session Management**: Organize conversations by sessions

## Tech Stack

### Frontend
- **React 18** with TypeScript
- **Tailwind CSS** for styling
- **Lucide React** for icons
- **React Markdown** for message rendering

### Backend
- **Node.js** with Express
- **PostgreSQL** for chat history
- **Axios** for HTTP requests
- **CORS** and **Helmet** for security

## Quick Start

### Prerequisites
- Node.js 16+ 
- npm or yarn
- PostgreSQL database (Neon.tech)

### Installation

1. **Clone and install dependencies:**
```bash
git clone <repository-url>
cd wissen-chatbot
npm run install-all
```

2. **Start the development servers:**
```bash
npm run dev
```

This will start both the backend server (port 3001) and frontend development server (port 3000).

### Environment Setup

The application is configured to work with your existing APIs:
- Document API: `http://localhost:5678/webhook/file-load-history`
- Chat API: `http://localhost:5678/webhook/chatbot-api`
- Database: Neon.tech PostgreSQL instance

## API Endpoints

### Backend (Port 3001)

- `POST /api/documents` - Get all documents
- `POST /api/chat` - Send chat message
- `GET /api/chat-history/:sessionId` - Get chat history by session
- `GET /api/sessions` - Get all sessions
- `POST /api/chat-history` - Save chat message

## Features in Detail

### 1. Chat Interface
- Real-time messaging with AI
- Message history with user/AI distinction
- Loading states and error handling
- Suggested questions for quick start

### 2. Document Management
- View all available documents
- Document preview with highlighting
- Download functionality
- Close/open document panels

### 3. Document Highlighting
When AI responses reference documents:
- Green highlighting of relevant text
- Click "View Document" to see highlighted content
- Uses "From" and "To" parameters from API response

### 4. Session Management
- Persistent chat sessions
- Session switching in sidebar
- New chat creation
- Search through sessions

### 5. Responsive Design
- Collapsible sidebar
- Mobile-friendly layout
- Modern UI with smooth animations

## Project Structure

```
wissen-chatbot/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── types.ts       # TypeScript definitions
│   │   └── App.tsx        # Main app component
│   └── package.json
├── server/                # Node.js backend
│   ├── index.js          # Express server
│   └── package.json
├── package.json           # Root package.json
└── README.md
```

## Development

### Available Scripts

- `npm run dev` - Start both frontend and backend
- `npm run server` - Start backend only
- `npm run client` - Start frontend only
- `npm run build` - Build for production

### Database Schema

The application expects a PostgreSQL table:
```sql
CREATE TABLE n8n_chat_histories (
  id SERIAL PRIMARY KEY,
  session_id VARCHAR(255) NOT NULL,
  message JSONB NOT NULL
);
```

## Configuration

### Backend Configuration
The server connects to your Neon.tech PostgreSQL instance with the provided credentials.

### Frontend Configuration
The frontend is configured to connect to the backend on `http://localhost:3001`.

## Deployment

### Production Build
```bash
npm run build
```

### Environment Variables
Create a `.env` file in the server directory:
```
PORT=3001
DATABASE_URL=your_database_url
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License - see LICENSE file for details.

## Support

For questions or issues, please create an issue in the repository.