import React from 'react';
import AddBookForm from '../components/AddBookForm';

const AddBookPage = () => {
  return (
    <div className="page-enter">
      <div className="page-header">
        <h1 className="page-title">Add New Book</h1>
        <p className="text-secondary">Expand the BookVerse collection by adding a new book.</p>
      </div>
      <AddBookForm />
    </div>
  );
};

export default AddBookPage;
