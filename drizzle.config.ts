import type { Config } from 'drizzle-kit';

export default {
  schema: './db/schema.ts',
  out: './drizzle',
  dialect: 'postgresql',
  dbCredentials: {
    url: 'postgresql://neondb_owner:npg_a5sHEZJIw1GY@ep-rough-firefly-ao4obm58.c-2.ap-southeast-1.aws.neon.tech/neondb?sslmode=require',
  },
} satisfies Config;