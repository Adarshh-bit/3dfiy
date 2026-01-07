import React from 'react';
import { Box, Typography } from '@mui/material';

const Footer = () => {
  return (
    <Box sx={{ p: 2, mt: 'auto', backgroundColor: 'grey.200' }}>
      <Typography variant="body2" align="center">
        © 2026 3D Fitting Room. All rights reserved.
      </Typography>
    </Box>
  );
};

export default Footer;