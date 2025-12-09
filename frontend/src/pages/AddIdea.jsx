import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { addIdea } from '../utils/api';
import toast from 'react-hot-toast';
import './IdeaForm.css';

const AddIdea = () => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    tags: '',
    category: 'General'
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await addIdea(formData);
      toast.success('Idea added successfully!');
      navigate('/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.msg || 'Failed to add idea');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="idea-form-page">
      <div className="form-container">
        <div className="form-header">
          <h1>💡 Add New Idea</h1>
          <p>Share your innovative idea with the community</p>
        </div>

        <form onSubmit={handleSubmit} className="idea-form">
          <div className="form-group">
            <label>Idea Title *</label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Give your idea a catchy title"
              required
            />
          </div>

          <div className="form-group">
            <label>Description *</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Describe your idea in detail..."
              rows="6"
              required
            />
          </div>

          <div className="form-group">
            <label>Tags</label>
            <input
              type="text"
              name="tags"
              value={formData.tags}
              onChange={handleChange}
              placeholder="e.g. technology, innovation, startup (comma separated)"
            />
            <small>Separate tags with commas</small>
          </div>

          <div className="form-group">
            <label>Category *</label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              required
            >
              <option value="General">General</option>
              <option value="Technology">Technology</option>
              <option value="Business">Business</option>
              <option value="Education">Education</option>
              <option value="Health">Health</option>
              <option value="Environment">Environment</option>
              <option value="Arts">Arts & Design</option>
              <option value="Social">Social Impact</option>
            </select>
          </div>

          <div className="form-actions">
            <button 
              type="button" 
              className="cancel-btn"
              onClick={() => navigate('/dashboard')}
            >
              Cancel
            </button>
            <button type="submit" className="submit-btn" disabled={loading}>
              {loading ? 'Adding...' : '✨ Add Idea'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddIdea;
