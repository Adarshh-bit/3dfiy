import React, { useState } from 'react';
import { useDropzone } from 'react-dropzone';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import { processClothingImage } from '../../services/clothingService';

function ClothingUpload({ onClothingProcessed }) {
  const [uploading, setUploading] = useState(false);
  const [imageUrl, setImageUrl] = useState('');
  const [preview, setPreview] = useState(null);
  const [clothingInfo, setClothingInfo] = useState({
    name: '',
    brand: '',
    sourceUrl: '',
    category: 'shirt'
  });

  const handleUrlUpload = async () => {
    if (!imageUrl) return;
    
    setUploading(true);
    try {
      const clothingData = await processClothingImage(imageUrl, clothingInfo);
      onClothingProcessed(clothingData);
    } catch (error) {
      console.error('Error processing clothing:', error);
      alert('Failed to process image URL');
    } finally {
      setUploading(false);
    }
  };

  const { getRootProps, getInputProps } = useDropzone({
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png', '.webp']
    },
    maxFiles: 1,
    onDrop: async (acceptedFiles) => {
      const file = acceptedFiles[0];
      if (file) {
        const previewUrl = URL.createObjectURL(file);
        setPreview(previewUrl);
        
        setUploading(true);
        try {
          const clothingData = await processClothingImage(file, clothingInfo);
          onClothingProcessed(clothingData);
        } catch (error) {
          console.error('Error processing clothing:', error);
          alert('Failed to process image');
        } finally {
          setUploading(false);
        }
      }
    }
  });

  return (
    <Box sx={{ maxWidth: 800, mx: 'auto', p: 3 }}>
      <Typography variant="h5" gutterBottom>
        Add Clothing Item
      </Typography>
      
      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          {/* URL Input */}
          <Box sx={{ mb: 3 }}>
            <Typography variant="subtitle1" gutterBottom>
              Or paste image URL from e-commerce site:
            </Typography>
            <Grid container spacing={1}>
              <Grid item xs={9}>
                <TextField
                  fullWidth
                  size="small"
                  placeholder="Paste image URL here"
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                />
              </Grid>
              <Grid item xs={3}>
                <Button
                  fullWidth
                  variant="contained"
                  onClick={handleUrlUpload}
                  disabled={!imageUrl || uploading}
                >
                  Upload
                </Button>
              </Grid>
            </Grid>
          </Box>
          
          {/* Clothing Info Form */}
          <Box sx={{ mb: 3 }}>
            <TextField
              fullWidth
              label="Clothing Name"
              value={clothingInfo.name}
              onChange={(e) => setClothingInfo({...clothingInfo, name: e.target.value})}
              sx={{ mb: 2 }}
            />
            <TextField
              fullWidth
              label="Brand"
              value={clothingInfo.brand}
              onChange={(e) => setClothingInfo({...clothingInfo, brand: e.target.value})}
              sx={{ mb: 2 }}
            />
            <TextField
              fullWidth
              label="Source URL"
              value={clothingInfo.sourceUrl}
              onChange={(e) => setClothingInfo({...clothingInfo, sourceUrl: e.target.value})}
              sx={{ mb: 2 }}
            />
          </Box>
        </Grid>
        
        <Grid item xs={12} md={6}>
          {/* Image Upload Area */}
          <Box
            {...getRootProps()}
            sx={{
              border: '2px dashed #ccc',
              borderRadius: 2,
              p: 4,
              height: '300px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              '&:hover': {
                borderColor: 'primary.main',
                bgcolor: 'action.hover'
              }
            }}
          >
            <input {...getInputProps()} />
            {preview ? (
              <img 
                src={preview} 
                alt="Clothing preview" 
                style={{ 
                  maxWidth: '100%', 
                  maxHeight: '100%',
                  borderRadius: '4px'
                }} 
              />
            ) : (
              <Box sx={{ textAlign: 'center' }}>
                <CloudUploadIcon sx={{ fontSize: 60, color: 'primary.main', mb: 2 }} />
                <Typography>Drag & drop clothing image</Typography>
                <Typography variant="caption" sx={{ display: 'block', mt: 1 }}>
                  or click to select file
                </Typography>
              </Box>
            )}
          </Box>
        </Grid>
      </Grid>
      
      {uploading && (
        <Box sx={{ textAlign: 'center', mt: 2 }}>
          <Typography>Processing clothing image and creating 3D model...</Typography>
        </Box>
      )}
    </Box>
  );
}

export default ClothingUpload;