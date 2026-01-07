import React from 'react';
import { Box, Typography, Card, CardMedia, CardContent } from '@mui/material';

const ClothingPreview = ({ clothing }) => {
  if (!clothing) {
    return (
      <Box sx={{ mt: 2 }}>
        <Typography>No clothing selected</Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ mt: 2 }}>
      <Typography variant="h6">Selected Clothing</Typography>
      <Card>
        <CardMedia
          component="img"
          height="200"
          image={clothing.imageUrl}
          alt={clothing.name}
        />
        <CardContent>
          <Typography variant="h5">{clothing.name}</Typography>
          <Typography variant="body2">{clothing.description}</Typography>
        </CardContent>
      </Card>
    </Box>
  );
};

export default ClothingPreview;