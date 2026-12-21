import mysql from 'mysql2/promise';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { loadEnvLocal } from './env';

loadEnvLocal();

const here = dirname(fileURLToPath(import.meta.url));

async function main() {
  const dbName = process.env.DB_NAME || 'codeforge';
  if (!/^[a-zA-Z0-9_]+$/.test(dbName)) {
    throw new Error(`Unsafe DB_NAME: ${dbName}`);
  }
  const conn = await mysql.createConnection({
    host: process.env.DB_HOST || '127.0.0.1',
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    multipleStatements: true,
  });
  await conn.query(
    `CREATE DATABASE IF NOT EXISTS \`${dbName}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`,
  );
  await conn.changeUser({ database: dbName });
  const sql = readFileSync(join(here, 'schema.sql'), 'utf8');
  await conn.query(sql);

  // Columns added after the first release. CREATE TABLE IF NOT EXISTS will not
  // touch an existing services table, so patch it in place when missing.
  const columns: [string, string][] = [
    ['card_title', "VARCHAR(120) NOT NULL DEFAULT ''"],
    ['headline', "VARCHAR(220) NOT NULL DEFAULT ''"],
    ['scope_title', "VARCHAR(160) NOT NULL DEFAULT ''"],
    ['scope_intro', "VARCHAR(1000) NOT NULL DEFAULT ''"],
    ['features', 'JSON NULL'],
    ['cta_title', "VARCHAR(200) NOT NULL DEFAULT ''"],
    ['cta_text', "VARCHAR(1000) NOT NULL DEFAULT ''"],
    ['cta_label', "VARCHAR(120) NOT NULL DEFAULT ''"],
  ];
  const [existing] = await conn.query<mysql.RowDataPacket[]>(
    'SELECT COLUMN_NAME AS column_name FROM information_schema.COLUMNS WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = ?',
    ['services'],
  );
  const names = new Set(existing.map((row) => String(row.column_name ?? row.COLUMN_NAME)));
  for (const [name, definition] of columns) {
    if (!names.has(name)) {
      await conn.query(`ALTER TABLE services ADD COLUMN \`${name}\` ${definition}`);
    }
  }

  await conn.end();
  console.log('Schema applied.');
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
