import React, { useState, useRef } from 'react';
import BookCard from './BookCard';

const BookList = ({ books }) => {
  const [viewMode, setViewMode] = useState('grid');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Ref for uncontrolled component
  const searchRef = useRef(null);

  const handleSearch = (e) => {
    setSearchQuery(e.target.value);
  };

  const handleFocus = () => {
    if (searchRef.current) {
      searchRef.current.focus();
    }
  };

  const filteredBooks = books.filter((book) => {
    return book.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
           book.author.toLowerCase().includes(searchQuery.toLowerCase());
  });

  return (
    <div>
      <div className="row mb-3">
        <div className="col-sm-8 d-flex">
          <input
            type="text"
            className="form-control me-2"
            placeholder="Search books..."
            value={searchQuery}
            onChange={handleSearch}
            ref={searchRef}
          />
          <button className="btn btn-secondary" onClick={handleFocus}>
            Focus
          </button>
        </div>
        
        <div className="col-sm-4 text-end">
          <button 
            className={`btn btn-sm me-2 ${viewMode === 'grid' ? 'btn-primary' : 'btn-light'}`}
            onClick={() => setViewMode('grid')}
          >
            Grid
          </button>
          <button 
            className={`btn btn-sm ${viewMode === 'list' ? 'btn-primary' : 'btn-light'}`}
            onClick={() => setViewMode('list')}
          >
            List
          </button>
        </div>
      </div>

      <div className="row">
        {filteredBooks.length > 0 ? (
          filteredBooks.map((book) => (
            <div className={viewMode === 'grid' ? 'col-md-6 mb-3' : 'col-12 mb-3'} key={book.id}>
              <BookCard 
                title={book.title}
                author={book.author}
                price={book.price}
                viewMode={viewMode}
              />
            </div>
          ))
        ) : (
          <p className="text-center mt-4">No books found.</p>
        )}
      </div>
    </div>
  );
};

export default BookList;
