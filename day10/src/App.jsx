import React from 'react';
import { Routes, Route, Link, Navigate, useLocation } from 'react-router-dom';
import { TransitionGroup, CSSTransition } from 'react-transition-group';
import Home from './Home';
import BookDetails from './BookDetails';

const App = () => {
  const location = useLocation();

  return (
    <>
      <header className="navbar">
        <Link to="/home" style={{ textDecoration: 'none' }}>
          <h1>BookVerse</h1>
        </Link>
        <nav>
          <Link to="/home">Home</Link>
        </nav>
      </header>
      
      <main className="container">
        <TransitionGroup>
          <CSSTransition
            key={location.pathname}
            classNames="page-transition"
            timeout={300}
          >
            <div>
              <Routes location={location}>
                <Route path="/" element={<Navigate to="/home" replace />} />
                <Route path="/home" element={<Home />} />
                <Route path="/book/:id" element={<BookDetails />} />
                <Route path="*" element={<Navigate to="/home" replace />} />
              </Routes>
            </div>
          </CSSTransition>
        </TransitionGroup>
      </main>
    </>
  );
};

export default App;
