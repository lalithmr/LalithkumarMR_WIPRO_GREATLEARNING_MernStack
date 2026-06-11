import React from 'react';
import { ThemeProvider } from './components/challenge5/ThemeContext';
import ThemeToggle from './components/challenge5/ThemeToggle';
import OfflineBanner from './components/challenge6/OfflineBanner';
import WorkoutTracker from './components/challenge7/WorkoutTracker';
import ProductList from './components/challenge8/ProductList';
import { Provider } from 'react-redux';
import { store } from './components/challenge8/store';

function AppContent() {
  return (
    <div className="container">
      <OfflineBanner />
      
      <div className="header">
        <h1>React Hooks & State Management</h1>
        <p>Day 12 Challenge Showcase</p>
      </div>

      <ThemeToggle />
      <WorkoutTracker />
      <ProductList />
    </div>
  );
}

function App() {
  return (
    <Provider store={store}>
      <ThemeProvider>
        <AppContent />
      </ThemeProvider>
    </Provider>
  );
}

export default App;
