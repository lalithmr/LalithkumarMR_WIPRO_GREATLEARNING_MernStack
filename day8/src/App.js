import React from 'react';
import BookList from './components/BookList';
import './index.css';

const booksData = [
  { id: 1, title: 'The Mass', author: 'Lalith', price: 1599 },
  { id: 2, title: '1999', author: 'The Kargil', price: 1250 },
  { id: 3, title: 'To Kill a Mockingbird', author: 'Harper Lee', price: 1425 },
  { id: 4, title: 'Pride and Prejudice', author: 'Jane Austen', price: 999 },
];

function App() {
  return (
    <div className="container mt-4">
      <div className="text-center">
        <h1 className="text-primary">BookVerse</h1>
        <p>Discover your next great read from our featured collection.</p>
      </div>
      <hr />
      <BookList books={booksData} />
    </div>
  );
}

export default App;
