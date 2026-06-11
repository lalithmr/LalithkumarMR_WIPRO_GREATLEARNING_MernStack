import React from 'react';

const ProductCard = ({ shouldCrash }) => {
  if (shouldCrash) {
    throw new Error('ProductCard crashed intentionally!');
  }

  return (
    <div className="product-card">
      <h4>Stable Product</h4>
      <p>This product card is rendering correctly.</p>
    </div>
  );
};

export default ProductCard;
