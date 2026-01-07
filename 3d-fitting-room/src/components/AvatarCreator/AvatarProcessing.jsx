import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Box from '@mui/material/Box';
import LinearProgress from '@mui/material/LinearProgress';
import Typography from '@mui/material/Typography';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ErrorIcon from '@mui/icons-material/Error';
import { avatarApi } from '../../services/api';

function AvatarProcessing({ imageFile, onComplete }) {
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState('initializing');
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    processImage();
  }, []);

  const processImage = async () => {
    try {
      setStatus('uploading');
      setProgress(10);

      // Upload image
      const formData = new FormData();
      formData.append('image', imageFile);
      formData.append('userId', 'current-user'); // Replace with actual user ID

      setStatus('generating_3d');
      setProgress(30);

      // Call avatar generation API
      const response = await avatarApi.generate(formData);
      
      setProgress(70);
      setStatus('rigging');
      
      // Simulate rigging process
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      setProgress(90);
      setStatus('finalizing');
      
      // Wait a bit more for finalization
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setProgress(100);
      setStatus('completed');
      
      onComplete(response.avatar);
      
    } catch (err) {
      console.error('Processing error:', err);
      setError(err.message || 'Failed to generate avatar');
      setStatus('error');
    }
  };

  const getStatusMessage = () => {
    const messages = {
      initializing: 'Initializing...',
      uploading: 'Uploading image...',
      generating_3d: 'Generating 3D model...',
      rigging: 'Adding skeleton and rigging...',
      finalizing: 'Finalizing avatar...',
      completed: 'Avatar created successfully!',
      error: 'Error creating avatar'
    };
    return messages[status] || 'Processing...';
  };

  return (
    <Box sx={{ 
      maxWidth: 500, 
      mx: 'auto', 
      p: 4, 
      textAlign: 'center' 
    }}>
      {status === 'completed' ? (
        <>
          <CheckCircleIcon sx={{ fontSize: 80, color: 'success.main', mb: 2 }} />
          <Typography variant="h5" gutterBottom>
            Avatar Created!
          </Typography>
          <Typography variant="body1" paragraph>
            Your 3D avatar has been generated and rigged for animation.
          </Typography>
          <Box sx={{ mt: 3 }}>
            <Typography variant="subtitle1">
              <strong>Generated Features:</strong>
            </Typography>
            <ul style={{ textAlign: 'left', marginTop: '8px' }}>
              <li>Full body rigging with 54 bones</li>
              <li>Compatible with Mixamo animations</li>
              <li>Adjustable measurements</li>
              <li>Multiple poses included</li>
            </ul>
          </Box>
        </>
      ) : status === 'error' ? (
        <>
          <ErrorIcon sx={{ fontSize: 80, color: 'error.main', mb: 2 }} />
          <Typography variant="h5" gutterBottom color="error">
            Error
          </Typography>
          <Typography variant="body1" paragraph>
            {error}
          </Typography>
        </>
      ) : (
        <>
          <Typography variant="h5" gutterBottom>
            Creating Your 3D Avatar
          </Typography>
          <Box sx={{ mt: 4, mb: 3 }}>
            <LinearProgress 
              variant="determinate" 
              value={progress} 
              sx={{ height: 10, borderRadius: 5 }}
            />
            <Typography variant="body2" sx={{ mt: 1 }}>
              {progress}% - {getStatusMessage()}
            </Typography>
          </Box>
          
          {/* Processing steps visualization */}
          <Box sx={{ mt: 4, textAlign: 'left' }}>
            <Typography variant="subtitle2" gutterBottom>
              Processing Steps:
            </Typography>
            {[
              { key: 'uploading', label: 'Image Upload' },
              { key: 'generating_3d', label: '3D Model Generation' },
              { key: 'rigging', label: 'Skeleton Rigging' },
              { key: 'finalizing', label: 'Finalization' }
            ].map((step) => (
              <Box 
                key={step.key}
                sx={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  mb: 1,
                  color: status === step.key ? 'primary.main' : 
                         ['completed', 'error'].includes(status) ? 'text.disabled' :
                         'text.secondary'
                }}
              >
                <Box
                  sx={{
                    width: 20,
                    height: 20,
                    borderRadius: '50%',
                    bgcolor: status === step.key ? 'primary.main' : 
                             ['completed', 'finalizing'].includes(status) ? 'success.main' :
                             'action.disabled',
                    mr: 2
                  }}
                />
                <Typography>{step.label}</Typography>
              </Box>
            ))}
          </Box>
        </>
      )}
    </Box>
  );
}

export default AvatarProcessing;