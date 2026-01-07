import React from 'react';
import { Container, Typography, Box, Divider } from '@mui/material';
import ClothingUpload from '../components/Clothing/ClothingUpload';
import ClothingSelector from '../components/Clothing/ClothingSelector';
import ClothingPreview from '../components/Clothing/ClothingPreview';
import ProductScraper from '../components/Ecommerce/ProductScraper';

const ClothingLibrary = ({ onClothingSelect }) => {
  const handleProductScraped = (productData) => {
    // Here you can integrate the scraped product data with your clothing system
    console.log('Product scraped:', productData);
    // You could automatically create a clothing item from the scraped data
    // or show it in a preview, etc.
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom>
        Clothing Library
      </Typography>

      <Box sx={{ mb: 4 }}>
        <Typography variant="h6" gutterBottom>
          Upload Your Own Clothing
        </Typography>
        <ClothingUpload />
      </Box>

      <Divider sx={{ my: 4 }} />

      <Box sx={{ mb: 4 }}>
        <Typography variant="h6" gutterBottom>
          Scrape Products from E-commerce Sites
        </Typography>
        <ProductScraper onProductScraped={handleProductScraped} />
      </Box>

      <Divider sx={{ my: 4 }} />

      <Box sx={{ mb: 4 }}>
        <Typography variant="h6" gutterBottom>
          Browse Available Clothing
        </Typography>
        <ClothingSelector onSelect={onClothingSelect} />
      </Box>

      <Box>
        <Typography variant="h6" gutterBottom>
          Preview Selected Clothing
        </Typography>
        <ClothingPreview />
      </Box>
    </Container>
  );
};

export default ClothingLibrary;