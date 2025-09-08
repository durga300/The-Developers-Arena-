import { Link } from 'react-router-dom';
import { usePosts } from '../contexts/PostsContext';
import './Home.css';

const Home = () => {
  const { posts } = usePosts();

  return (
    <div className="home">
      <div className="home-header">
        <h1>Welcome to Our Blog</h1>
        <p>Discover the latest insights about React development</p>
      </div>
      
      <div className="posts-grid">
        {posts.map(post => (
          <article key={post.id} className="post-card">
            <div className="post-meta">
              <span className="post-date">{post.date}</span>
              <span className="post-author">by {post.author}</span>
            </div>
            <h2 className="post-title">{post.title}</h2>
            <p className="post-excerpt">{post.excerpt}</p>
            <Link to={`/posts/${post.id}`} className="read-more">
              Read More →
            </Link>
          </article>
        ))}
      </div>
      
      {posts.length === 0 && (
        <div className="no-posts">
          <p>No blog posts yet. Be the first to create one!</p>
          <Link to="/create" className="create-post-btn">
            Create Your First Post
          </Link>
        </div>
      )}
    </div>
  );
};

export default Home;
