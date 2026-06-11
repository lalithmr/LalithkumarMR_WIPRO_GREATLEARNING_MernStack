import React from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { useNavigate } from 'react-router-dom';
import { BookActions } from '../flux/BookActions';

const AddBookSchema = Yup.object().shape({
  title: Yup.string()
    .min(2, 'Title must be at least 2 characters')
    .required('Title is required'),
  author: Yup.string()
    .min(2, 'Author name must be at least 2 characters')
    .required('Author is required'),
  price: Yup.number()
    .positive('Price must be greater than 0')
    .required('Price is required'),
});

const AddBookForm = () => {
  const navigate = useNavigate();

  return (
    <div className="form-container glass-card">
      <Formik
        initialValues={{ title: '', author: '', price: '' }}
        validationSchema={AddBookSchema}
        onSubmit={(values, { setSubmitting }) => {
          // Dispatch action via Flux architecture
          BookActions.addBook(values);
          setSubmitting(false);
          // Navigate to Home page to reflect SPA behavior
          navigate('/');
        }}
      >
        {({ isSubmitting }) => (
          <Form>
            <div className="form-group">
              <label htmlFor="title" className="form-label">Book Title</label>
              <Field
                type="text"
                name="title"
                className="form-control"
                placeholder="Enter book title"
              />
              <ErrorMessage name="title" component="div" className="error-message" />
            </div>

            <div className="form-group">
              <label htmlFor="author" className="form-label">Author Name</label>
              <Field
                type="text"
                name="author"
                className="form-control"
                placeholder="Enter author name"
              />
              <ErrorMessage name="author" component="div" className="error-message" />
            </div>

            <div className="form-group">
              <label htmlFor="price" className="form-label">Price (₹)</label>
              <Field
                type="number"
                name="price"
                step="0.01"
                className="form-control"
                placeholder="Enter price"
              />
              <ErrorMessage name="price" component="div" className="error-message" />
            </div>

            <button type="submit" disabled={isSubmitting} className="btn btn-primary">
              {isSubmitting ? 'Adding...' : 'Add Book'}
            </button>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default AddBookForm;
