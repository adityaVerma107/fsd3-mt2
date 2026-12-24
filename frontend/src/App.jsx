import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import SubmitComplaint from './pages/SubmitComplaint';
import Complaints from './pages/Complaints';
import ComplaintDetails from './pages/ComplaintDetails';

const NotFound = () => (
  <div className="card">
    <div className="state-box">
      <h1 style={{ fontSize: '2rem', color: 'var(--text)' }}>404</h1>
      <p>The page you requested could not be found.</p>
      <Link to="/dashboard" className="btn btn-primary">
        Go to Dashboard
      </Link>
    </div>
  </div>
);

const Footer = () => (
  <footer className="footer">
    <div className="footer-inner">
      <span>Campus Facility Complaint Management System</span>
      <div className="footer-meta">
        <span>
          Developed by: <strong>Aditya Verma</strong>
        </span>
        <span>
          Roll Number: <strong>2500320100107</strong>
        </span>
      </div>
    </div>
  </footer>
);

function App() {
  return (
    <BrowserRouter>
      <div className="app-shell">
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/submit" element={<SubmitComplaint />} />
            <Route path="/complaints" element={<Complaints />} />
            <Route path="/complaints/:id" element={<ComplaintDetails />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
