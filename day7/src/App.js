import React from 'react';
import BookList from './components/BookList';
import { Container, Typography, Box } from '@mui/material';
import './index.css';

const featuredBooks = [
  { id: 1, title: 'The MAss ', author: 'Lalith', price: 1599 },
  { id: 2, title: '1999', author: 'The Kargil', price: 1250 },
  { id: 3, title: 'To Kill a Mockingbird', author: 'Harper Lee', price: 1425 },
  { id: 4, title: 'Pride and Prejudice', author: 'Jane Austen', price: 999 },
];

function App() {
  return (
    <Container maxWidth="md">
      <Box sx={{ my: 4, textAlign: 'center' }}>
        <Typography variant="h3" component="h1" gutterBottom color="primary" fontWeight="bold">
          BookVerse
        </Typography>
        <Typography variant="subtitle1" color="text.secondary" gutterBottom>
          Discover your next great read from our featured collection.
        </Typography>
      </Box>
      <BookList books={featuredBooks} />
    </Container>
  );
}

export default App;
