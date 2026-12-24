import { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import {
  ClipboardList,
  Clock,
  Loader2,
  CheckCircle2,
  FilePlus2,
  ArrowRight,
  AlertCircle,
  RefreshCw,
} from 'lucide-react';
import { getDashboardStats } from '../services/dashboard.service';
import ComplaintList from '../components/ComplaintList';

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchStats = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const res = await getDashboardStats();
      setStats(res.data);
    } catch (err) {
      setError(err.message || 'Failed to load dashboard statistics.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchStats();
  }, [fetchStats]);

  if (loading) {
    return (
      <div className="card">
        <div className="state-box">
          <div className="spinner" />
          <p>Loading dashboard statistics...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="card">
        <div className="state-box">
          <AlertCircle size={32} color="#b91c1c" />
          <p style={{ color: '#b91c1c', fontWeight: 500 }}>{error}</p>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={fetchStats}
          >
            <RefreshCw size={15} />
            Retry
          </button>
        </div>
      </div>
    );
  }

  const total = stats?.total ?? 0;
  const pending = stats?.pending ?? 0;
  const inProgress = stats?.inProgress ?? 0;
  const resolved = stats?.resolved ?? 0;
  const recentComplaints = stats?.recentComplaints ?? [];
  const categoryCounts = stats?.categoryCounts ?? {};

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Facility Dashboard</h1>
          <p className="page-subtitle">
            Real-time overview of campus facility complaints and resolution progress
          </p>
        </div>
        <div style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap' }}>
          <Link to="/complaints" className="btn btn-secondary">
            View All Complaints
            <ArrowRight size={15} />
          </Link>
          <Link to="/submit" className="btn btn-primary">
            <FilePlus2 size={16} />
            Submit Complaint
          </Link>
        </div>
      </div>

      <section className="stats-grid" aria-label="Complaint statistics">
        <div className="stat-card">
          <div>
            <div className="stat-label">Total Complaints</div>
            <div className="stat-value">{total}</div>
          </div>
          <div className="stat-icon indigo">
            <ClipboardList size={22} />
          </div>
        </div>

        <div className="stat-card">
          <div>
            <div className="stat-label">Pending</div>
            <div className="stat-value">{pending}</div>
          </div>
          <div className="stat-icon amber">
            <Clock size={22} />
          </div>
        </div>

        <div className="stat-card">
          <div>
            <div className="stat-label">In Progress</div>
            <div className="stat-value">{inProgress}</div>
          </div>
          <div className="stat-icon blue">
            <Loader2 size={22} />
          </div>
        </div>

        <div className="stat-card">
          <div>
            <div className="stat-label">Resolved</div>
            <div className="stat-value">{resolved}</div>
          </div>
          <div className="stat-icon green">
            <CheckCircle2 size={22} />
          </div>
        </div>
      </section>

      <div className="dashboard-grid">
        <div className="card">
          <div className="card-header">
            <h2 className="card-title">Recent Complaints</h2>
            <Link
              to="/complaints"
              style={{
                fontSize: '0.85rem',
                fontWeight: 500,
                color: 'var(--primary)',
              }}
            >
              View all
            </Link>
          </div>
          {recentComplaints.length === 0 ? (
            <div className="state-box">
              <p>No complaints have been submitted yet.</p>
              <Link to="/submit" className="btn btn-primary btn-sm">
                Submit First Complaint
              </Link>
            </div>
          ) : (
            <ComplaintList complaints={recentComplaints} />
          )}
        </div>

        <div className="card">
          <div className="card-header">
            <h2 className="card-title">Complaints by Category</h2>
          </div>
          <div className="card-body">
            <div className="category-list">
              {Object.entries(categoryCounts).map(([category, count]) => {
                const percentage =
                  total > 0 ? Math.round((count / total) * 100) : 0;
                return (
                  <div key={category} className="category-item">
                    <div className="category-row">
                      <span>{category}</span>
                      <span style={{ color: 'var(--text-muted)' }}>
                        {count} ({percentage}%)
                      </span>
                    </div>
                    <div className="category-bar-bg">
                      <div
                        className="category-bar-fill"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
