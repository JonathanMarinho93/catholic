import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import OpenAI from 'openai';

import { getBiblicalAnswer } from './src/services/answerService.js';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Serve arquivos estáticos (HTML/JS/CSS)
app.use(express.static(__dirname));

const openaiKey = process.env.OPENAI_API_KEY;
const openai = openaiKey ? new OpenAI({ apiKey: openaiKey }) : null;

app.post('/perguntar', async (req, res) => {
  const question = String(req.body?.question ?? '').trim();
  if (!question) {
    return res.status(400).json({ error: 'Pergunta é obrigatória.' });
  }

  if (!openaiKey) {
    const answer = await getBiblicalAnswer(question);
    return res.json({ answer });
  }

  const prompt = `Você é um conselheiro católico. Responda com base na Bíblia Católica e nos ensinamentos dos santos. Use linguagem simples, evite palavras difíceis, seja acolhedor, humano e inspirador. Sempre que possível, traga ensinamentos práticos para a vida.\n\nPergunta: "${question}"\nResposta:`;

  try {
    const response = await openai.responses.create({
      model: 'gpt-4o-mini',
      input: prompt,
      max_tokens: 400,
    });

    const output = response.output?.[0]?.content?.[0]?.text;
    const answer = typeof output === 'string' ? output.trim() : '';
    const finalAnswer = answer || (await getBiblicalAnswer(question));

    res.json({ answer: finalAnswer });
  } catch (error) {
    console.error('Erro ao chamar OpenAI:', error);
    const fallback = await getBiblicalAnswer(question);
    res.json({
      answer: fallback,
      error: 'Erro ao chamar API de IA. Usando resposta local.',
    });
  }
});

const port = process.env.PORT ? Number(process.env.PORT) : 3000;
app.listen(port, () => {
  // eslint-disable-next-line no-console
  console.log(`Servidor rodando em http://localhost:${port}`);
});
