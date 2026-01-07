import React, { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { Box, Typography, Paper } from '@mui/material';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';

const AvatarUpload = ({ onUpload }) => {
  const onDrop = useCallback((acceptedFiles) => {
    // Handle file upload
    console.log('Files uploaded:', acceptedFiles);
    if (onUpload) onUpload(acceptedFiles);
  }, [onUpload]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({ onDrop });

  return (
    <Paper sx={{ p: 3, textAlign: 'center' }}>
      <Box {...getRootProps()} sx={{ border: '2px dashed grey', p: 3, cursor: 'pointer' }}>
        <input {...getInputProps()} />
        <CloudUploadIcon sx={{ fontSize: 48, color: 'grey.500' }} />
        <Typography variant="h6">
          {isDragActive ? 'Drop the files here...' : 'Drag & drop an image here, or click to select'}
        </Typography>
        <Typography variant="body2" color="textSecondary">
          Upload an image to create your avatar
        </Typography>
      </Box>
    </Paper>
  );
};

export default AvatarUpload;