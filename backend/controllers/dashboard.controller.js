import mongoose from 'mongoose';
import Complaint, { COMPLAINT_CATEGORIES } from '../models/Complaint.js';

// GET /api/dashboard
export const getDashboardStats = async (req, res, next) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      return res.status(503).json({
        success: false,
        message:
          'Database connection is not available. Please configure MONGO_URI in backend/.env.',
      });
    }

    const [total, pending, inProgress, resolved, recentComplaints, categoryAgg] =
      await Promise.all([
        Complaint.countDocuments(),
        Complaint.countDocuments({ status: 'Pending' }),
        Complaint.countDocuments({ status: 'In Progress' }),
        Complaint.countDocuments({ status: 'Resolved' }),
        Complaint.find().sort({ createdAt: -1 }).limit(5),
        Complaint.aggregate([
          { $group: { _id: '$category', count: { $sum: 1 } } },
        ]),
      ]);

    const categoryCounts = {};
    for (const cat of COMPLAINT_CATEGORIES) {
      categoryCounts[cat] = 0;
    }
    for (const item of categoryAgg) {
      if (item._id) {
        categoryCounts[item._id] = item.count;
      }
    }

    res.status(200).json({
      success: true,
      data: {
        total,
        pending,
        inProgress,
        resolved,
        categoryCounts,
        recentComplaints,
      },
    });
  } catch (error) {
    next(error);
  }
};
