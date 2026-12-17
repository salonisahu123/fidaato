import './config/loadEnv.js';
import { connectDB } from './config/db.js';
import { ensureSeeded } from './utils/seedData.js';

async function run() {
  await connectDB();
  await ensureSeeded();
  console.log('MongoDB seed completed successfully.');
  process.exit(0);
}

run().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
