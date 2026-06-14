import express from 'express';
import {
  getProjects,
  getProjectById,
  getProjectBySlug,
  getSimilarProjects,
  createProject,
  updateProject,
  deleteProject,
} from '../controllers/projectController.js';
import { protect } from '../middleware/auth.js';
import { upload } from '../middleware/upload.js';

const router = express.Router();

router.get('/', getProjects);
router.get('/slug/:slug', getProjectBySlug);
router.get('/:id/similar', getSimilarProjects);
router.get('/:id', getProjectById);
router.post('/', protect, upload.array('media', 20), createProject);
router.put('/:id', protect, upload.array('media', 20), updateProject);
router.delete('/:id', protect, deleteProject);

export default router;
