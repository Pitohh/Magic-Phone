import express from 'express';
import cors from 'cors';
import { Pool } from 'pg';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const port = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// PostgreSQL connection
const pool = new Pool({
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '5432'),
  database: process.env.DB_NAME || 'magicphone',
  user: process.env.DB_USER || 'magic',
  password: process.env.DB_PASSWORD || 'magic123',
});

// Test connection
pool.connect((err, client, release) => {
  if (err) {
    console.error('❌ Error connecting to PostgreSQL:', err.message);
  } else {
    console.log('✅ Connected to PostgreSQL');
    release();
  }
});

// Test route
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    message: 'Magic Phone Backend is running',
    timestamp: new Date().toISOString()
  });
});

// Get all contacts
app.get('/api/contacts', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM contacts ORDER BY name');
    res.json({
      success: true,
      data: result.rows
    });
  } catch (error: any) {
    console.error('Error fetching contacts:', error);
    res.status(500).json({ 
      success: false, 
      error: 'Database error',
      message: error.message 
    });
  }
});

// Get all messages
app.get('/api/messages', async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT * FROM messages 
      ORDER BY created_at DESC
    `);
    res.json({
      success: true,
      data: result.rows
    });
  } catch (error: any) {
    console.error('Error fetching messages:', error);
    res.status(500).json({ 
      success: false, 
      error: 'Database error',
      message: error.message 
    });
  }
});

// Create a new message
app.post('/api/messages', async (req, res) => {
  const { senderId, recipientId, videoUrl, duration, fileSize } = req.body;
  
  if (!senderId || !recipientId || !videoUrl) {
    return res.status(400).json({
      success: false,
      error: 'Missing required fields'
    });
  }
  
  try {
    const id = `msg-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    
    const result = await pool.query(
      `INSERT INTO messages (id, sender_id, recipient_id, video_url, duration, file_size, status)
       VALUES ($1, $2, $3, $4, $5, $6, 'sent')
       RETURNING *`,
      [id, senderId, recipientId, videoUrl, duration || 0, fileSize || 0]
    );
    
    res.json({
      success: true,
      data: result.rows[0]
    });
  } catch (error: any) {
    console.error('Error creating message:', error);
    res.status(500).json({ 
      success: false, 
      error: 'Database error',
      message: error.message 
    });
  }
});

// Mark message as viewed
app.put('/api/messages/:id/view', async (req, res) => {
  const { id } = req.params;
  
  try {
    const result = await pool.query(
      `UPDATE messages 
       SET status = 'viewed', viewed_at = CURRENT_TIMESTAMP 
       WHERE id = $1
       RETURNING *`,
      [id]
    );
    
    if (result.rowCount === 0) {
      return res.status(404).json({
        success: false,
        error: 'Message not found'
      });
    }
    
    res.json({
      success: true,
      data: result.rows[0]
    });
  } catch (error: any) {
    console.error('Error marking as viewed:', error);
    res.status(500).json({ 
      success: false, 
      error: 'Database error',
      message: error.message 
    });
  }
});

// Add a new contact
app.post('/api/contacts', async (req, res) => {
  const { name, photoUrl, color, role } = req.body;
  
  if (!name) {
    return res.status(400).json({
      success: false,
      error: 'Name is required'
    });
  }
  
  try {
    const id = `contact-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    
    const result = await pool.query(
      `INSERT INTO contacts (id, name, photo_url, color, role)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
      [id, name, photoUrl || '', color || '#3B82F6', role || 'admin']
    );
    
    res.json({
      success: true,
      data: result.rows[0]
    });
  } catch (error: any) {
    console.error('Error creating contact:', error);
    res.status(500).json({ 
      success: false, 
      error: 'Database error',
      message: error.message 
    });
  }
});

// Delete a contact
app.delete('/api/contacts/:id', async (req, res) => {
  const { id } = req.params;
  
  try {
    const result = await pool.query(
      'DELETE FROM contacts WHERE id = $1 RETURNING *',
      [id]
    );
    
    if (result.rowCount === 0) {
      return res.status(404).json({
        success: false,
        error: 'Contact not found'
      });
    }
    
    res.json({
      success: true,
      message: 'Contact deleted',
      data: result.rows[0]
    });
  } catch (error: any) {
    console.error('Error deleting contact:', error);
    res.status(500).json({ 
      success: false, 
      error: 'Database error',
      message: error.message 
    });
  }
});

app.listen(port, () => {
  console.log(`🚀 Backend server running on http://localhost:${port}`);
  console.log(`📊 Health check: http://localhost:${port}/api/health`);
});
