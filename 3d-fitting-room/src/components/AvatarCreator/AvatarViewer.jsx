import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, useGLTF } from '@react-three/drei';
import { Box, Typography, CircularProgress } from '@mui/material';

const RealAvatarModel = ({ modelUrl }) => {
  const { scene } = useGLTF(modelUrl);
  return <primitive object={scene} />;
};

const PlaceholderAvatarModel = () => {
  // Simple humanoid placeholder
  return (
    <group>
      {/* Head */}
      <mesh position={[0, 1.6, 0]}>
        <sphereGeometry args={[0.15, 16, 16]} />
        <meshStandardMaterial color="#ffdbac" />
      </mesh>
      {/* Body */}
      <mesh position={[0, 0.8, 0]}>
        <cylinderGeometry args={[0.2, 0.25, 1.2, 8]} />
        <meshStandardMaterial color="#4169e1" />
      </mesh>
      {/* Left Arm */}
      <mesh position={[-0.35, 0.8, 0]}>
        <cylinderGeometry args={[0.08, 0.08, 0.8, 8]} />
        <meshStandardMaterial color="#ffdbac" />
      </mesh>
      {/* Right Arm */}
      <mesh position={[0.35, 0.8, 0]}>
        <cylinderGeometry args={[0.08, 0.08, 0.8, 8]} />
        <meshStandardMaterial color="#ffdbac" />
      </mesh>
      {/* Left Leg */}
      <mesh position={[-0.15, -0.4, 0]}>
        <cylinderGeometry args={[0.1, 0.1, 0.8, 8]} />
        <meshStandardMaterial color="#000080" />
      </mesh>
      {/* Right Leg */}
      <mesh position={[0.15, -0.4, 0]}>
        <cylinderGeometry args={[0.1, 0.1, 0.8, 8]} />
        <meshStandardMaterial color="#000080" />
      </mesh>
    </group>
  );
};

const AvatarModel = ({ modelUrl }) => {
  if (modelUrl && modelUrl !== '/models/default-avatar.glb') {
    return (
      <Suspense fallback={<PlaceholderAvatarModel />}>
        <RealAvatarModel modelUrl={modelUrl} />
      </Suspense>
    );
  }
  return <PlaceholderAvatarModel />;
};

const AvatarViewer = ({ avatarModel }) => {
  return (
    <Box sx={{ height: 400, border: '1px solid grey', position: 'relative' }}>
      <Canvas camera={{ position: [0, 1, 3], fov: 50 }}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[10, 10, 5]} intensity={0.8} />
        <Suspense fallback={
          <Box sx={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }}>
            <CircularProgress />
          </Box>
        }>
          <AvatarModel modelUrl={avatarModel} />
        </Suspense>
        <OrbitControls enablePan={false} enableZoom={true} maxPolarAngle={Math.PI / 2} />
      </Canvas>
      {!avatarModel && (
        <Box sx={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }}>
          <Typography>Upload an image to see your avatar</Typography>
        </Box>
      )}
    </Box>
  );
};

export default AvatarViewer;