
100-ENGLISH v3.2
-----------------
This package contains a single-page site with multilingual UI and a frontend chat ready to call a secure AI proxy.

How to enable AI:
1) Deploy a small server (Replit, Render, Vercel) that accepts POST /ask or similar and forwards to an AI API using your secret key.
2) The server should accept JSON { message, lang } and respond with JSON { reply: "text" } or with OpenAI-like shape { choices: [{ message: { content: "..." } }] }.
3) Put your server URL into script.js: set the API_URL constant (e.g. "https://my-replit-app.repl.co/ask").

Recommended simple Replit Node.js server (use Secrets to store key):

import express from 'express';
import fetch from 'node-fetch';
import cors from 'cors';
const app = express();
app.use(cors()); app.use(express.json());
app.post('/ask', async (req,res) => {
  const { message } = req.body;
  // forward to OpenAI (example)
  const r = await fetch('https://api.openai.com/v1/chat/completions', {
    method:'POST', headers:{ 'Content-Type':'application/json','Authorization': `Bearer ${process.env.OPENAI_API_KEY}` },
    body: JSON.stringify({ model:'gpt-3.5-turbo', messages:[{role:'user', content: message}] })
  });
  const data = await r.json();
  // send back data as-is or normalize
  res.json(data);
});
app.listen(3000);

Notes:
- Keep your API key only on the server (use environment variables / secrets).
- Do not commit secret keys to GitHub.
- If you want, send me your Replit URL and I will set API_URL in script.js for you (but do not share API keys here).
