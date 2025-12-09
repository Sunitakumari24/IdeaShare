import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getAllIdeas, updateIdea } from '../utils/api';
import toast from 'react-hot-toast';
import './IdeaForm.css';

const EditIdea = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'General',
    tags: ''
  });

  useEffect(() => {
    const fetchIdea = async () => {
      try {
        const { data } = await getAllIdeas();
        const idea = data.find(i => i._id === id);
        
        if (!idea) {
          toast.error('Idea not found');
          navigate('/dashboard');
          return;
        }

        setFormData({
          title: idea.title || '',
          description: idea.description || '',
          category: idea.category || 'General',
          tags: Array.isArray(idea.tags) ? idea.tags.join(', ') : ''
        });
      } catch (err) {
        toast.error('Failed to load idea');
        navigate('/dashboard');
      } finally {
        setLoading(false);
      }
    };

    fetchIdea();
  }, [id, navigate]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.title || !formData.description) {
      toast.error('Title and description are required');
      return;
    }

    setSubmitting(true);

    try {
      const ideaData = {
        ...formData,
        tags: formData.tags ? formData.tags.split(',').map(tag => tag.trim()) : []
      };
      
      await updateIdea(id, ideaData);
      toast.success('Idea updated successfully!');
      navigate('/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.msg || 'Failed to update idea');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="idea-form-page">
        <div className="loader-container">
          <div className="loader"></div>
          <p>Loading idea...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="idea-form-page">
      <div className="form-container">
        <div className="form-header">
          <h1>✏️ Edit Your Idea</h1>
          <p>Update and improve your idea</p>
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
            <button type="submit" className="submit-btn" disabled={submitting}>
              {submitting ? 'Updating...' : '✨ Update Idea'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditIdea;
