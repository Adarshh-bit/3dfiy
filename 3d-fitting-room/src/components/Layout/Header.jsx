import React from 'react';
import { AppBar, Toolbar, Typography, Button } from '@mui/material';
import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <AppBar position="static">
      <Toolbar>
        <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
          3D Fitting Room
        </Typography>
        <Button color="inherit" component={Link} to="/">Home</Button>
        <Button color="inherit" component={Link} to="/create-avatar">Create Avatar</Button>
        <Button color="inherit" component={Link} to="/fitting-room">Fitting Room</Button>
        <Button color="inherit" component={Link} to="/clothing-library">Clothing Library</Button>
      </Toolbar>
    </AppBar>
  );
};

export default Header;