import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import OpenAI from 'openai';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Serve arquivos estáticos (HTML/JS/CSS)
app.use(express.static(__dirname));

const openaiKey = process.env.OPENAI_API_KEY;
const openai = new OpenAI({ apiKey: openaiKey });

app.post('/perguntar', async (req, res) => {
  const question = String(req.body?.question ?? '').trim();
  if (!question) {
    return res.status(400).json({ error: 'Pergunta é obrigatória.' });
  }

  if (!openaiKey) {
    return res.status(500).json({ error: 'Chave de API não configurada (OPENAI_API_KEY).' });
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

    res.json({ answer: answer || 'Desculpe, não consegui gerar uma resposta no momento.' });
  } catch (error) {
    console.error('Erro ao chamar OpenAI:', error);
    res.status(500).json({ error: 'Erro ao chamar API de IA. Verifique as configurações.' });
  }
});

const port = process.env.PORT ? Number(process.env.PORT) : 3000;
app.listen(port, () => {
  // eslint-disable-next-line no-console
  console.log(`Servidor rodando em http://localhost:${port}`);
});
