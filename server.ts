import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { z } from 'zod';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === 'production';

// Simple in-memory per-IP rate limiter (5 requests per 15 minutes)
const RATE_WINDOW_MS = 15 * 60 * 1000;
const RATE_MAX = 5;
const rateBuckets = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(key: string): boolean {
  const now = Date.now();
  const bucket = rateBuckets.get(key);
  if (!bucket || now > bucket.resetAt) {
    rateBuckets.set(key, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return true;
  }
  if (bucket.count >= RATE_MAX) {
    return false;
  }
  bucket.count += 1;
  return true;
}

const contactSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(150),
  subject: z.string().trim().min(3).max(160),
  message: z.string().trim().min(10).max(4000),
  website: z.string().max(0).optional(), // Honeypot field
});

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.disable('x-powered-by');
  app.use(express.json({ limit: '32kb' }));

  app.post('/api/contact', async (req, res) => {
    try {
      const clientKey = req.ip || req.socket.remoteAddress || 'unknown';
      if (!checkRateLimit(clientKey)) {
        return res.status(429).json({
          error: 'Too many requests. Please wait a few minutes or email wassimna0@gmail.com directly.',
        });
      }

      const parsed = contactSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({
          error: 'Please check your inputs and ensure all fields are filled out accurately.',
        });
      }

      const { name, email, subject, message, website } = parsed.data;

      // Silently accept bot submissions caught by the honeypot
      if (website && website.length > 0) {
        return res.status(200).json({
          message: 'Thank you. Your message has been received.',
        });
      }

      const serviceId = process.env.EMAILJS_SERVICE_ID;
      const templateId = process.env.EMAILJS_TEMPLATE_ID;
      const publicKey = process.env.EMAILJS_PUBLIC_KEY;
      const privateKey = process.env.EMAILJS_PRIVATE_KEY;

      if (serviceId && templateId && publicKey) {
        const emailRes = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            service_id: serviceId,
            template_id: templateId,
            user_id: publicKey,
            ...(privateKey ? { accessToken: privateKey } : {}),
            template_params: {
              name,
              email,
              subject,
              message,
            },
          }),
        });

        if (!emailRes.ok) {
          console.error('[contact] Email delivery provider returned status', emailRes.status);
          return res.status(502).json({
            error: 'Message delivery service is temporarily unavailable. Please email wassimna0@gmail.com directly.',
          });
        }

        return res.status(200).json({
          message: 'Message sent successfully. I will respond as soon as possible.',
        });
      }

      // Honest response when email relay env vars are not configured in this environment
      return res.status(200).json({
        message:
          'Message validated and received by the server. Direct email relay is not configured in this preview environment — for immediate PFE inquiries please email wassimna0@gmail.com.',
      });
    } catch (err) {
      console.error('[contact] Unexpected error:', err instanceof Error ? err.message : 'unknown');
      return res.status(500).json({
        error: 'An unexpected error occurred. Please email wassimna0@gmail.com directly.',
      });
    }
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true, host: '0.0.0.0', port: PORT },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.use((_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
