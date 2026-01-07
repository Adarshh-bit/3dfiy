import React, { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { Box, Typography } from '@mui/material';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';

const FileUpload = ({ onFileSelect, accept, message }) => {
  const onDrop = useCallback((acceptedFiles) => {
    if (onFileSelect) onFileSelect(acceptedFiles);
  }, [onFileSelect]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: accept || 'image/*'
  });

  return (
    <Box {...getRootProps()} sx={{ border: '2px dashed grey', p: 3, textAlign: 'center', cursor: 'pointer' }}>
      <input {...getInputProps()} />
      <CloudUploadIcon sx={{ fontSize: 48, color: 'grey.500' }} />
      <Typography>
        {isDragActive ? 'Drop the files here...' : message || 'Drag & drop files here, or click to select'}
      </Typography>
    </Box>
  );
};

export default FileUpload;