import React, { useState, Suspense, useCallback } from 'react';
import ErrorBoundary from './components/challenge3/ErrorBoundary';
import StatsCard from './components/challenge2/StatsCard';
import ProductCard from './components/challenge3/ProductCard';
import Modal from './components/challenge4/Modal';

// Challenge 1: Lazy Loading
const CourseDetails = React.lazy(() => import('./components/challenge1/CourseDetails'));
const InstructorProfile = React.lazy(() => import('./components/challenge1/InstructorProfile'));

// Custom Spinner
const Spinner = () => (
  <div className="spinner-container">
    <div className="spinner"></div>
  </div>
);

function App() {
  // Challenge 1 State
  const [showCourse, setShowCourse] = useState(false);
  
  // Challenge 2 State
  const [stats, setStats] = useState({
    users: { title: "Total Users", value: 12050, lastUpdated: new Date().toLocaleTimeString() },
    revenue: { title: "Revenue", value: "₹45,200", lastUpdated: new Date().toLocaleTimeString() },
    courses: { title: "Active Courses", value: 34, lastUpdated: new Date().toLocaleTimeString() }
  });

  // Challenge 3 State
  const [crashProduct, setCrashProduct] = useState(false);

  // Challenge 4 State
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Challenge 2 Handler
  const simulateUserUpdate = useCallback(() => {
    setStats(prev => ({
      ...prev,
      users: {
        ...prev.users,
        value: prev.users.value + Math.floor(Math.random() * 10),
        lastUpdated: new Date().toLocaleTimeString()
      }
    }));
  }, []);

  return (
    <div className="container">
      <div className="header">
        <h1>Advanced React Concepts</h1>
        <p>Day 11 Challenge Showcase</p>
      </div>

      {/* Challenge 1: Lazy Loading */}
      <section className="section">
        <h2 className="section-title">1. Lazy Loading & Code Splitting</h2>
        <p className="description">Click the button below to dynamically load the Course Details and Instructor Profile components.</p>
        <button className="btn" onClick={() => setShowCourse(true)} disabled={showCourse}>
          {showCourse ? "Modules Loaded" : "View Details"}
        </button>

        {showCourse && (
          <Suspense fallback={<Spinner />}>
            <CourseDetails />
            <InstructorProfile />
          </Suspense>
        )}
      </section>

      {/* Challenge 2: Pure Components */}
      <section className="section">
        <h2 className="section-title">2. Pure Components (React.memo)</h2>
        <div className="stats-grid">
          <StatsCard {...stats.users} />
          <StatsCard {...stats.revenue} />
          <StatsCard {...stats.courses} />
        </div>
        <div className="btn-container">
          <button className="btn btn-secondary" onClick={simulateUserUpdate}>
            Simulate User Update
          </button>
          <p className="note">
            Check the console! Only the "Total Users" card will re-render.
          </p>
        </div>
      </section>

      {/* Challenge 3: Error Boundary */}
      <section className="section">
        <h2 className="section-title">3. Error Boundary</h2>
        <div className="products-grid">
          <ErrorBoundary>
            <ProductCard shouldCrash={false} />
          </ErrorBoundary>
          
          <ErrorBoundary>
            <ProductCard shouldCrash={crashProduct} />
          </ErrorBoundary>
        </div>
        <div className="btn-container">
          <button className="btn" onClick={() => setCrashProduct(true)} disabled={crashProduct}>
            Crash Second Product
          </button>
        </div>
      </section>

      {/* Challenge 4: Portals */}
      <section className="section">
        <h2 className="section-title">4. Portals & Modals</h2>
        <button className="btn" onClick={() => setIsModalOpen(true)}>
          Open Notification Modal
        </button>

        <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Important Update">
          <p>This modal is rendered outside the main DOM hierarchy using React Portals!</p>
          <p className="description">It also features smooth fade-in and slide-up animations using Framer Motion.</p>
          <button className="btn btn-secondary mt-15" onClick={() => setIsModalOpen(false)}>
            Close
          </button>
        </Modal>
      </section>
    </div>
  );
}

export default App;
