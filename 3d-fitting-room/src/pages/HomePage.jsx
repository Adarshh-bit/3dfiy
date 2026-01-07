import React from 'react';
import { useNavigate } from 'react-router-dom';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardActions from '@mui/material/CardActions';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import CheckroomIcon from '@mui/icons-material/Checkroom';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';

function HomePage({ avatar, selectedClothing }) {
  const navigate = useNavigate();

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box sx={{ textAlign: 'center', mb: 6 }}>
        <Typography variant="h2" component="h1" gutterBottom>
          3D Virtual Fitting Room
        </Typography>
        <Typography variant="h5" color="text.secondary" paragraph>
          Try clothes virtually before you buy them online
        </Typography>
      </Box>

      <Grid container spacing={4} justifyContent="center">
        {/* Step 1: Create Avatar */}
        <Grid item xs={12} md={4}>
          <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
            <CardContent sx={{ flexGrow: 1 }}>
              <Box sx={{ display: 'flex', justifyContent: 'center', mb: 2 }}>
                <PersonAddIcon sx={{ fontSize: 60, color: 'primary.main' }} />
              </Box>
              <Typography variant="h5" component="h2" gutterBottom>
                Step 1: Create Your 3D Avatar
              </Typography>
              <Typography>
                Upload your photo and our AI will generate a personalized 3D model with rigging for realistic movement.
              </Typography>
            </CardContent>
            <CardActions>
              <Button 
                fullWidth 
                variant="contained" 
                onClick={() => navigate('/create-avatar')}
                disabled={!!avatar}
              >
                {avatar ? 'Avatar Created ✓' : 'Create Avatar'}
              </Button>
            </CardActions>
          </Card>
        </Grid>

        {/* Step 2: Browse Clothing */}
        <Grid item xs={12} md={4}>
          <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
            <CardContent sx={{ flexGrow: 1 }}>
              <Box sx={{ display: 'flex', justifyContent: 'center', mb: 2 }}>
                <CheckroomIcon sx={{ fontSize: 60, color: 'secondary.main' }} />
              </Box>
              <Typography variant="h5" component="h2" gutterBottom>
                Step 2: Browse Clothing
              </Typography>
              <Typography>
                Upload shirts from any e-commerce site or choose from our collection. We'll convert them to 3D models.
              </Typography>
            </CardContent>
            <CardActions>
              <Button 
                fullWidth 
                variant="contained" 
                color="secondary"
                onClick={() => navigate('/clothing-library')}
                disabled={!avatar}
              >
                {selectedClothing ? 'Clothing Selected ✓' : 'Browse Clothing'}
              </Button>
            </CardActions>
          </Card>
        </Grid>

        {/* Step 3: Try On */}
        <Grid item xs={12} md={4}>
          <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
            <CardContent sx={{ flexGrow: 1 }}>
              <Box sx={{ display: 'flex', justifyContent: 'center', mb: 2 }}>
                <ShoppingCartIcon sx={{ fontSize: 60, color: 'success.main' }} />
              </Box>
              <Typography variant="h5" component="h2" gutterBottom>
                Step 3: Try & Buy
              </Typography>
              <Typography>
                See how clothes fit on your 3D avatar. Adjust, pose, and when ready, purchase from the original retailer.
              </Typography>
            </CardContent>
            <CardActions>
              <Button 
                fullWidth 
                variant="contained" 
                color="success"
                onClick={() => navigate('/fitting-room')}
                disabled={!avatar}
              >
                Enter Fitting Room
              </Button>
            </CardActions>
          </Card>
        </Grid>
      </Grid>

      {/* Status Display */}
      <Box sx={{ mt: 6, p: 3, bgcolor: 'background.paper', borderRadius: 2 }}>
        <Typography variant="h6" gutterBottom>
          Current Status:
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} md={6}>
            <Typography>
              <strong>Avatar:</strong> {avatar ? '✓ Ready' : '✗ Not created'}
            </Typography>
          </Grid>
          <Grid item xs={12} md={6}>
            <Typography>
              <strong>Selected Clothing:</strong> {selectedClothing ? '✓ Ready' : '✗ Not selected'}
            </Typography>
          </Grid>
        </Grid>
      </Box>
    </Container>
  );
}

export default HomePage;