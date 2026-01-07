import React, { useState, useRef, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment, Loader } from '@react-three/drei';
import { Box, Slider, Grid, Paper } from '@mui/material';
import AvatarModel from './AvatarModel';
import ClothingModel from './ClothingModel';
import Controls from './Controls';

function FittingRoom3D({ avatar, clothing }) {
  const canvasRef = useRef();
  const [cameraPosition, setCameraPosition] = useState([5, 2, 5]);
  const [avatarScale, setAvatarScale] = useState(1);
  const [clothingFit, setClothingFit] = useState({
    tightness: 0.5,
    length: 0.5,
    sleeveLength: 0.5
  });
  const [pose, setPose] = useState('standing');

  const handleResetCamera = () => {
    setCameraPosition([5, 2, 5]);
  };

  if (!avatar) {
    return (
      <Box sx={{ textAlign: 'center', p: 4 }}>
        <Typography variant="h6">
          Please create an avatar first
        </Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ height: '600px', position: 'relative' }}>
      <Canvas
        ref={canvasRef}
        camera={{ position: cameraPosition, fov: 50 }}
        style={{ background: '#f0f0f0', borderRadius: '8px' }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.5} />
          <directionalLight position={[10, 10, 5]} intensity={1} />
          <Environment preset="studio" />
          
          {/* Avatar */}
          <AvatarModel 
            avatarData={avatar} 
            scale={avatarScale}
            pose={pose}
          />
          
          {/* Clothing */}
          {clothing && (
            <ClothingModel 
              clothingData={clothing}
              fitSettings={clothingFit}
              pose={pose}
            />
          )}
          
          <OrbitControls 
            enablePan={true}
            enableZoom={true}
            enableRotate={true}
          />
        </Suspense>
      </Canvas>
      
      {/* Controls Panel */}
      <Controls
        onCameraReset={handleResetCamera}
        avatarScale={avatarScale}
        onAvatarScaleChange={setAvatarScale}
        clothingFit={clothingFit}
        onClothingFitChange={setClothingFit}
        pose={pose}
        onPoseChange={setPose}
      />
      
      <Loader />
    </Box>
  );
}

export default FittingRoom3D;