import {readFile} from 'node:fs/promises';
export async function migrate(pool){
 const client=await pool.connect();
 try {
  await client.query('BEGIN');
  await client.query('SELECT pg_advisory_xact_lock(40961234)');
  await client.query('CREATE TABLE IF NOT EXISTS nexora_migrations (version INTEGER PRIMARY KEY, applied_at TIMESTAMPTZ DEFAULT now())');
  const done=await client.query('SELECT version FROM nexora_migrations WHERE version=1');
  if(!done.rowCount){
   await client.query(await readFile(new URL('../sql/schema.sql',import.meta.url),'utf8'));
   await client.query('INSERT INTO nexora_migrations(version) VALUES(1)');
  }
  await client.query('COMMIT');
 }catch(e){await client.query('ROLLBACK');throw e;}finally{client.release();}
}
