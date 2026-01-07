import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import Box from '@mui/material/Box';

// Components
import Header from './components/Layout/Header';
import Footer from './components/Layout/Footer';
import HomePage from './pages/HomePage';
import AvatarCreator from './pages/AvatarCreator';
import FittingRoom from './pages/FittingRoom';
import ClothingLibrary from './pages/ClothingLibrary';

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#3f51b5',
    },
    secondary: {
      main: '#f50057',
    },
  },
});

function App() {
  const [avatar, setAvatar] = useState(null);
  const [selectedClothing, setSelectedClothing] = useState(null);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
          <Header />
          <Box component="main" sx={{ flexGrow: 1 }}>
            <Routes>
              <Route path="/" element={
                <HomePage 
                  avatar={avatar}
                  selectedClothing={selectedClothing}
                />
              } />
              <Route path="/create-avatar" element={
                <AvatarCreator 
                  onAvatarCreated={setAvatar}
                />
              } />
              <Route path="/fitting-room" element={
                <FittingRoom 
                  avatar={avatar}
                  selectedClothing={selectedClothing}
                  onClothingSelect={setSelectedClothing}
                />
              } />
              <Route path="/clothing-library" element={
                <ClothingLibrary 
                  onClothingSelect={setSelectedClothing}
                />
              } />
            </Routes>
          </Box>
          <Footer />
        </Box>
      </Router>
    </ThemeProvider>
  );
}

export default App;