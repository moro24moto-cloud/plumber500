import path from 'node:path';
import dotenv from 'dotenv';
import express, { type Request, type Response } from 'express';
import { createServer as createViteServer } from 'vite';
import {
  addContactRequest,
  addCustomerReview,
  getPublicSiteData,
} from './server/store.ts';

dotenv.config();

const PORT = 3000;
const CANONICAL_DOMAIN = 'https://www.plumber-electrician-jubail.online';

function cleanText(value: unknown, maxLen = 1500): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

async function startServer(): Promise<void> {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '512kb' }));

  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });

  // --- SEO Endpoints ---
  app.get('/robots.txt', (_req: Request, res: Response) => {
    const robots = [
      'User-agent: *',
      'Allow: /',
      'Disallow: /api/',
      '',
      `Sitemap: ${CANONICAL_DOMAIN}/sitemap.xml`,
    ].join('\n');
    res.type('text/plain; charset=utf-8').send(robots);
  });

  app.get('/sitemap.xml', (_req: Request, res: Response) => {
    const data = getPublicSiteData();
    const staticPaths = [
      '/',
      '/services',
      '/gallery',
      '/about',
      '/blog',
      '/contact',
      '/privacy-policy',
      '/terms',
    ];
    const servicePaths = data.services.map((s) => `/services/${s.slug}`);
    const articlePaths = data.articles.map((a) => `/blog/${a.slug}`);
    const allPaths = [...staticPaths, ...servicePaths, ...articlePaths];

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allPaths
  .map(
    (routePath) => `  <url>
    <loc>${CANONICAL_DOMAIN}${routePath}</loc>
    <changefreq>${routePath === '/' ? 'weekly' : 'monthly'}</changefreq>
    <priority>${routePath === '/' ? '1.0' : routePath.startsWith('/services/') ? '0.9' : '0.8'}</priority>
  </url>`
  )
  .join('\n')}
</urlset>`;
    res.type('application/xml; charset=utf-8').send(xml);
  });

  // --- Public API ---
  app.get('/api/site-data', (_req: Request, res: Response) => {
    res.json(getPublicSiteData());
  });

  app.post('/api/contact', (req: Request, res: Response) => {
    const name = cleanText(req.body?.name, 120);
    const phone = cleanText(req.body?.phone, 30);
    const serviceType = cleanText(req.body?.serviceType, 120);
    const problemDetails = cleanText(req.body?.problemDetails, 1500);

    if (name.length < 2) {
      res.status(400).json({ error: 'يرجى إدخال الاسم بشكل صحيح.' });
      return;
    }
    const normalizedDigits = phone.replace(/[\s\-+()]/g, '');
    if (!/^(05\d{8}|9665\d{8}|5\d{8}|\d{7,15})$/.test(normalizedDigits)) {
      res.status(400).json({ error: 'يرجى إدخال رقم جوال صحيح للتواصل.' });
      return;
    }
    if (!serviceType) {
      res.status(400).json({ error: 'يرجى اختيار نوع الخدمة المطلوبة.' });
      return;
    }
    if (problemDetails.length < 5) {
      res.status(400).json({ error: 'يرجى كتابة وصف مختصر للمشكلة أو الطلب.' });
      return;
    }

    const created = addContactRequest({
      name,
      phone,
      serviceType,
      problemDetails,
    });
    res.status(201).json({ ok: true, request: created });
  });

  app.post('/api/reviews', (req: Request, res: Response) => {
    const customerName = cleanText(req.body?.customerName, 100);
    const district = cleanText(req.body?.district, 100);
    const serviceType = cleanText(req.body?.serviceType, 120);
    const comment = cleanText(req.body?.comment, 800);

    if (customerName.length < 2 || comment.length < 10) {
      res.status(400).json({ error: 'يرجى كتابة الاسم وتفاصيل تجربتك مع الخدمة.' });
      return;
    }

    const review = addCustomerReview({
      customerName,
      district: district || 'الجبيل',
      serviceType: serviceType || 'صيانة عامة',
      comment,
    });
    res.status(201).json({
      ok: true,
      message: 'شكراً لك، تم نشر تجربتك بنجاح.',
      review,
    });
  });

  // --- Vite / Static Serving ---
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir, { maxAge: '7d' }));
    app.get('*', (_req: Request, res: Response) => {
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
