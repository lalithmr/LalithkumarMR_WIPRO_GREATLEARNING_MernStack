import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchProducts, updateProduct } from './productsSlice';

const ProductList = () => {
  const dispatch = useDispatch();
  const products = useSelector(state => state.products.items);
  const status = useSelector(state => state.products.status);
  const error = useSelector(state => state.products.error);

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchProducts());
    }
  }, [status, dispatch]);

  const handleUpdatePrice = (id, currentPrice) => {
    dispatch(updateProduct({ id, updates: { price: currentPrice + 500 } }));
  };

  if (status === 'loading') {
    return <p>Loading products...</p>;
  }

  if (status === 'failed') {
    return <p>Error: {error}</p>;
  }

  return (
    <div className="section">
      <h3>Global Product Management (Redux)</h3>
      {products.map(product => (
        <div key={product.id} className="product-item">
          <h4>{product.name}</h4>
          <p>Price: ₹{product.price}</p>
          <p>Stock: {product.stock}</p>
          <button className="btn" onClick={() => handleUpdatePrice(product.id, product.price)}>
            Increase Price (+₹500)
          </button>
        </div>
      ))}
    </div>
  );
};

export default ProductList;
