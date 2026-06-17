import { pgTable, serial, text, timestamp } from 'drizzle-orm/pg-core';

export const jobs = pgTable('jobs', {
  id: serial('id').primaryKey(),
  title: text('title').notNull(),
  company: text('company').notNull(),
  location: text('location').notNull(),
  type: text('type').notNull(),
  salary: text('salary'),
  description: text('description').notNull(),
  requirements: text('requirements').notNull(),
  applyUrl: text('apply_url'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export type Job = typeof jobs.$inferSelect;
export type NewJob = typeof jobs.$inferInsert;