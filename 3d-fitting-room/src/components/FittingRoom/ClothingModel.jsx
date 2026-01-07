import React, { useRef, useEffect, useState } from 'react';
import { useFrame, useLoader } from '@react-three/fiber';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader';
import * as THREE from 'three';
import { useCloth } from '../../hooks/useCloth';

function ClothingModel({ clothingData, fitSettings, pose, avatarMeasurements }) {
  const groupRef = useRef();
  const clothRef = useRef();
  const [model, setModel] = useState(null);
  
  // Load clothing model
  const gltf = useLoader(GLTFLoader, clothingData?.model3d?.glbUrl || '/models/default-shirt.glb');
  
  // Initialize cloth simulation
  const { updateCloth } = useCloth({
    vertices: clothingData?.model3d?.vertices,
    triangles: clothingData?.model3d?.triangles,
    stiffness: 0.9,
    damping: 0.95
  });
  
  // Apply fit settings
  useEffect(() => {
    if (gltf.scene) {
      // Scale based on fit settings
      const tightnessScale = 0.9 + (fitSettings.tightness * 0.2); // 0.9 to 1.1
      const lengthScale = 0.8 + (fitSettings.length * 0.4); // 0.8 to 1.2
      
      gltf.scene.traverse((child) => {
        if (child.isMesh) {
          // Apply material adjustments
          child.material.roughness = 0.7;
          child.material.metalness = 0.1;
          
          // Scale vertices for fit
          if (child.geometry) {
            const position = child.geometry.attributes.position;
            for (let i = 0; i < position.count; i++) {
              const x = position.getX(i);
              const y = position.getY(i);
              const z = position.getZ(i);
              
              // Apply tightness (scale X and Z)
              position.setX(i, x * tightnessScale);
              position.setZ(i, z * tightnessScale);
              
              // Apply length (scale Y)
              position.setY(i, y * lengthScale);
            }
            position.needsUpdate = true;
            child.geometry.computeVertexNormals();
          }
        }
      });
      
      setModel(gltf.scene);
    }
  }, [gltf, fitSettings]);
  
  // Update cloth simulation
  useFrame((state, delta) => {
    if (clothRef.current && model) {
      const updatedVertices = updateCloth(delta, {
        gravity: new THREE.Vector3(0, -9.8, 0),
        wind: new THREE.Vector3(0.1, 0, 0.1)
      });
      
      // Apply updated vertices to model
      model.traverse((child) => {
        if (child.isMesh && child.geometry) {
          const position = child.geometry.attributes.position;
          for (let i = 0; i < Math.min(position.count, updatedVertices.length); i++) {
            position.setXYZ(
              i,
              updatedVertices[i].x,
              updatedVertices[i].y,
              updatedVertices[i].z
            );
          }
          position.needsUpdate = true;
        }
      });
    }
  });
  
  if (!clothingData || !model) {
    return null;
  }
  
  return (
    <group ref={groupRef}>
      <primitive 
        ref={clothRef}
        object={model} 
        position={[0, 1, 0]} // Adjust based on avatar height
      />
    </group>
  );
}

export default ClothingModel;