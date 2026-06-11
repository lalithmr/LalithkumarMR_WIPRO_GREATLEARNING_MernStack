import React from 'react';

const withLoading = (WrappedComponent) => {
  return ({ isLoading, ...props }) => {
    if (isLoading) {
      return (
        <div className="loading-spinner">
          <p>Loading Data...</p>
        </div>
      );
    }
    return <WrappedComponent {...props} />;
  };
};

export default withLoading;
