import { createApp } from './app';
import { connectDB } from './config/db';
import { ENV } from './config/env';
import { seedDatabaseIfEmpty } from './utils/seedData';

const startServer = async () => {
  const isDbConnected = await connectDB();

  if (isDbConnected) {
    await seedDatabaseIfEmpty();
  }

  const app = createApp();

  app.listen(ENV.PORT, () => {
    console.log(`=============================================`);
    console.log(` SmartReco Backend Server Running on Port ${ENV.PORT}`);
    console.log(` Environment: ${ENV.NODE_ENV}`);
    console.log(` MongoDB: ${isDbConnected ? 'Connected' : 'Offline (In-memory fallback mode)'}`);
    console.log(` AI Service URL: ${ENV.AI_SERVICE_URL}`);
    console.log(`=============================================`);
  });
};

startServer();
