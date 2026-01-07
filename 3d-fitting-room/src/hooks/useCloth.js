import { useRef, useMemo } from 'react';
import * as THREE from 'three';

export const useCloth = (config) => {
  const {
    vertices = [],
    triangles = [],
    stiffness = 0.9,
    damping = 0.95,
    mass = 1
  } = config;
  
  const clothState = useRef({
    positions: [],
    velocities: [],
    constraints: []
  });
  
  // Initialize cloth physics
  useMemo(() => {
    if (vertices.length === 0) return;
    
    // Initialize positions and velocities
    clothState.current.positions = vertices.map(v => new THREE.Vector3(v[0], v[1], v[2]));
    clothState.current.velocities = vertices.map(() => new THREE.Vector3(0, 0, 0));
    
    // Create distance constraints between connected vertices
    clothState.current.constraints = [];
    for (let i = 0; i < triangles.length; i += 3) {
      const v1 = triangles[i];
      const v2 = triangles[i + 1];
      const v3 = triangles[i + 2];
      
      // Add constraints for triangle edges
      addConstraint(v1, v2);
      addConstraint(v2, v3);
      addConstraint(v3, v1);
    }
    
    function addConstraint(v1, v2) {
      const pos1 = clothState.current.positions[v1];
      const pos2 = clothState.current.positions[v2];
      const distance = pos1.distanceTo(pos2);
      
      clothState.current.constraints.push({
        v1,
        v2,
        distance,
        stiffness
      });
    }
  }, [vertices, triangles, stiffness]);
  
  const updateCloth = (delta, forces = {}) => {
    const { positions, velocities, constraints } = clothState.current;
    
    // Apply forces
    for (let i = 0; i < positions.length; i++) {
      // Gravity
      if (forces.gravity) {
        velocities[i].addScaledVector(forces.gravity, delta);
      }
      
      // Wind
      if (forces.wind) {
        const windForce = forces.wind.clone();
        // Add some randomness to wind
        windForce.x += (Math.random() - 0.5) * 0.1;
        windForce.y += (Math.random() - 0.5) * 0.1;
        windForce.z += (Math.random() - 0.5) * 0.1;
        velocities[i].addScaledVector(windForce, delta);
      }
      
      // Apply damping
      velocities[i].multiplyScalar(damping);
      
      // Update position
      positions[i].addScaledVector(velocities[i], delta);
    }
    
    // Apply constraints
    for (let iter = 0; iter < 3; iter++) {
      for (const constraint of constraints) {
        const pos1 = positions[constraint.v1];
        const pos2 = positions[constraint.v2];
        
        const deltaVec = new THREE.Vector3().subVectors(pos2, pos1);
        const currentDistance = deltaVec.length();
        const difference = (currentDistance - constraint.distance) / currentDistance;
        
        const correction = deltaVec.multiplyScalar(difference * constraint.stiffness * 0.5);
        
        if (!constraint.fixed1) {
          pos1.add(correction);
        }
        if (!constraint.fixed2) {
          pos2.sub(correction);
        }
      }
    }
    
    return positions;
  };
  
  const pinVertex = (vertexIndex, position) => {
    if (vertexIndex >= 0 && vertexIndex < clothState.current.positions.length) {
      clothState.current.positions[vertexIndex].copy(position);
      // Mark as fixed
      // You'd need to track fixed vertices in constraints
    }
  };
  
  const unpinVertex = (vertexIndex) => {
    // Remove fixed state
  };
  
  return {
    updateCloth,
    pinVertex,
    unpinVertex,
    getPositions: () => clothState.current.positions
  };
};