/* eslint-disable @typescript-eslint/no-explicit-any */
import { sql } from '@vercel/postgres';
import { loadSchema } from './schema-loader';

let isInitialized = false;

async function ensureInitialized() {
  if (!isInitialized) {
    await loadSchema();
    isInitialized = true;
  }
}

export async function withDB(operation: any) {
  await ensureInitialized();
  return await operation();
}

export { sql };