import React, { useRef, useEffect } from 'react';
import { useFrame, useLoader } from '@react-three/fiber';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader';
import { Skeleton, SkinnedMesh, Bone } from 'three';
import * as THREE from 'three';

function AvatarModel({ avatarData, scale = 1, pose = 'standing' }) {
  const groupRef = useRef();
  const skeletonRef = useRef();
  const mixerRef = useRef();
  
  // Load 3D model
  const gltf = useLoader(GLTFLoader, avatarData?.model3d?.glbUrl || '/models/default-avatar.glb');
  
  // Set up animations
  useEffect(() => {
    if (gltf.animations && gltf.animations.length > 0) {
      mixerRef.current = new THREE.AnimationMixer(gltf.scene);
      
      // Find the appropriate animation for the current pose
      const animation = gltf.animations.find(anim => 
        anim.name.toLowerCase().includes(pose.toLowerCase())
      ) || gltf.animations[0];
      
      if (animation) {
        const action = mixerRef.current.clipAction(animation);
        action.play();
      }
    }
    
    // Cleanup
    return () => {
      if (mixerRef.current) {
        mixerRef.current.stopAllAction();
      }
    };
  }, [gltf, pose]);
  
  // Update animation mixer on each frame
  useFrame((state, delta) => {
    if (mixerRef.current) {
      mixerRef.current.update(delta);
    }
  });
  
  // Apply scale and positioning
  useEffect(() => {
    if (groupRef.current) {
      groupRef.current.scale.set(scale, scale, scale);
      groupRef.current.position.y = 0;
    }
  }, [scale]);
  
  // Handle skeleton visualization (for debugging)
  const showSkeleton = false;
  
  if (!avatarData) {
    return null;
  }
  
  return (
    <group ref={groupRef}>
      <primitive object={gltf.scene} />
      
      {/* Debug skeleton visualization */}
      {showSkeleton && gltf.scene.children[0]?.skeleton && (
        <group>
          {gltf.scene.children[0].skeleton.bones.map((bone, index) => (
            <mesh key={index} position={bone.position}>
              <sphereGeometry args={[0.02, 8, 8]} />
              <meshBasicMaterial color="red" />
            </mesh>
          ))}
        </group>
      )}
    </group>
  );
}

export default AvatarModel;