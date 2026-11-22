import 'dotenv/config';
import { get } from 'env-var';

export const envs = {
  PORT: get('PORT').default(3000).asPortNumber(),
  NODE_ENV: get('NODE_ENV').default('development').asEnum(['development', 'production', 'test']),
  MONGO_URL: get('MONGO_URL').required().asString(),
  MONGO_DB_NAME: get('MONGO_DB_NAME').default('bibliocloud_db').asString(),
};
