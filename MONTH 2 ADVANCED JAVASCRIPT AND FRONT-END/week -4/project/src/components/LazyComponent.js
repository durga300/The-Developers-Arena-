import React, { useState, useEffect } from 'react';
import './LazyComponent.css';

const LazyComponent = () => {
  const [loadTime, setLoadTime] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const startTime = performance.now();
    
    // Simulate component loading time
    const timer = setTimeout(() => {
      const endTime = performance.now();
      setLoadTime((endTime - startTime).toFixed(0));
      setIsLoaded(true);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="lazy-component">
      <div className="lazy-header">
        <h3>🎉 Lazy Component Loaded!</h3>
        <p>This component was loaded on-demand using React.lazy()</p>
      </div>
      
      <div className="lazy-content">
        <div className="load-info">
          <div className="info-item">
            <span className="label">Load Time:</span>
            <span className="value">{isLoaded ? `${loadTime}ms` : 'Loading...'}</span>
          </div>
          <div className="info-item">
            <span className="label">Bundle Size:</span>
            <span className="value">~15KB</span>
          </div>
          <div className="info-item">
            <span className="label">Loading Method:</span>
            <span className="value">Code Splitting</span>
          </div>
        </div>
        
        <div className="benefits">
          <h4>Benefits of Code Splitting:</h4>
          <ul>
            <li>✅ Faster initial page load</li>
            <li>✅ Reduced initial bundle size</li>
            <li>✅ Better user experience</li>
            <li>✅ Improved performance</li>
          </ul>
        </div>
        
        <div className="code-example">
          <h4>How it works:</h4>
          <pre><code>{`// Instead of regular import
import HeavyComponent from './HeavyComponent';

// Use lazy loading
const LazyComponent = lazy(() => import('./LazyComponent'));

// Wrap with Suspense
<Suspense fallback={<div>Loading...</div>}>
  <LazyComponent />
</Suspense>`}</code></pre>
        </div>
      </div>
    </div>
  );
};

export default LazyComponent;
