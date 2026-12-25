import { GoogleGenerativeAI } from '@google/generative-ai';

const genAi = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.writeHead(405, { 'Content-Type': 'text/plain' });
    return res.end('Método no permitido');
  }

  try {
    const prompt = typeof req.body === 'string' ? JSON.parse(req.body).prompt : req.body.prompt;
    const model = genAi.getGenerativeModel({ model: 'gemini-1.5-flash' });
    const result = await model.generateContent(prompt);

    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ response: result.response.text() }));

  } catch (error) {
    res.writeHead(500, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: error.message }));
  }
}