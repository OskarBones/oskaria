import { pgTable, text, timestamp, uuid, varchar } from 'drizzle-orm/pg-core';

export const posts = pgTable('posts', {
  id: uuid().defaultRandom()
    .primaryKey(),
  topic: text().notNull(),
  title: varchar({ length: 60 }).notNull(),
  body: text().notNull(),
  created: timestamp().defaultNow()
    .notNull()
});
