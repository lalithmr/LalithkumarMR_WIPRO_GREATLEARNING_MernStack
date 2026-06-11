import React from 'react';

const BookList = ({ books }) => {
  if (books.length === 0) {
    return <div className="glass-card"><p>No books available.</p></div>;
  }

  return (
    <div className="book-grid">
      {books.map(book => (
        <div key={book.id} className="glass-card book-card">
          <h3 className="book-title">{book.title}</h3>
          <p className="book-author">By {book.author}</p>
          <div className="book-price">₹{parseFloat(book.price).toFixed(2)}</div>
        </div>
      ))}
    </div>
  );
};

export default BookList;
