import React, { useState, useEffect } from 'react';
import { Box, Grid, Card, CardMedia, CardContent, Typography, Button } from '@mui/material';
import { getClothingItems } from '../../services/clothingService';

const ClothingSelector = ({ onSelect }) => {
  const [clothingItems, setClothingItems] = useState([]);

  useEffect(() => {
    const fetchClothing = async () => {
      try {
        const items = await getClothingItems();
        setClothingItems(items);
      } catch (error) {
        console.error('Failed to fetch clothing:', error);
      }
    };
    fetchClothing();
  }, []);

  return (
    <Box sx={{ mt: 2 }}>
      <Typography variant="h6">Select Clothing</Typography>
      <Grid container spacing={2}>
        {clothingItems.map((item) => (
          <Grid item xs={12} sm={6} md={4} key={item.id}>
            <Card>
              <CardMedia
                component="img"
                height="140"
                image={item.imageUrl}
                alt={item.name}
              />
              <CardContent>
                <Typography variant="h6">{item.name}</Typography>
                <Typography variant="body2">{item.description}</Typography>
              </CardContent>
              <Button onClick={() => onSelect(item)}>Select</Button>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default ClothingSelector;