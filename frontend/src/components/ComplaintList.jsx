import { Link } from 'react-router-dom';
import { Eye, Trash2 } from 'lucide-react';
import StatusBadge from './StatusBadge';

const formatDate = (dateStr) => {
  if (!dateStr) return '—';
  return new Date(dateStr).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};

const ComplaintList = ({
  complaints,
  onDelete,
  deletingId = null,
  showActions = true,
}) => {
  return (
    <div className="table-wrap">
      <table className="data-table">
        <thead>
          <tr>
            <th>Student Name</th>
            <th>Roll Number</th>
            <th>Category</th>
            <th>Location</th>
            <th>Submission Date</th>
            <th>Status</th>
            {showActions && <th>Actions</th>}
          </tr>
        </thead>
        <tbody>
          {complaints.map((complaint) => (
            <tr key={complaint._id}>
              <td style={{ fontWeight: 500 }}>{complaint.studentName}</td>
              <td>{complaint.rollNumber}</td>
              <td>{complaint.category}</td>
              <td>{complaint.location}</td>
              <td>{formatDate(complaint.createdAt)}</td>
              <td>
                <StatusBadge status={complaint.status} />
              </td>
              {showActions && (
                <td>
                  <div className="actions-cell">
                    <Link
                      to={`/complaints/${complaint._id}`}
                      className="btn btn-secondary btn-sm"
                    >
                      <Eye size={14} />
                      View
                    </Link>
                    {onDelete && (
                      <button
                        type="button"
                        className="btn btn-danger btn-sm"
                        onClick={() => onDelete(complaint)}
                        disabled={deletingId === complaint._id}
                      >
                        <Trash2 size={14} />
                        {deletingId === complaint._id ? 'Deleting...' : 'Delete'}
                      </button>
                    )}
                  </div>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ComplaintList;
