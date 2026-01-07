import React, { useState } from 'react';
import { Container, Typography, Box } from '@mui/material';
import AvatarUpload from '../components/AvatarCreator/AvatarUpload';
import AvatarViewer from '../components/AvatarCreator/AvatarViewer';
import AvatarProcessing from '../components/AvatarCreator/AvatarProcessing';

const AvatarCreator = ({ onAvatarCreated }) => {
  const [uploadedFile, setUploadedFile] = useState(null);
  const [avatar, setAvatar] = useState(null);

  const handleFileUpload = (files) => {
    setUploadedFile(files[0]);
  };

  const handleAvatarProcessed = (processedAvatar) => {
    setAvatar(processedAvatar);
    if (onAvatarCreated) onAvatarCreated(processedAvatar);
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h4" gutterBottom>
        Create Your Avatar
      </Typography>
      <Box sx={{ mb: 4 }}>
        <AvatarUpload onUpload={handleFileUpload} />
      </Box>
      {uploadedFile && (
        <Box sx={{ mb: 4 }}>
          <AvatarProcessing
            imageFile={uploadedFile}
            onProcessed={handleAvatarProcessed}
          />
        </Box>
      )}
      <AvatarViewer avatarModel={avatar?.modelUrl} />
    </Container>
  );
};

export default AvatarCreator;