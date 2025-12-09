import { useState, useEffect, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { getAllIdeas, getMyIdeas } from '../utils/api';
import IdeaCard from '../components/IdeaCard';
import toast from 'react-hot-toast';
import './Dashboard.css';

const Dashboard = () => {
  const { user, logoutUser } = useContext(AuthContext);
  const navigate = useNavigate();
  const [ideas, setIdeas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState('all'); 
  const [showProfile, setShowProfile] = useState(false);

  const fetchIdeas = async () => {
    setLoading(true);
    try {
      const { data } = view === 'all' ? await getAllIdeas() : await getMyIdeas();
      setIdeas(data);
    } catch (err) {
      toast.error('Failed to load ideas');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logoutUser();
    toast.success('Logged out successfully!');
    navigate('/');
  };

  useEffect(() => {
    fetchIdeas();
  }, [view]);

  return (
    <div className="dashboard-page">
      <div className="dashboard-container">
        <aside className="sidebar">
          <div className="sidebar-menu">
            <button 
              className={`menu-item ${view === 'all' ? 'active' : ''}`}
              onClick={() => setView('all')}
            >
               All Ideas
            </button>
            <button 
              className={`menu-item ${view === 'my' ? 'active' : ''}`}
              onClick={() => setView('my')}
            >
               My Ideas
            </button>
            <Link to="/add-idea" className="menu-item add-new">
              ➕ Add New
            </Link>
            <button 
              className="menu-item profile"
              onClick={() => setShowProfile(true)}
            >
              👤 Profile
            </button>
            <button className="menu-item logout" onClick={handleLogout}>
              🚪 Logout
            </button>
          </div>
        </aside>

        <main className="main-content">
          <div className="content-header">
            <h1>{view === 'all' ? 'All Ideas' : 'My Ideas'}</h1>
            <p>Explore creative ideas from the community</p>
          </div>

          {loading ? (
            <div className="loader-container">
              <div className="loader"></div>
              <p>Loading ideas...</p>
            </div>
          ) : ideas.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">💡</div>
              <h2>No ideas yet</h2>
              <p>Be the first one to add an idea!</p>
              <Link to="/add-idea" className="empty-btn">Add Your First Idea</Link>
            </div>
          ) : (
            <div className="ideas-list">
              {ideas.map((idea) => (
                <IdeaCard key={idea._id} idea={idea} onUpdate={fetchIdeas} />
              ))}
            </div>
          )}
        </main>

        <aside className="right-sidebar">
          <div className="widget">
            <h3>🔥 Trending</h3>
            <p className="widget-text">Most liked ideas this week</p>
          </div>
          <div className="widget">
            <h3>👥 Top Contributors</h3>
            <p className="widget-text">Most active members</p>
          </div>
        </aside>
      </div>

      {/* Profile Modal */}
      {showProfile && (
        <div className="profile-modal-overlay" onClick={() => setShowProfile(false)}>
          <div className="profile-modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setShowProfile(false)}>✕</button>
            <div className="profile-header">
              <div className="profile-avatar">
                {user?.name?.charAt(0).toUpperCase()}
              </div>
              <h2>{user?.name}</h2>
              <p className="profile-email">{user?.email || 'user@example.com'}</p>
            </div>
            <div className="profile-stats">
              <div className="stat-item">
                <div className="stat-number">{ideas.filter(i => i.user?._id === user?.id || i.user === user?.id).length}</div>
                <div className="stat-label">My Ideas</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">{ideas.reduce((acc, idea) => acc + (idea.likes?.includes(user?.id) ? 1 : 0), 0)}</div>
                <div className="stat-label">Likes Given</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">{ideas.reduce((acc, idea) => acc + (idea.comments?.filter(c => c.user === user?.id).length || 0), 0)}</div>
                <div className="stat-label">Comments</div>
              </div>
            </div>
            <div className="profile-actions">
              <Link to="/add-idea" className="profile-btn primary" onClick={() => setShowProfile(false)}>
                ➕ Add New Idea
              </Link>
              <button className="profile-btn secondary" onClick={() => setView('my')}>
                📝 View My Ideas
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
