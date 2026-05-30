import express from 'express';
import { createInquiry, getInquiries } from '../controllers/inquiryController.js';

const router = express.Router();

// Route: /api/inquiries
router.route('/')
  .post(createInquiry)
  .get(getInquiries);

export default router;
