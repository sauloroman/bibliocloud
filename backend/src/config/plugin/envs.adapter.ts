import 'dotenv/config';
import { get } from 'env-var';

export const envs = {
  PORT: get('PORT').default(3000).asPortNumber(),
  NODE_ENV: get('NODE_ENV').default('development').asEnum(['development', 'production', 'test']),
  MONGO_DB_NAME: get('MONGO_DB_NAME').default('bibliocloud_db').asString(),
  MONGODB_URI: get('MONGODB_URI').required().asString(),
  MONGODB_USERNAME: get('MONGODB_USERNAME').default('').asString(),
  MONGODB_PASSWORD: get('MONGODB_PASSWORD').default('').asString(),
};
