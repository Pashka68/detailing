import { boolean, index, integer, pgTable, serial, text, timestamp } from 'drizzle-orm/pg-core';

export const reviews = pgTable(
  'reviews',
  {
    id: serial().primaryKey(),
    authorName: text('author_name').notNull(),
    carBrand: text('car_brand').notNull(),
    rating: integer().notNull(),
    body: text().notNull(),
    // Хэш IP-адреса — только для ограничения частоты публикаций (антиспам)
    ipHash: text('ip_hash'),
    // Позволяет скрыть отзыв при модерации, не удаляя его
    isPublished: boolean('is_published').notNull().default(true),
    createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [index('reviews_created_at_idx').on(table.createdAt)]
);
