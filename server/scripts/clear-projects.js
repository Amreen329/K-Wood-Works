import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { connectDB } from '../config/db.js';
import Project from '../models/Project.js';

dotenv.config();

async function clearProjects() {
  await connectDB();
  const result = await Project.deleteMany({});
  console.log(`Removed ${result.deletedCount} project(s).`);
  console.log('Add your real projects at http://localhost:5173/admin/projects');
  await mongoose.disconnect();
  process.exit(0);
}

clearProjects().catch((err) => {
  console.error(err);
  process.exit(1);
});
