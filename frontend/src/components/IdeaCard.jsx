import { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { deleteIdea, likeIdea, commentIdea } from '../utils/api';
import toast from 'react-hot-toast';
import './IdeaCard.css';

const IdeaCard = ({ idea, onUpdate }) => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [showComments, setShowComments] = useState(false);
  const [commentText, setCommentText] = useState('');
  const [isLiked, setIsLiked] = useState(
    idea.likes?.some(like => like === user?.id) || false
  );

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this idea?')) return;
    
    try {
      await deleteIdea(idea._id);
      toast.success('Idea deleted successfully!');
      onUpdate();
    } catch (err) {
      toast.error(err.response?.data?.msg || 'Failed to delete idea');
    }
  };

  const handleLike = async () => {
    if (!user) {
      toast.error('Please login to like ideas');
      return;
    }
    
    try {
      await likeIdea(idea._id);
      setIsLiked(!isLiked);
      onUpdate();
    } catch (err) {
      toast.error('Failed to like idea');
    }
  };

  const handleComment = async (e) => {
    e.preventDefault();
    if (!user) {
      toast.error('Please login to comment');
      return;
    }
    
    if (!commentText.trim()) return;
    
    try {
      await commentIdea(idea._id, { text: commentText });
      setCommentText('');
      toast.success('Comment added!');
      onUpdate();
    } catch (err) {
      toast.error('Failed to add comment');
    }
  };

  const isOwner = user && idea.user && (idea.user._id === user.id || idea.user === user.id);

  return (
    <div className="idea-card">
      <div className="card-header">
        <div className="user-info">
          <div className="user-avatar">👤</div>
          <div>
            <p className="user-name">{idea.user?.name || 'Anonymous'}</p>
            <p className="card-date">{new Date(idea.createdAt).toLocaleDateString()}</p>
          </div>
        </div>
      </div>

      <h3 className="card-title">{idea.title}</h3>
      <p className="card-description">{idea.description}</p>

      {idea.tags && idea.tags.length > 0 && (
        <div className="card-tags">
          {idea.tags.map((tag, index) => (
            <span key={index} className="tag">{tag}</span>
          ))}
        </div>
      )}

      {idea.category && (
        <p className="card-category">📂 {idea.category}</p>
      )}

      <div className="card-actions">
        <button 
          className={`action-btn like-btn ${isLiked ? 'liked' : ''}`}
          onClick={handleLike}
        >
          ❤️ {idea.likes?.length || 0}
        </button>
        <button 
          className="action-btn comment-btn"
          onClick={() => setShowComments(!showComments)}
        >
          💬 {idea.comments?.length || 0}
        </button>
        {isOwner && (
          <>
            <button 
              className="action-btn edit-btn"
              onClick={() => navigate(`/edit-idea/${idea._id}`)}
            >
               Edit
            </button>
            <button 
              className="action-btn delete-btn"
              onClick={handleDelete}
            >
               Delete
            </button>
          </>
        )}
      </div>

      {showComments && (
        <div className="comments-section">
          <div className="comments-list">
            {idea.comments && idea.comments.length > 0 ? (
              idea.comments.map((comment, index) => (
                <div key={index} className="comment">
                  <strong>{comment.name || 'User'}:</strong> {comment.text}
                  <span className="comment-date">
                    {new Date(comment.createdAt).toLocaleDateString()}
                  </span>
                </div>
              ))
            ) : (
              <p className="no-comments">No comments yet. Be the first!</p>
            )}
          </div>
          
          {user && (
            <form onSubmit={handleComment} className="comment-form">
              <input
                type="text"
                placeholder="Add a comment..."
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                className="comment-input"
              />
              <button type="submit" className="comment-submit">Send</button>
            </form>
          )}
        </div>
      )}
    </div>
  );
};

export default IdeaCard;
