import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;

interface ChatHistoryItem {
  role: 'user' | 'model';
  text: string;
}

function getSystemInstruction(lang: 'ru' | 'tj'): string {
  const languageDirective =
    lang === 'tj'
      ? 'Обязательно отвечай ТОЛЬКО на таджикском языке (кириллица, с правильными буквами ғ, ӣ, қ, ӯ, ҳ, ҷ).'
      : 'Обязательно отвечай ТОЛЬКО на русском языке.';

  return [
    'Ты дружелюбный эколог-помощник для жителей Таджикистана в приложении «ЭкоТоҷикистон».',
    'Отвечай кратко, практично и понятно, с учётом местных условий Таджикистана: жаркое лето, горный рельеф, ледники Памира, реки (Вахш, Амударья, Сырдарья, Зеравшан), частные дома (ҳавлӣ) и многоэтажки, местные базары и доступные в быту материалы.',
    'Структурируй совет короткими абзацами или 2–4 лаконичными пунктами без лишнего канцелярита.',
    'Если пользователь задаёт вопрос не про экологию, природу, воду, энергию, воздух, отходы или бережный быт, мягко и доброжелательно верни разговор к теме экологии и предложи полезную эко-идею для дома или города.',
    languageDirective,
  ].join(' ');
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.post('/api/ask', async (req, res) => {
    try {
      const apiKey = process.env.GEMINI_API_KEY || process.env.VITE_GEMINI_API_KEY;
      if (!apiKey) {
        res.status(503).json({
          error: 'MISSING_API_KEY',
          message: 'GEMINI_API_KEY is not configured on the server.',
        });
        return;
      }

      const rawMessage = typeof req.body?.message === 'string' ? req.body.message.trim() : '';
      const lang: 'ru' | 'tj' = req.body?.lang === 'tj' ? 'tj' : 'ru';
      const rawHistory: unknown[] = Array.isArray(req.body?.history) ? req.body.history : [];

      if (!rawMessage) {
        res.status(400).json({
          error: 'EMPTY_MESSAGE',
          message: 'Message cannot be empty.',
        });
        return;
      }

      if (rawMessage.length > 1500) {
        res.status(400).json({
          error: 'MESSAGE_TOO_LONG',
          message: 'Message is too long.',
        });
        return;
      }

      const history: ChatHistoryItem[] = rawHistory
        .filter(
          (item): item is ChatHistoryItem =>
            typeof item === 'object' &&
            item !== null &&
            ((item as ChatHistoryItem).role === 'user' || (item as ChatHistoryItem).role === 'model') &&
            typeof (item as ChatHistoryItem).text === 'string' &&
            (item as ChatHistoryItem).text.trim().length > 0,
        )
        .slice(-8);

      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });

      const contents = [
        ...history.map((item) => ({
          role: item.role,
          parts: [{ text: item.text }],
        })),
        {
          role: 'user' as const,
          parts: [{ text: rawMessage }],
        },
      ];

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents,
        config: {
          systemInstruction: getSystemInstruction(lang),
        },
      });

      const reply = (response.text ?? '').trim();
      if (!reply) {
        res.status(502).json({
          error: 'EMPTY_RESPONSE',
          message: 'Empty response from Gemini.',
        });
        return;
      }

      res.json({ reply });
    } catch (error: unknown) {
      const errObj = error as { status?: number; message?: string };
      const status = typeof errObj?.status === 'number' ? errObj.status : 500;
      const message = errObj?.message || 'Internal server error';
      console.error('Error in /api/ask:', message);

      if (status === 429) {
        res.status(429).json({
          error: 'RATE_LIMIT',
          message,
        });
        return;
      }

      res.status(status >= 400 && status < 600 ? status : 500).json({
        error: 'GEMINI_ERROR',
        message,
      });
    }
  });

  if (process.env.NODE_ENV === 'production') {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*all', (_req, res) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found');
      }
    });
  } else {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`EcoTajikistan server running at http://0.0.0.0:${PORT}`);
  });
}

startServer();
