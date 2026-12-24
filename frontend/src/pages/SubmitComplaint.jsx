import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import ComplaintForm from '../components/ComplaintForm';
import { createComplaint } from '../services/complaint.service';

const SubmitComplaint = () => {
  const handleCreateComplaint = async (formData) => {
    await createComplaint(formData);
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Submit a Complaint</h1>
          <p className="page-subtitle">
            Report a campus facility issue so the maintenance team can resolve it
          </p>
        </div>
        <Link to="/complaints" className="btn btn-secondary">
          <ArrowLeft size={15} />
          All Complaints
        </Link>
      </div>

      <div className="card" style={{ maxWidth: '820px' }}>
        <div className="card-header">
          <h2 className="card-title">Complaint Details</h2>
        </div>
        <div className="card-body">
          <ComplaintForm onSubmit={handleCreateComplaint} />
        </div>
      </div>
    </div>
  );
};

export default SubmitComplaint;
