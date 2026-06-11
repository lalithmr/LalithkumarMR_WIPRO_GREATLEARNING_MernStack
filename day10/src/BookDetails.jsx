import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import withLoading from './withLoading';

const BookDetailsContent = ({ book }) => {
  const navigate = useNavigate();

  if (!book) return null;

  return (
    <div>
      <button className="btn" onClick={() => navigate(-1)} style={{ marginBottom: '1.5rem', backgroundColor: 'var(--border-color)', color: 'var(--text-main)' }}>
        &larr; Back to Home
      </button>
      <div className="book-details-wrapper">
        <img src={book.cover} alt={book.title} className="book-details-cover" />
        <div className="book-details-info">
          <h1>{book.title}</h1>
          <h3>by {book.author} &middot; {book.year}</h3>
          <div className="book-details-price">${book.price.toFixed(2)}</div>
          <p>{book.description}</p>
          <button className="btn" style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}>
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

const BookDetailsContentWithLoading = withLoading(BookDetailsContent);

const BookDetails = () => {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchBook = async () => {
      try {
        const response = await axios.get(`http://localhost:5000/books/${id}`);
        setBook(response.data);
      } catch (error) {
        console.error("Failed to fetch book details", error);
      } finally {
        setTimeout(() => setIsLoading(false), 500); // Simulate network delay for demo
      }
    };
    fetchBook();
  }, [id]);

  return (
    <div className="book-details-page">
      <BookDetailsContentWithLoading isLoading={isLoading} book={book} />
    </div>
  );
};

export default BookDetails;
