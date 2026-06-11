import React, { useState } from 'react';
import PropTypes from 'prop-types';
import AuthorInfo from './AuthorInfo';

const BookCard = (props) => {
  const [showInfo, setShowInfo] = useState(false);

  const handleToggle = () => {
    setShowInfo(!showInfo);
  };

  return (
    <div className="card h-100">
      <div className="card-body">
        <h5>{props.title}</h5>
        <p className="text-muted">By {props.author}</p>
        <p>Price: ₹{props.price}</p>
        <button className="btn btn-outline-info btn-sm" onClick={handleToggle}>
          {showInfo ? 'Hide Details' : 'Show Details'}
        </button>
      </div>
      
      {showInfo && (
        <div className="card-footer bg-white">
          <AuthorInfo author={props.author} />
        </div>
      )}
    </div>
  );
};

BookCard.propTypes = {
  title: PropTypes.string.isRequired,
  author: PropTypes.string.isRequired,
  price: PropTypes.number.isRequired,
  viewMode: PropTypes.string
};

export default BookCard;
