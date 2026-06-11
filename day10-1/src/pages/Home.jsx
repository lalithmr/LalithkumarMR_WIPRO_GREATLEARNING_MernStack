import React, { useState, useEffect } from 'react';
import BookStore from '../flux/BookStore';
import BookList from '../components/BookList';

const Home = () => {
  // 1. Initialize state from Store (Flux Data Flow)
  const [books, setBooks] = useState(BookStore.getBooks());

  useEffect(() => {
    // 2. Define callback to handle Store updates
    const handleStoreChange = () => {
      setBooks(BookStore.getBooks());
    };

    // 3. Component Lifecycle: Add listener when component mounts
    BookStore.addChangeListener(handleStoreChange);

    // 4. Component Lifecycle: Remove listener when component unmounts to prevent memory leaks
    return () => {
      BookStore.removeChangeListener(handleStoreChange);
    };
  }, []);

  return (
    <div className="page-enter">
      <div className="page-header">
        <h1 className="page-title">Discover Books</h1>
        <p className="text-secondary">Explore our collection of top-rated books.</p>
      </div>
      <BookList books={books} />
    </div>
  );
};

export default Home;
