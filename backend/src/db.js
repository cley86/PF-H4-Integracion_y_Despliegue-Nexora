import 'dotenv/config';
import pg from 'pg';
export function createPool(connectionString = process.env.DATABASE_URL) {
  if (!connectionString) throw new Error('Falta DATABASE_URL');
  return new pg.Pool({ connectionString });
}
