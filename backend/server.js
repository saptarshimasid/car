import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import axios from 'axios';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;
const PYTHON_AGENT_URL = process.env.PYTHON_AGENT_URL || 'http://127.0.0.1:8080';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const BOOKINGS_FILE = path.join(__dirname, 'bookings.json');

app.use(cors());
app.use(express.json());

// Health Check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Express gateway is running' });
});

// Test Drive Direct Submission (from Form)
app.post('/api/test-drive', (req, res) => {
  try {
    const { name, email, date, phone } = req.body;
    
    if (!name || !email || !date) {
      return res.status(400).json({ error: 'Name, email, and preferred date are required.' });
    }

    const booking = {
      name,
      email,
      date,
      phone: phone || 'Not Provided',
      createdAt: new Date().toISOString()
    };

    let bookings = [];
    if (fs.existsSync(BOOKINGS_FILE)) {
      const data = fs.readFileSync(BOOKINGS_FILE, 'utf-8');
      bookings = JSON.parse(data || '[]');
    }

    bookings.push(booking);
    fs.writeFileSync(BOOKINGS_FILE, JSON.stringify(bookings, null, 2));

    console.log(`[Express] Saved new booking: ${name} (${email}) for ${date}`);
    res.status(201).json({ 
      success: true, 
      message: 'Test drive booked successfully!',
      booking 
    });
  } catch (error) {
    console.error('[Express] Error in test-drive booking:', error);
    res.status(500).json({ error: 'Internal server error while saving booking.' });
  }
});

// Chatbot Proxy (Next.js -> Express -> Python LangGraph Agent)
app.post('/api/chat', async (req, res) => {
  try {
    const { messages, booking_details } = req.body;

    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: 'Messages array is required.' });
    }

    console.log(`[Express] Proxying chat request to Python agent at ${PYTHON_AGENT_URL}/api/chat`);
    
    // Call Python FastAPI agent
    const response = await axios.post(`${PYTHON_AGENT_URL}/api/chat`, {
      messages,
      booking_details
    });

    res.json(response.data);
  } catch (error) {
    console.error('[Express] Error communicating with Python agent:', error.message);
    
    // Fallback if Python agent is offline: Use local node fallback so the chat still functions!
    console.log('[Express] Using local Node fallback for chat due to Python server error.');
    
    const lastMessage = req.body.messages[req.body.messages.length - 1]?.content?.toLowerCase() || '';
    let reply = "Hello! Our digital assistant is currently warming up, but we'd love to help. Please feel free to call our Moscow office at +7 495 500 500 1 or submit a test drive request in the footer!";
    let booking_details_updated = req.body.booking_details || {};

    if (lastMessage.includes('engine') || lastMessage.includes('spec')) {
      reply = "The Lamborghini Aventador S Coupé is powered by an iconic 740 CV V12 naturally aspirated engine with 690 Nm of torque, displacement of 6,498 cc, and Haldex AWD.";
    } else if (lastMessage.includes('speed') || lastMessage.includes('0-100')) {
      reply = "With a top speed of over 350 km/h and a 0-100 km/h acceleration time of just 2.9 seconds, the Aventador S Coupé redefine performance.";
    } else if (lastMessage.includes('book') || lastMessage.includes('drive')) {
      reply = "You can book a test drive directly using our booking form at the bottom of the page, or by providing your details here!";
    }

    res.json({
      reply,
      booking_details: booking_details_updated,
      fallback: true
    });
  }
});

app.listen(PORT, () => {
  console.log(`[Express] Server running on http://localhost:${PORT}`);
});
