import { useParams, Link, useNavigate } from 'react-router-dom';
import { usePosts } from '../contexts/PostsContext';
import './PostDetails.css';

const PostDetails = () => {
  const { id } = useParams();
  const { getPostById } = usePosts();
  const navigate = useNavigate();
  
  const post = getPostById(id);

  if (!post) {
    return (
      <div className="post-not-found">
        <h2>Post Not Found</h2>
        <p>The post you're looking for doesn't exist.</p>
        <Link to="/" className="back-home">← Back to Home</Link>
      </div>
    );
  }

  return (
    <div className="post-details">
      <div className="post-header">
        <button onClick={() => navigate(-1)} className="back-button">
          ← Back
        </button>
        <div className="post-meta">
          <span className="post-date">{post.date}</span>
          <span className="post-author">by {post.author}</span>
        </div>
      </div>
      
      <article className="post-content">
        <h1 className="post-title">{post.title}</h1>
        <div className="post-body">
          <p>{post.content}</p>
        </div>
      </article>
      
      <div className="post-actions">
        <Link to="/" className="view-all-posts">
          View All Posts
        </Link>
        <Link to="/create" className="create-new-post">
          Create New Post
        </Link>
      </div>
    </div>
  );
};

export default PostDetails;
