import 'dotenv/config';
import { Sequelize, importModels } from '@sequelize/core';
import { PostgresDialect } from '@sequelize/postgres';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { ProductModel } from '../modules/products/infrastructure/models/product.model.js';

const { DB_HOST, DB_PORT, DB_USER, DB_PASSWORD, DB_NAME } = process.env as Record<string, string | undefined>;

const __dirname = dirname(fileURLToPath(import.meta.url));

const modelGlobsRaw = [
  // Relativo al archivo (src y dist)
  join(__dirname, '../modules/**/infrastructure/models/*.model.ts'),
  join(__dirname, '../modules/**/infrastructure/models/*.model.js'),
  // Relativo al proyecto (src y dist)
  join(process.cwd(), 'src/modules/**/infrastructure/models/*.model.ts'),
  join(process.cwd(), 'dist/modules/**/infrastructure/models/*.model.js'),
];

const modelGlobs = modelGlobsRaw.map(p => p.replace(/\\/g, '/'));
const loadedModels = await importModels(modelGlobs);
// Construimos URL de conexión para evitar claves no reconocida
export const sequelize = new Sequelize({
  dialect: PostgresDialect,
  database: DB_NAME,
  user: DB_USER,
  password: DB_PASSWORD,
  host: DB_HOST,
  port: Number(DB_PORT),
  logging: console.log,
  // Carga automática de modelos con decoradores (ts-node dev y build js)
 models: loadedModels
} as any);

