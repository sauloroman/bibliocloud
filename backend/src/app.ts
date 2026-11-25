import { envs } from './config/plugin/envs.adapter';
import { MongoDatabase } from './infrastructure/database/mongodb/mongo-database';
import { AppRoutes } from './presentation/routes';
import { Server } from './presentation/server';

async function main(): Promise<void> {
  await MongoDatabase.connect({
    mongoUri: envs.MONGODB_URI,
    dbName: envs.MONGO_DB_NAME,
  });

  const server = new Server({
    port: envs.PORT,
    routes: AppRoutes.routes,
  });

  server.start();
}

main().catch((error) => {
  console.error('Failed to start BiblioCloud backend:', error);
  process.exit(1);
});
