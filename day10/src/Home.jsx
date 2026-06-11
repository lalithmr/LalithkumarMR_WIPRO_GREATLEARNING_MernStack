import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import withLoading from './withLoading';
import UserGreetingTracker from './RenderPropsComponent';

const BookList = ({ books }) => (
  <div className="books-grid">
    {books.map((book) => (
      <Link to={`/book/${book.id}`} key={book.id} style={{ textDecoration: 'none' }}>
        <div className="book-card">
          <img src={book.cover} alt={book.title} className="book-cover" />
          <div className="book-info">
            <h3 className="book-title">{book.title}</h3>
            <p className="book-author">{book.author}</p>
            <div className="book-footer">
              <span className="book-price">${book.price.toFixed(2)}</span>
              <span className="btn">Details</span>
            </div>
          </div>
        </div>
      </Link>
    ))}
  </div>
);

const BookListWithLoading = withLoading(BookList);

const Home = () => {
  const [books, setBooks] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const response = await axios.get('http://localhost:5000/books');
        setBooks(response.data);
      } catch (error) {
        console.error("Failed to fetch books", error);
      } finally {
        setTimeout(() => setIsLoading(false), 800); // Simulate network delay for demo
      }
    };
    fetchBooks();
  }, []);

  return (
    <div className="home-page">
      <UserGreetingTracker render={({ greeting, time }) => (
        <div className="render-props-box">
          <div className="render-props-greeting">✨ {greeting}</div>
          <div className="render-props-time">Current time: {time}</div>
        </div>
      )} />
      <h2>Discover Your Next Great Read</h2>
      <BookListWithLoading isLoading={isLoading} books={books} />
    </div>
  );
};

export default Home;
