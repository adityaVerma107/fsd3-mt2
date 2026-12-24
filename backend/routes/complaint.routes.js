import express from 'express';
import {
  createComplaint,
  getAllComplaints,
  getComplaintById,
  updateComplaint,
  deleteComplaint,
} from '../controllers/complaint.controller.js';

const router = express.Router();

router.route('/').post(createComplaint).get(getAllComplaints);
router
  .route('/:id')
  .get(getComplaintById)
  .put(updateComplaint)
  .delete(deleteComplaint);

export default router;
