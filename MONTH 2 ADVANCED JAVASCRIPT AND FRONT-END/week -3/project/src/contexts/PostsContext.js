import { createContext, useState, useContext } from 'react';

const PostsContext = createContext();

export const usePosts = () => {
  const context = useContext(PostsContext);
  if (!context) {
    throw new Error('usePosts must be used within a PostsProvider');
  }
  return context;
};

export const PostsProvider = ({ children }) => {
  const [posts, setPosts] = useState([
    {
      id: 1,
      title: "Getting Started with React",
      content: "React is a powerful JavaScript library for building user interfaces. It allows you to create reusable UI components and efficiently manage the state of your application.",
      author: "John Doe",
      date: "2024-01-15",
      excerpt: "Learn the basics of React and how to create your first component..."
    },
    {
      id: 2,
      title: "Understanding React Hooks",
      content: "React Hooks are functions that allow you to use state and other React features in functional components. They were introduced in React 16.8 and have revolutionized how we write React code.",
      author: "Jane Smith",
      date: "2024-01-20",
      excerpt: "Explore useState, useEffect, and other essential hooks..."
    },
    {
      id: 3,
      title: "Routing with React Router",
      content: "React Router is the standard routing library for React applications. It enables you to create single-page applications with multiple views and navigation without page reloads.",
      author: "Mike Johnson",
      date: "2024-01-25",
      excerpt: "Learn how to set up routing and navigate between components..."
    }
  ]);

  const addPost = (newPost) => {
    const post = {
      ...newPost,
      id: Date.now(), // Simple ID generation
      date: new Date().toISOString().split('T')[0]
    };
    setPosts(prevPosts => [post, ...prevPosts]);
  };

  const getPostById = (id) => {
    return posts.find(post => post.id === parseInt(id));
  };

  const value = {
    posts,
    addPost,
    getPostById
  };

  return (
    <PostsContext.Provider value={value}>
      {children}
    </PostsContext.Provider>
  );
};
