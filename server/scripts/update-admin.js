import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { connectDB } from '../config/db.js';
import AdminUser from '../models/AdminUser.js';

dotenv.config();

async function updateAdmin() {
  const email = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD;

  if (!email || !password) {
    console.error('Set ADMIN_EMAIL and ADMIN_PASSWORD in server/.env');
    process.exit(1);
  }

  await connectDB();

  const removed = await AdminUser.deleteMany({});
  console.log(`Removed ${removed.deletedCount} old admin account(s).`);

  await AdminUser.create({
    name: 'Admin',
    email: email.toLowerCase(),
    password,
  });

  console.log(`Admin login updated:`);
  console.log(`  Email:    ${email}`);
  console.log(`  Password: (value from ADMIN_PASSWORD in .env)`);
  console.log('\nUse these at http://localhost:5173/admin/login');

  await mongoose.disconnect();
  process.exit(0);
}

updateAdmin().catch((err) => {
  console.error(err);
  process.exit(1);
});
