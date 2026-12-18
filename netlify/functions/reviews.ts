import { createHash } from 'node:crypto';
import type { Config, Context } from '@netlify/functions';
import { and, desc, eq, gte, sql } from 'drizzle-orm';
import { db } from '../../db/index.js';
import { reviews } from '../../db/schema.js';

const LIMITS = {
  name: { min: 2, max: 60 },
  car: { min: 2, max: 60 },
  text: { min: 10, max: 1500 },
};

// Не более N отзывов с одного IP за окно времени
const RATE_LIMIT_COUNT = 3;
const RATE_LIMIT_WINDOW_MS = 60 * 60 * 1000;

type PublicReview = {
  id: number;
  authorName: string;
  carBrand: string;
  rating: number;
  body: string;
  createdAt: string;
};

const json = (data: unknown, status = 200) =>
  Response.json(data, {
    status,
    headers: { 'Cache-Control': 'no-store' },
  });

const clean = (value: unknown): string =>
  typeof value === 'string'
    ? value
        .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
        .replace(/[ \t]+/g, ' ')
        .replace(/\n{3,}/g, '\n\n')
        .trim()
    : '';

const hashIp = (ip: string | undefined) =>
  ip
    ? createHash('sha256')
        .update(`${process.env.SITE_ID ?? 'grafit'}:${ip}`)
        .digest('hex')
    : null;

const toPublic = (row: typeof reviews.$inferSelect): PublicReview => ({
  id: row.id,
  authorName: row.authorName,
  carBrand: row.carBrand,
  rating: row.rating,
  body: row.body,
  createdAt: row.createdAt.toISOString(),
});

async function listReviews() {
  const rows = await db
    .select()
    .from(reviews)
    .where(eq(reviews.isPublished, true))
    .orderBy(desc(reviews.createdAt))
    .limit(100);
  return json({ reviews: rows.map(toPublic) });
}

async function createReview(req: Request, context: Context) {
  let payload: Record<string, unknown>;
  try {
    payload = await req.json();
  } catch {
    return json({ error: 'Некорректный формат запроса.' }, 400);
  }

  // Honeypot: поле скрыто от людей, его заполняют только боты
  if (clean(payload.website)) {
    return json({ error: 'Отзыв отклонён.' }, 400);
  }

  const authorName = clean(payload.authorName);
  const carBrand = clean(payload.carBrand);
  const body = clean(payload.body);
  const rating = Number(payload.rating);

  const errors: Record<string, string> = {};
  if (authorName.length < LIMITS.name.min || authorName.length > LIMITS.name.max) {
    errors.authorName = `Укажите имя (от ${LIMITS.name.min} до ${LIMITS.name.max} символов).`;
  }
  if (carBrand.length < LIMITS.car.min || carBrand.length > LIMITS.car.max) {
    errors.carBrand = `Укажите марку автомобиля (от ${LIMITS.car.min} до ${LIMITS.car.max} символов).`;
  }
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
    errors.rating = 'Поставьте оценку от 1 до 5 звёзд.';
  }
  if (body.length < LIMITS.text.min || body.length > LIMITS.text.max) {
    errors.body = `Текст отзыва — от ${LIMITS.text.min} до ${LIMITS.text.max} символов.`;
  }
  if (Object.keys(errors).length > 0) {
    return json({ error: 'Проверьте заполнение формы.', fields: errors }, 422);
  }

  const ipHash = hashIp(context.ip);
  if (ipHash) {
    const since = new Date(Date.now() - RATE_LIMIT_WINDOW_MS);
    const [{ count }] = await db
      .select({ count: sql<number>`count(*)::int` })
      .from(reviews)
      .where(and(eq(reviews.ipHash, ipHash), gte(reviews.createdAt, since)));
    if (count >= RATE_LIMIT_COUNT) {
      return json(
        { error: 'Вы уже оставили несколько отзывов. Попробуйте снова через час.' },
        429
      );
    }
  }

  const [inserted] = await db
    .insert(reviews)
    .values({ authorName, carBrand, rating, body, ipHash })
    .returning();

  return json({ review: toPublic(inserted) }, 201);
}

export default async (req: Request, context: Context) => {
  try {
    if (req.method === 'GET') return await listReviews();
    if (req.method === 'POST') return await createReview(req, context);
    return json({ error: 'Method not allowed' }, 405);
  } catch (error) {
    console.error('reviews api error', error);
    return json({ error: 'Сервис отзывов временно недоступен. Попробуйте позже.' }, 500);
  }
};

export const config: Config = {
  path: '/api/reviews',
};
