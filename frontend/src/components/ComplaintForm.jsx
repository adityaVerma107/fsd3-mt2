import { useState } from 'react';
import { Send, CheckCircle2, AlertCircle } from 'lucide-react';

export const COMPLAINT_CATEGORIES = [
  'Classroom',
  'Laboratory',
  'Library',
  'Washroom',
  'Electricity',
  'Internet',
  'Other',
];

const INITIAL_FORM = {
  studentName: '',
  rollNumber: '',
  email: '',
  category: '',
  location: '',
  description: '',
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const ComplaintForm = ({ onSubmit }) => {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState({ type: '', message: '' });

  const validate = () => {
    const nextErrors = {};

    if (!formData.studentName.trim()) {
      nextErrors.studentName = 'Student name is required.';
    } else if (formData.studentName.trim().length < 2) {
      nextErrors.studentName = 'Student name must be at least 2 characters.';
    }

    if (!formData.rollNumber.trim()) {
      nextErrors.rollNumber = 'Roll number is required.';
    }

    if (!formData.email.trim()) {
      nextErrors.email = 'Email address is required.';
    } else if (!EMAIL_REGEX.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (!formData.category) {
      nextErrors.category = 'Please select a facility category.';
    }

    if (!formData.location.trim()) {
      nextErrors.location = 'Facility location is required.';
    } else if (formData.location.trim().length < 2) {
      nextErrors.location = 'Location must be at least 2 characters.';
    }

    if (!formData.description.trim()) {
      nextErrors.description = 'Complaint description is required.';
    } else if (formData.description.trim().length < 10) {
      nextErrors.description =
        'Description must be at least 10 characters long.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (feedback.message) {
      setFeedback({ type: '', message: '' });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;
    if (!validate()) return;

    setSubmitting(true);
    setFeedback({ type: '', message: '' });

    try {
      await onSubmit({
        studentName: formData.studentName.trim(),
        rollNumber: formData.rollNumber.trim(),
        email: formData.email.trim(),
        category: formData.category,
        location: formData.location.trim(),
        description: formData.description.trim(),
      });
      setFormData(INITIAL_FORM);
      setErrors({});
      setFeedback({
        type: 'success',
        message:
          'Complaint submitted successfully! Its initial status has been set to Pending.',
      });
    } catch (error) {
      setFeedback({
        type: 'error',
        message:
          error.message || 'Failed to submit complaint. Please try again.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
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

      <div className="form-grid">
        <div className="form-group">
          <label htmlFor="studentName" className="form-label">
            Student Name<span className="required-star">*</span>
          </label>
          <input
            id="studentName"
            name="studentName"
            type="text"
            className={`form-control ${
              errors.studentName ? 'has-error' : ''
            }`}
            placeholder="e.g. Aarav Sharma"
            value={formData.studentName}
            onChange={handleChange}
            disabled={submitting}
          />
          {errors.studentName && (
            <span className="field-error">{errors.studentName}</span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="rollNumber" className="form-label">
            Roll Number<span className="required-star">*</span>
          </label>
          <input
            id="rollNumber"
            name="rollNumber"
            type="text"
            className={`form-control ${errors.rollNumber ? 'has-error' : ''}`}
            placeholder="e.g. 22CS104"
            value={formData.rollNumber}
            onChange={handleChange}
            disabled={submitting}
          />
          {errors.rollNumber && (
            <span className="field-error">{errors.rollNumber}</span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="email" className="form-label">
            Email<span className="required-star">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            className={`form-control ${errors.email ? 'has-error' : ''}`}
            placeholder="e.g. aarav@campus.edu"
            value={formData.email}
            onChange={handleChange}
            disabled={submitting}
          />
          {errors.email && <span className="field-error">{errors.email}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="category" className="form-label">
            Category<span className="required-star">*</span>
          </label>
          <select
            id="category"
            name="category"
            className={`form-control ${errors.category ? 'has-error' : ''}`}
            value={formData.category}
            onChange={handleChange}
            disabled={submitting}
          >
            <option value="">Select a category</option>
            {COMPLAINT_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
          {errors.category && (
            <span className="field-error">{errors.category}</span>
          )}
        </div>

        <div className="form-group full-width">
          <label htmlFor="location" className="form-label">
            Location<span className="required-star">*</span>
          </label>
          <input
            id="location"
            name="location"
            type="text"
            className={`form-control ${errors.location ? 'has-error' : ''}`}
            placeholder="e.g. Academic Block B, Room 204"
            value={formData.location}
            onChange={handleChange}
            disabled={submitting}
          />
          {errors.location && (
            <span className="field-error">{errors.location}</span>
          )}
        </div>

        <div className="form-group full-width">
          <label htmlFor="description" className="form-label">
            Description<span className="required-star">*</span>
          </label>
          <textarea
            id="description"
            name="description"
            className={`form-control ${
              errors.description ? 'has-error' : ''
            }`}
            placeholder="Describe the facility issue in detail (minimum 10 characters)..."
            value={formData.description}
            onChange={handleChange}
            disabled={submitting}
          />
          {errors.description && (
            <span className="field-error">{errors.description}</span>
          )}
        </div>
      </div>

      <div style={{ marginTop: '1.35rem', display: 'flex', justifyContent: 'flex-end' }}>
        <button
          type="submit"
          className="btn btn-primary"
          disabled={submitting}
        >
          <Send size={16} />
          {submitting ? 'Submitting...' : 'Submit Complaint'}
        </button>
      </div>
    </form>
  );
};

export default ComplaintForm;
