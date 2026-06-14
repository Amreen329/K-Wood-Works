import express from 'express';
import {
  submitEnquiry,
  getEnquiries,
  updateEnquiryStatus,
  deleteEnquiry,
} from '../controllers/contactController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();
router.post('/', submitEnquiry);
router.get('/', protect, getEnquiries);
router.patch('/:id', protect, updateEnquiryStatus);
router.delete('/:id', protect, deleteEnquiry);

export default router;
