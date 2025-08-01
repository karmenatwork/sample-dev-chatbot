import { __dirname, __filename } from './config.js';
import dotenv from 'dotenv';
import express from 'express';
import OpenAI from 'openai';
import path from 'path'
import { OpenAIAPI } from './openai.js';

console.log(__dirname);
console.log(__filename);

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});


app.use(express.static(path.join(__dirname, "public")));
app.use(express.json());

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.post('/getChatbotResponse', async (req, res) => {
    const userMessage = req.body.userMessage;

    // Use OpenAI API to generate a response
    const chatbotResponse = await OpenAIAPI.generateResponse(userMessage);

    // Send the response back to the client
    res.json({ chatbotResponse });
});


app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});