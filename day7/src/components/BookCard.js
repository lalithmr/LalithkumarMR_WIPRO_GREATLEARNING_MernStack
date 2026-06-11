import React from 'react';
import { Card, CardContent, Typography, Box } from '@mui/material';

const BookCard = ({ title, author, price, viewMode }) => {
  return (
    <Card variant="outlined" sx={{ height: '100%', transition: '0.3s', '&:hover': { boxShadow: 3 } }}>
      <CardContent
        sx={{
          display: 'flex',
          flexDirection: viewMode === 'list' ? 'row' : 'column',
          justifyContent: 'space-between',
          alignItems: viewMode === 'list' ? 'center' : 'flex-start',
          '&:last-child': { pb: 2 }
        }}
      >
        <Box sx={{ mb: viewMode === 'list' ? 0 : 2, flexGrow: 1 }}>
          <Typography variant="h6" component="div" fontWeight="500">
            {title}
          </Typography>
          <Typography color="text.secondary" variant="body2">
            By {author}
          </Typography>
        </Box>
        <Typography variant="h6" color="primary" fontWeight="bold">
          ₹{price.toFixed(2)}
        </Typography>
      </CardContent>
    </Card>
  );
};

export default BookCard;
