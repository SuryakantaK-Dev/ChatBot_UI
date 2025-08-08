const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const { Pool } = require('pg');
const axios = require('axios');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(helmet());
app.use(cors());
app.use(morgan('combined'));
app.use(express.json());
app.use(express.static('public'));

// Database configuration
const pool = new Pool({
  host: 'ep-soft-silence-a1tggn5x-pooler.ap-southeast-1.aws.neon.tech',
  port: 5432,
  database: 'neondb',
  user: 'neondb_owner',
  password: 'npg_iX47zdZBLomE',
  ssl: {
    rejectUnauthorized: false
  }
});

// Test database connection
pool.query('SELECT NOW()', (err, res) => {
  if (err) {
    console.error('Database connection error:', err);
  } else {
    console.log('Database connected successfully');
  }
});

// API Routes

// Get all documents
app.post('/api/documents', async (req, res) => {
  try {
    const response = await axios.post('http://localhost:5678/webhook/file-load-history');
    res.json(response.data);
  } catch (error) {
    console.error('Error fetching documents:', error);
    res.status(500).json({ error: 'Failed to fetch documents' });
  }
});

// Chat API
app.post('/api/chat', async (req, res) => {
  try {
    const { chatInput, sessionId } = req.body;
    const response = await axios.get(`http://localhost:5678/webhook/chatbot-api`, {
      params: {
        chatInput,
        sessionId
      }
    });
    res.json(response.data);
  } catch (error) {
    console.error('Error in chat API:', error);
    res.status(500).json({ error: 'Failed to process chat request' });
  }
});

// Get chat history by session
app.get('/api/chat-history/:sessionId', async (req, res) => {
  try {
    const { sessionId } = req.params;
    const query = 'SELECT * FROM n8n_chat_histories WHERE session_id = $1 ORDER BY id ASC';
    const result = await pool.query(query, [sessionId]);
    res.json(result.rows);
  } catch (error) {
    console.error('Error fetching chat history:', error);
    res.status(500).json({ error: 'Failed to fetch chat history' });
  }
});

// Get all sessions
app.get('/api/sessions', async (req, res) => {
  try {
    const query = 'SELECT DISTINCT session_id FROM n8n_chat_histories ORDER BY session_id DESC';
    const result = await pool.query(query);
    res.json(result.rows);
  } catch (error) {
    console.error('Error fetching sessions:', error);
    res.status(500).json({ error: 'Failed to fetch sessions' });
  }
});

// Save chat message
app.post('/api/chat-history', async (req, res) => {
  try {
    const { session_id, message } = req.body;
    const query = 'INSERT INTO n8n_chat_histories (session_id, message) VALUES ($1, $2) RETURNING *';
    const result = await pool.query(query, [session_id, JSON.stringify(message)]);
    res.json(result.rows[0]);
  } catch (error) {
    console.error('Error saving chat message:', error);
    res.status(500).json({ error: 'Failed to save chat message' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});