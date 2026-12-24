import { useEffect, useState, useCallback } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
  Save,
  RefreshCw,
} from 'lucide-react';
import {
  getComplaintById,
  updateComplaint,
} from '../services/complaint.service';
import StatusBadge from '../components/StatusBadge';

const STATUS_OPTIONS = ['Pending', 'In Progress', 'Resolved'];

const formatDateTime = (dateStr) => {
  if (!dateStr) return '—';
  return new Date(dateStr).toLocaleString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

const ComplaintDetails = () => {
  const { id } = useParams();
  const [complaint, setComplaint] = useState(null);
  const [status, setStatus] = useState('Pending');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [updating, setUpdating] = useState(false);
  const [feedback, setFeedback] = useState({ type: '', message: '' });

  const fetchComplaint = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const res = await getComplaintById(id);
      setComplaint(res.data);
      setStatus(res.data.status);
    } catch (err) {
      setError(err.message || 'Failed to load complaint details.');
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchComplaint();
  }, [fetchComplaint]);

  const handleStatusUpdate = async (e) => {
    e.preventDefault();
    if (updating || !complaint) return;

    setUpdating(true);
    setFeedback({ type: '', message: '' });
    try {
      const res = await updateComplaint(complaint._id, { status });
      setComplaint(res.data);
      setStatus(res.data.status);
      setFeedback({
        type: 'success',
        message: `Complaint status updated to "${res.data.status}".`,
      });
    } catch (err) {
      setFeedback({
        type: 'error',
        message: err.message || 'Failed to update complaint status.',
      });
    } finally {
      setUpdating(false);
    }
  };

  if (loading) {
    return (
      <div className="card">
        <div className="state-box">
          <div className="spinner" />
          <p>Loading complaint details...</p>
        </div>
      </div>
    );
  }

  if (error || !complaint) {
    return (
      <div>
        <div className="page-header">
          <Link to="/complaints" className="btn btn-secondary">
            <ArrowLeft size={15} />
            Back to Complaints
          </Link>
        </div>
        <div className="card">
          <div className="state-box">
            <AlertCircle size={32} color="#b91c1c" />
            <p style={{ color: '#b91c1c', fontWeight: 500 }}>
              {error || 'Complaint not found.'}
            </p>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={fetchComplaint}
            >
              <RefreshCw size={15} />
              Retry
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Complaint Details</h1>
          <p className="page-subtitle">
            Review full complaint information and update resolution status
          </p>
        </div>
        <Link to="/complaints" className="btn btn-secondary">
          <ArrowLeft size={15} />
          Back to Complaints
        </Link>
      </div>

      {feedback.message && (
        <div
          className={`alert ${
            feedback.type === 'success' ? 'alert-success' : 'alert-error'
          }`}
          role="alert"
        >
          {feedback.type === 'success' ? (
            <CheckCircle2 size={18} />
          ) : (
            <AlertCircle size={18} />
          )}
          <span>{feedback.message}</span>
        </div>
      )}

      <div className="card" style={{ marginBottom: '1.25rem' }}>
        <div className="card-header">
          <h2 className="card-title">
            {complaint.category} Issue — {complaint.location}
          </h2>
          <StatusBadge status={complaint.status} />
        </div>
        <div className="card-body">
          <div className="details-grid">
            <div className="detail-item">
              <span className="detail-label">Student Name</span>
              <span className="detail-value">{complaint.studentName}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Roll Number</span>
              <span className="detail-value">{complaint.rollNumber}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Email</span>
              <span className="detail-value">{complaint.email}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Category</span>
              <span className="detail-value">{complaint.category}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Location</span>
              <span className="detail-value">{complaint.location}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Current Status</span>
              <span className="detail-value">
                <StatusBadge status={complaint.status} />
              </span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Created Date</span>
              <span className="detail-value">
                {formatDateTime(complaint.createdAt)}
              </span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Updated Date</span>
              <span className="detail-value">
                {formatDateTime(complaint.updatedAt)}
              </span>
            </div>
            <div className="detail-item" style={{ gridColumn: '1 / -1' }}>
              <span className="detail-label">Description</span>
              <p
                className="detail-value"
                style={{
                  whiteSpace: 'pre-wrap',
                  lineHeight: 1.6,
                  background: 'var(--bg)',
                  padding: '0.9rem 1rem',
                  borderRadius: '8px',
                  border: '1px solid var(--border)',
                  marginTop: '0.2rem',
                }}
              >
                {complaint.description}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <h2 className="card-title">Update Complaint Status</h2>
        </div>
        <div className="card-body">
          <form onSubmit={handleStatusUpdate}>
            <label htmlFor="statusSelect" className="form-label">
              Resolution Status
            </label>
            <div className="status-update-box">
              <select
                id="statusSelect"
                className="form-control"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                disabled={updating}
              >
                {STATUS_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
              <button
                type="submit"
                className="btn btn-primary"
                disabled={updating || status === complaint.status}
              >
                <Save size={15} />
                {updating ? 'Updating...' : 'Update Status'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ComplaintDetails;
