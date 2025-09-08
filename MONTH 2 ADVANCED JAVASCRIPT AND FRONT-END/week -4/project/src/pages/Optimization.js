import React, { useState, useEffect, lazy, Suspense } from 'react';
import './Optimization.css';

// Lazy loading example - demonstrates code splitting
const LazyComponent = lazy(() => import('../components/LazyComponent'));

// Modern ES6+ features that Babel will transpile
const useOptimizationDemo = () => {
  const [bundleSize, setBundleSize] = useState(0);
  const [treeShaking, setTreeShaking] = useState(false);
  const [minification, setMinification] = useState(false);
  const [transpilation, setTranspilation] = useState(false);

  // Arrow functions, const/let, template literals - all transpiled by Babel
  const calculateBundleSize = (size) => {
    const optimized = size * 0.3; // 70% reduction
    return optimized;
  };

  const simulateWebpackProcess = async () => {
    // Simulate Webpack bundling process
    setBundleSize(0);
    
    // Step 1: Tree Shaking
    await new Promise(resolve => setTimeout(resolve, 1000));
    setTreeShaking(true);
    
    // Step 2: Minification
    await new Promise(resolve => setTimeout(resolve, 1000));
    setMinification(true);
    
    // Step 3: Code Splitting
    await new Promise(resolve => setTimeout(resolve, 1000));
    setBundleSize(calculateBundleSize(1000));
    
    // Step 4: Transpilation
    await new Promise(resolve => setTimeout(resolve, 1000));
    setTranspilation(true);
  };

  return {
    bundleSize,
    treeShaking,
    minification,
    transpilation,
    simulateWebpackProcess
  };
};

const Optimization = () => {
  const [showLazyComponent, setShowLazyComponent] = useState(false);
  const [codeExample, setCodeExample] = useState('modern');
  const {
    bundleSize,
    treeShaking,
    minification,
    transpilation,
    simulateWebpackProcess
  } = useOptimizationDemo();

  // Modern JavaScript features that Babel transpiles
  const features = [
    'Arrow Functions',
    'Template Literals',
    'Destructuring',
    'Async/Await',
    'Classes',
    'Modules'
  ];

  const codeExamples = {
    modern: `// Modern ES6+ Code (What you write)
const Component = ({ title, children }) => {
  const [state, setState] = useState(null);
  
  const handleClick = async () => {
    const data = await fetch('/api/data');
    const { result } = await data.json();
    setState(result);
  };
  
  return (
    <div className="component">
      <h1>{title}</h1>
      {children}
    </div>
  );
};`,
    transpiled: `// Transpiled ES5 Code (What browsers see)
var Component = function Component(_ref) {
  var title = _ref.title,
      children = _ref.children;
  
  var _useState = useState(null),
      state = _useState[0],
      setState = _useState[1];
  
  var handleClick = function handleClick() {
    return regeneratorRuntime.async(function handleClick$(_context) {
      while (1) {
        switch (_context.prev = _context.next) {
          case 0:
            _context.next = 2;
            return regeneratorRuntime.awrap(fetch('/api/data'));
          case 2:
            data = _context.sent;
            _context.next = 5;
            return regeneratorRuntime.awrap(data.json());
          case 5:
            result = _context.sent.result;
            setState(result);
          case 7:
          case "end":
            return _context.stop();
        }
      }
    });
  };
  
  return React.createElement("div", {
    className: "component"
  }, React.createElement("h1", null, title), children);
};`
  };

  return (
    <div className="optimization-page">
      <div className="hero-section">
        <h1>React Optimization with Webpack & Babel</h1>
        <p>Understanding how modern React applications are optimized for production</p>
      </div>

      <div className="optimization-grid">
        {/* Webpack Bundling Section */}
        <section className="optimization-section">
          <h2>🔧 Webpack Bundling Process</h2>
          <div className="webpack-demo">
            <div className="process-steps">
              <div className={`step ${treeShaking ? 'active' : ''}`}>
                <h3>1. Tree Shaking</h3>
                <p>Removes unused code from bundle</p>
                <div className="progress-bar">
                  <div className="progress" style={{ width: treeShaking ? '100%' : '0%' }}></div>
                </div>
              </div>
              
              <div className={`step ${minification ? 'active' : ''}`}>
                <h3>2. Minification</h3>
                <p>Compresses and optimizes code</p>
                <div className="progress-bar">
                  <div className="progress" style={{ width: minification ? '100%' : '0%' }}></div>
                </div>
              </div>
              
              <div className={`step ${bundleSize > 0 ? 'active' : ''}`}>
                <h3>3. Code Splitting</h3>
                <p>Creates smaller, loadable chunks</p>
                <div className="progress-bar">
                  <div className="progress" style={{ width: bundleSize > 0 ? '100%' : '0%' }}></div>
                </div>
              </div>
              
              <div className={`step ${transpilation ? 'active' : ''}`}>
                <h3>4. Transpilation</h3>
                <p>Converts modern code to ES5</p>
                <div className="progress-bar">
                  <div className="progress" style={{ width: transpilation ? '100%' : '0%' }}></div>
                </div>
              </div>
            </div>
            
            <button 
              className="demo-button"
              onClick={simulateWebpackProcess}
              disabled={bundleSize > 0}
            >
              {bundleSize > 0 ? 'Process Complete!' : 'Start Webpack Process'}
            </button>
            
            {bundleSize > 0 && (
              <div className="results">
                <h3>Optimization Results:</h3>
                <div className="metric">
                  <span>Original Bundle Size:</span>
                  <span className="value">1000 KB</span>
                </div>
                <div className="metric">
                  <span>Optimized Bundle Size:</span>
                  <span className="value optimized">{bundleSize} KB</span>
                </div>
                <div className="metric">
                  <span>Size Reduction:</span>
                  <span className="value success">70%</span>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Babel Transpilation Section */}
        <section className="optimization-section">
          <h2>⚡ Babel Transpilation</h2>
          <div className="babel-demo">
            <div className="code-toggle">
              <button 
                className={codeExample === 'modern' ? 'active' : ''}
                onClick={() => setCodeExample('modern')}
              >
                Modern ES6+
              </button>
              <button 
                className={codeExample === 'transpiled' ? 'active' : ''}
                onClick={() => setCodeExample('transpiled')}
              >
                Transpiled ES5
              </button>
            </div>
            
            <div className="code-example">
              <pre><code>{codeExamples[codeExample]}</code></pre>
            </div>
            
            <div className="features-list">
              <h3>Modern JavaScript Features Transpiled:</h3>
              <div className="features-grid">
                {features.map((feature, index) => (
                  <div key={index} className="feature-item">
                    <span className="feature-icon">✓</span>
                    {feature}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Code Splitting Demo */}
        <section className="optimization-section">
          <h2>📦 Code Splitting Demo</h2>
          <div className="lazy-demo">
            <p>This component is loaded on-demand using React.lazy() and Suspense:</p>
            <button 
              className="load-button"
              onClick={() => setShowLazyComponent(!showLazyComponent)}
            >
              {showLazyComponent ? 'Hide' : 'Load'} Lazy Component
            </button>
            
            {showLazyComponent && (
              <Suspense fallback={<div className="loading">Loading component...</div>}>
                <LazyComponent />
              </Suspense>
            )}
          </div>
        </section>

        {/* Performance Metrics */}
        <section className="optimization-section">
          <h2>📊 Performance Benefits</h2>
          <div className="metrics-grid">
            <div className="metric-card">
              <h3>Bundle Size</h3>
              <div className="metric-value">-70%</div>
              <p>Reduced through tree shaking and minification</p>
            </div>
            
            <div className="metric-card">
              <h3>Load Time</h3>
              <div className="metric-value">-60%</div>
              <p>Faster initial page loads</p>
            </div>
            
            <div className="metric-card">
              <h3>Browser Support</h3>
              <div className="metric-value">99%</div>
              <p>Works on all modern and legacy browsers</p>
            </div>
            
            <div className="metric-card">
              <h3>Code Splitting</h3>
              <div className="metric-value">On-Demand</div>
              <p>Components load only when needed</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Optimization;
