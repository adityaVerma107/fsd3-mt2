import { useEffect, useState, useCallback, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  Search,
  RotateCcw,
  FilePlus2,
  AlertCircle,
  Inbox,
  RefreshCw,
} from 'lucide-react';
import {
  getAllComplaints,
  deleteComplaint,
} from '../services/complaint.service';
import ComplaintList from '../components/ComplaintList';
import { COMPLAINT_CATEGORIES } from '../components/ComplaintForm';

const STATUS_OPTIONS = ['Pending', 'In Progress', 'Resolved'];

const Complaints = () => {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [actionError, setActionError] = useState('');
  const [deletingId, setDeletingId] = useState(null);

  const [searchRoll, setSearchRoll] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('All');

  const fetchComplaints = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const res = await getAllComplaints();
      setComplaints(res.data || []);
    } catch (err) {
      setError(err.message || 'Failed to fetch complaints.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchComplaints();
  }, [fetchComplaints]);

  const filteredComplaints = useMemo(() => {
    const query = searchRoll.trim().toLowerCase();
    return complaints.filter((item) => {
      const matchesRoll =
        !query || item.rollNumber.toLowerCase().includes(query);
      const matchesCategory =
        selectedCategory === 'All' || item.category === selectedCategory;
      const matchesStatus =
        selectedStatus === 'All' || item.status === selectedStatus;
      return matchesRoll && matchesCategory && matchesStatus;
    });
  }, [complaints, searchRoll, selectedCategory, selectedStatus]);

  const handleClearFilters = () => {
    setSearchRoll('');
    setSelectedCategory('All');
    setSelectedStatus('All');
  };

  const handleDelete = async (complaint) => {
    const confirmed = window.confirm(
      `Delete complaint from ${complaint.studentName} (${complaint.rollNumber})?`
    );
    if (!confirmed) return;

    setDeletingId(complaint._id);
    setActionError('');
    try {
      await deleteComplaint(complaint._id);
      await fetchComplaints();
    } catch (err) {
      setActionError(err.message || 'Failed to delete complaint.');
    } finally {
      setDeletingId(null);
    }
  };

  const hasActiveFilters =
    searchRoll.trim() !== '' ||
    selectedCategory !== 'All' ||
    selectedStatus !== 'All';

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">All Complaints</h1>
          <p className="page-subtitle">
            Search, filter, inspect, and manage submitted campus complaints
          </p>
        </div>
        <Link to="/submit" className="btn btn-primary">
          <FilePlus2 size={16} />
          New Complaint
        </Link>
      </div>

      {actionError && (
        <div className="alert alert-error" role="alert">
          <AlertCircle size={18} />
          <span>{actionError}</span>
        </div>
      )}

      <div className="card">
        <div className="filters-bar">
          <div className="search-input-wrap">
            <Search size={16} className="search-icon" />
            <input
              type="text"
              className="form-control"
              placeholder="Search by roll number..."
              aria-label="Search complaints by roll number"
              value={searchRoll}
              onChange={(e) => setSearchRoll(e.target.value)}
            />
          </div>

          <select
            className="form-control"
            aria-label="Filter by category"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            <option value="All">All Categories</option>
            {COMPLAINT_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>

          <select
            className="form-control"
            aria-label="Filter by status"
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
          >
            <option value="All">All Statuses</option>
            {STATUS_OPTIONS.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>

          <button
            type="button"
            className="btn btn-secondary"
            onClick={handleClearFilters}
            disabled={!hasActiveFilters}
          >
            <RotateCcw size={15} />
            Clear Filters
          </button>
        </div>

        {loading ? (
          <div className="state-box">
            <div className="spinner" />
            <p>Loading complaints...</p>
          </div>
        ) : error ? (
          <div className="state-box">
            <AlertCircle size={32} color="#b91c1c" />
            <p style={{ color: '#b91c1c', fontWeight: 500 }}>{error}</p>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={fetchComplaints}
            >
              <RefreshCw size={15} />
              Retry
            </button>
          </div>
        ) : filteredComplaints.length === 0 ? (
          <div className="state-box">
            <Inbox size={34} />
            <p style={{ fontWeight: 500, color: 'var(--text)' }}>
              {hasActiveFilters
                ? 'No complaints match your search or filters.'
                : 'No complaints found.'}
            </p>
            {hasActiveFilters ? (
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={handleClearFilters}
              >
                Clear Filters
              </button>
            ) : (
              <Link to="/submit" className="btn btn-primary btn-sm">
                Submit a Complaint
              </Link>
            )}
          </div>
        ) : (
          <ComplaintList
            complaints={filteredComplaints}
            onDelete={handleDelete}
            deletingId={deletingId}
          />
        )}
      </div>
    </div>
  );
};

export default Complaints;
