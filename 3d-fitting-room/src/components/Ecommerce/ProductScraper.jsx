import React, { useState } from 'react';
import {
  Box,
  TextField,
  Button,
  Card,
  CardContent,
  CardMedia,
  Typography,
  Grid,
  Chip,
  CircularProgress
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import { ecommerceApi } from '../../services/api';

function ProductScraper({ onProductSelect }) {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [product, setProduct] = useState(null);
  const [error, setError] = useState('');

  const handleScrape = async () => {
    if (!url) return;
    
    setLoading(true);
    setError('');
    
    try {
      const response = await ecommerceApi.getProductInfo(url);
      setProduct(response.data);
    } catch (err) {
      setError('Failed to fetch product information. Please check the URL.');
      console.error('Scraping error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleUseProduct = () => {
    if (product && product.images && product.images.length > 0) {
      onProductSelect({
        name: product.title,
        brand: product.brand,
        images: product.images,
        price: product.price,
        sourceUrl: url,
        category: determineCategory(product.title)
      });
    }
  };

  const determineCategory = (title) => {
    const lowerTitle = title.toLowerCase();
    if (lowerTitle.includes('shirt') || lowerTitle.includes('t-shirt') || lowerTitle.includes('blouse')) {
      return 'shirt';
    } else if (lowerTitle.includes('pant') || lowerTitle.includes('trouser')) {
      return 'pants';
    } else if (lowerTitle.includes('dress')) {
      return 'dress';
    } else if (lowerTitle.includes('jacket') || lowerTitle.includes('coat')) {
      return 'jacket';
    } else {
      return 'shirt'; // default
    }
  };

  return (
    <Box sx={{ maxWidth: 800, mx: 'auto', p: 3 }}>
      <Typography variant="h6" gutterBottom>
        Import from E-commerce Site
      </Typography>
      
      <Box sx={{ display: 'flex', gap: 2, mb: 3 }}>
        <TextField
          fullWidth
          placeholder="Paste product URL (Amazon, Zalando, H&M, etc.)"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          size="small"
        />
        <Button
          variant="contained"
          startIcon={<SearchIcon />}
          onClick={handleScrape}
          disabled={loading || !url}
        >
          {loading ? <CircularProgress size={24} /> : 'Import'}
        </Button>
      </Box>

      {error && (
        <Typography color="error" sx={{ mb: 2 }}>
          {error}
        </Typography>
      )}

      {product && (
        <Card>
          <Grid container>
            <Grid item xs={12} md={4}>
              <CardMedia
                component="img"
                height="300"
                image={product.images?.[0] || ''}
                alt={product.title}
                sx={{ objectFit: 'contain', p: 2 }}
              />
            </Grid>
            <Grid item xs={12} md={8}>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  {product.title}
                </Typography>
                
                {product.brand && (
                  <Chip 
                    label={product.brand} 
                    size="small" 
                    sx={{ mr: 1, mb: 1 }}
                  />
                )}
                
                {product.price && (
                  <Typography variant="h5" color="primary" gutterBottom>
                    {product.price}
                  </Typography>
                )}
                
                {product.description && (
                  <Typography variant="body2" color="text.secondary" paragraph>
                    {product.description.substring(0, 200)}...
                  </Typography>
                )}
                
                <Box sx={{ mt: 2 }}>
                  <Typography variant="subtitle2" gutterBottom>
                    Available Colors:
                  </Typography>
                  <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                    {product.colors?.map((color, index) => (
                      <Chip
                        key={index}
                        label={color.name}
                        size="small"
                        sx={{ 
                          bgcolor: color.hex || '#ccc',
                          color: getContrastColor(color.hex)
                        }}
                      />
                    ))}
                  </Box>
                </Box>
                
                <Box sx={{ mt: 3 }}>
                  <Button
                    variant="contained"
                    onClick={handleUseProduct}
                    fullWidth
                  >
                    Use This Product in Fitting Room
                  </Button>
                </Box>
              </CardContent>
            </Grid>
          </Grid>
        </Card>
      )}

      {/* Supported sites info */}
      <Box sx={{ mt: 3, p: 2, bgcolor: 'background.default', borderRadius: 1 }}>
        <Typography variant="subtitle2" gutterBottom>
          Supported E-commerce Sites:
        </Typography>
        <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
          {['Amazon', 'Zalando', 'H&M', 'Zara', 'ASOS', 'Nike', 'Adidas'].map((site) => (
            <Chip key={site} label={site} size="small" />
          ))}
        </Box>
      </Box>
    </Box>
  );
}

// Helper function for color contrast
function getContrastColor(hexcolor) {
  if (!hexcolor) return '#000';
  const r = parseInt(hexcolor.substr(1, 2), 16);
  const g = parseInt(hexcolor.substr(3, 2), 16);
  const b = parseInt(hexcolor.substr(5, 2), 16);
  const brightness = (r * 299 + g * 587 + b * 114) / 1000;
  return brightness > 128 ? '#000' : '#fff';
}

export default ProductScraper;