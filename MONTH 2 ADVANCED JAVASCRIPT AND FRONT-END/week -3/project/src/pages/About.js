import './About.css';

const About = () => {
  return (
    <div className="about">
      <div className="about-header">
        <h1>About Our Blog</h1>
        <p>Sharing knowledge and insights about React development</p>
      </div>
      
      <div className="about-content">
        <section className="about-section">
          <h2>Our Mission</h2>
          <p>
            We believe in the power of sharing knowledge and experiences. This blog serves as a platform 
            for developers to learn, grow, and contribute to the React community. Whether you're a beginner 
            just starting your journey with React or an experienced developer looking to stay updated with 
            the latest trends, you'll find valuable content here.
          </p>
        </section>
        
        <section className="about-section">
          <h2>What We Cover</h2>
          <ul>
            <li>React fundamentals and best practices</li>
            <li>State management with Context API and Redux</li>
            <li>Routing with React Router</li>
            <li>Performance optimization techniques</li>
            <li>Modern React patterns and hooks</li>
            <li>Real-world project examples</li>
          </ul>
        </section>
        
        <section className="about-section">
          <h2>Our Approach</h2>
          <p>
            We focus on practical, hands-on learning. Every article includes code examples and real-world 
            scenarios that you can apply to your own projects. We believe that the best way to learn is 
            by doing, so we encourage you to experiment with the code and concepts we share.
          </p>
        </section>
        
        <section className="about-section">
          <h2>Join the Community</h2>
          <p>
            This blog is more than just articles - it's a community of developers helping each other grow. 
            Feel free to share your thoughts, ask questions, and contribute your own experiences. Together, 
            we can build a stronger, more knowledgeable React community.
          </p>
        </section>
      </div>
    </div>
  );
};

export default About;
