import { Routes, Route, Link } from 'react-router-dom';
import { PostsProvider } from './contexts/PostsContext';
import Home from './pages/Home';
import About from './pages/About';
import CreatePost from './pages/CreatePost';
import PostDetails from './pages/PostDetails';
import Optimization from './pages/Optimization';
import './App.css';

function App() {
  return (
    <PostsProvider>
      <div className="app">
        <nav className="navbar">
          <div className="nav-container">
            <Link to="/" className="nav-logo">
              React Blog
            </Link>
            <div className="nav-links">
              <Link to="/" className="nav-link">Home</Link>
              <Link to="/create" className="nav-link">Create Post</Link>
              <Link to="/about" className="nav-link">About</Link>
              <Link to="/optimization" className="nav-link">Optimization</Link>
            </div>
          </div>
        </nav>

        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/create" element={<CreatePost />} />
            <Route path="/posts/:id" element={<PostDetails />} />
            <Route path="/optimization" element={<Optimization />} />
          </Routes>
        </main>

        <footer className="footer">
          <div className="footer-content">
            <p>&copy; 2024 React Blog App. Built with React, React Router, and Context API.</p>
          </div>
        </footer>
      </div>
    </PostsProvider>
  );
}

export default App;
