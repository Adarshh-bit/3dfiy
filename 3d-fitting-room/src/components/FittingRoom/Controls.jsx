import React from 'react';
import { Box, Button, Typography, Grid } from '@mui/material';
import RotateLeftIcon from '@mui/icons-material/RotateLeft';
import RotateRightIcon from '@mui/icons-material/RotateRight';
import ZoomInIcon from '@mui/icons-material/ZoomIn';
import ZoomOutIcon from '@mui/icons-material/ZoomOut';

const Controls = ({ onRotate, onZoom, onReset }) => {
  return (
    <Box sx={{ mt: 2 }}>
      <Typography variant="h6">Controls</Typography>
      <Grid container spacing={2}>
        <Grid item>
          <Button variant="outlined" startIcon={<RotateLeftIcon />} onClick={() => onRotate(-90)}>
            Rotate Left
          </Button>
        </Grid>
        <Grid item>
          <Button variant="outlined" startIcon={<RotateRightIcon />} onClick={() => onRotate(90)}>
            Rotate Right
          </Button>
        </Grid>
        <Grid item>
          <Button variant="outlined" startIcon={<ZoomInIcon />} onClick={() => onZoom(1.1)}>
            Zoom In
          </Button>
        </Grid>
        <Grid item>
          <Button variant="outlined" startIcon={<ZoomOutIcon />} onClick={() => onZoom(0.9)}>
            Zoom Out
          </Button>
        </Grid>
        <Grid item>
          <Button variant="outlined" onClick={onReset}>
            Reset
          </Button>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Controls;