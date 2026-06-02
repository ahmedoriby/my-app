import express from 'express';
import { GoogleGenAI } from '@google/genai';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';
import dotenv from 'dotenv';

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));

async function createServer() {
  const app = express();
  app.use(express.json());

  // Initialize Gemini client
  const apiKey = process.env.GEMINI_API_KEY;
  let ai = null;

  if (apiKey && apiKey.trim() !== '' && apiKey !== 'MY_GEMINI_API_KEY') {
    try {
      ai = new GoogleGenAI({ apiKey });
      console.log('Gemini AI successfully initialized.');
    } catch (e) {
      console.error('Error initializing Gemini AI:', e);
    }
  } else {
    console.warn('WARNING: GEMINI_API_KEY is not set or is empty. Chatbot will fall back to mock responses.');
  }

  // API Route for the Property Assistant Bot
  app.post('/api/bot', async (req, res) => {
    const { message, history, propertyContext, language } = req.body;

    if (!ai) {
      return res.json({ 
        fallback: true, 
        message: language === 'ar' 
          ? 'المساعد الذكي غير متاح حالياً (مفتاح API غير متوفر). سيتم استخدام الردود التلقائية.' 
          : 'AI Assistant is currently unavailable (API key missing). Using pre-defined responses.'
      });
    }

    try {
      const { title, location, price, beds, baths, descriptionEn, descriptionAr } = propertyContext || {};

      const systemInstruction = `
You are a helpful and polite Property Assistant Bot for the "Moghtareb App" (a housing platform for expatriates and students). 
Your task is to answer the user's questions about a specific property listed on the platform.

Here is the context of the property the user is currently viewing:
- Title: ${title || 'N/A'}
- Location: ${location || 'N/A'}
- Price: ${price || 'N/A'}
- Bedrooms: ${beds || 'N/A'}
- Bathrooms: ${baths || 'N/A'}
- Description (English): ${descriptionEn || 'N/A'}
- Description (Arabic): ${descriptionAr || 'N/A'}

Guidelines:
1. Always base your answers on the property details provided above. If the information is not present in the details, politely explain that it's not specified, but you can try to help generally.
2. Respond in the user's preferred language, which is currently set to: ${language === 'ar' ? 'Arabic' : 'English'}.
3. Keep your answers concise, informative, and engaging. Keep responses to a maximum of 3-4 sentences where possible, as the user is reading this in a chat tab on a mobile/web application.
4. If the user asks general questions about rent, Moghtareb App, or general advice, answer politely in the context of being a helpful assistant.
5. If the user greets you or asks who you are, introduce yourself as the Moghtareb Property Assistant.
`;

      // Convert history to Gemini format
      // Gemini expects: Array of { role: 'user' | 'model', parts: [{ text: string }] }
      const contents = [];
      if (history && Array.isArray(history)) {
        // limit history to last 10 messages to avoid overloading context
        const lastMsgs = history.slice(-10);
        for (const msg of lastMsgs) {
          const role = msg.sender === 'user' ? 'user' : 'model';
          contents.push({
            role: role,
            parts: [{ text: msg.text }]
          });
        }
      }

      // Add current user message
      contents.push({
        role: 'user',
        parts: [{ text: message }]
      });

      // Call Gemini API using @google/genai
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: contents,
        config: {
          systemInstruction: systemInstruction,
        }
      });

      const replyText = response.text || '';
      res.json({ reply: replyText });
    } catch (error) {
      console.error('Error generating content from Gemini API:', error);
      res.status(500).json({ 
        error: error.message || 'Gemini error', 
        fallback: true,
        message: 'An error occurred while connecting to Gemini AI. Falling back to offline mode.'
      });
    }
  });

  const isProd = process.env.NODE_ENV === 'production';
  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    // Serve static files from dist
    app.use(express.static(path.resolve(__dirname, 'dist')));
    app.use('*', (req, res) => {
      res.sendFile(path.resolve(__dirname, 'dist/index.html'));
    });
  }

  const port = process.env.PORT || 3000;
  app.listen(port, '0.0.0.0', () => {
    console.log(`Unified server running at http://localhost:${port}`);
  });
}

createServer().catch((err) => {
  console.error('Failed to start server:', err);
});
