import mongoose from 'mongoose';
import Complaint from '../models/Complaint.js';

const ensureDbConnected = (res) => {
  if (mongoose.connection.readyState !== 1) {
    res.status(503).json({
      success: false,
      message:
        'Database connection is not available. Please configure MONGO_URI in backend/.env.',
    });
    return false;
  }
  return true;
};

// POST /api/complaints
export const createComplaint = async (req, res, next) => {
  try {
    if (!ensureDbConnected(res)) return;

    const { studentName, rollNumber, email, category, location, description } =
      req.body;

    const complaint = await Complaint.create({
      studentName,
      rollNumber,
      email,
      category,
      location,
      description,
      status: 'Pending',
    });

    res.status(201).json({
      success: true,
      message: 'Complaint submitted successfully',
      data: complaint,
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/complaints
export const getAllComplaints = async (req, res, next) => {
  try {
    if (!ensureDbConnected(res)) return;

    const { search, category, status } = req.query;
    const filter = {};

    if (search && search.trim()) {
      filter.rollNumber = { $regex: search.trim(), $options: 'i' };
    }

    if (category && category !== 'All') {
      filter.category = category;
    }

    if (status && status !== 'All') {
      filter.status = status;
    }

    const complaints = await Complaint.find(filter).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: complaints.length,
      data: complaints,
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/complaints/:id
export const getComplaintById = async (req, res, next) => {
  try {
    if (!ensureDbConnected(res)) return;

    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid complaint ID format',
      });
    }

    const complaint = await Complaint.findById(id);
    if (!complaint) {
      return res.status(404).json({
        success: false,
        message: 'Complaint not found',
      });
    }

    res.status(200).json({
      success: true,
      data: complaint,
    });
  } catch (error) {
    next(error);
  }
};

// PUT /api/complaints/:id
export const updateComplaint = async (req, res, next) => {
  try {
    if (!ensureDbConnected(res)) return;

    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid complaint ID format',
      });
    }

    const allowedUpdates = [
      'studentName',
      'rollNumber',
      'email',
      'category',
      'location',
      'description',
      'status',
    ];

    const updates = {};
    for (const field of allowedUpdates) {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        success: false,
        message: 'No valid fields provided for update',
      });
    }

    const updatedComplaint = await Complaint.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true,
    });

    if (!updatedComplaint) {
      return res.status(404).json({
        success: false,
        message: 'Complaint not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Complaint updated successfully',
      data: updatedComplaint,
    });
  } catch (error) {
    next(error);
  }
};

// DELETE /api/complaints/:id
export const deleteComplaint = async (req, res, next) => {
  try {
    if (!ensureDbConnected(res)) return;

    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid complaint ID format',
      });
    }

    const deletedComplaint = await Complaint.findByIdAndDelete(id);
    if (!deletedComplaint) {
      return res.status(404).json({
        success: false,
        message: 'Complaint not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Complaint deleted successfully',
      data: { id: deletedComplaint._id },
    });
  } catch (error) {
    next(error);
  }
};
