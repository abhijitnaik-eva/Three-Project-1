import * as THREE from 'three'
import { scene } from '../Core/scene'

export const walls = []

const wallMaterial = new THREE.MeshPhysicalMaterial({
  color: 'black',
  roughness: 0.4,
  metalness: 0.1,
  clearcoat: 0.2,
})

function createWall(scene, width, height, depth, x, z) {
  const wall = new THREE.Mesh(
    new THREE.BoxGeometry(width, height, depth),
    wallMaterial
  )
  
  wall.position.set(x, height / 2, z)
  wall.castShadow = true
  wall.receiveShadow = true
  scene.add(wall)
  walls.push(wall)

  // --- Create black outline ---
  const edges = new THREE.EdgesGeometry(wall.geometry); // get edges
  const line = new THREE.LineSegments(
    edges,
    new THREE.LineBasicMaterial({ color: 'white' }) // black outline
  );

  // Position the outline exactly over the wall
  line.position.copy(wall.position);
  line.rotation.copy(wall.rotation);

  scene.add(line); // add outline to scene
}

const wallHeight = 4
const t = 1 // wall thickness

// ---- OUTER BORDER ----
createWall(scene, 40, wallHeight, t, -2, -22)
createWall(scene, 44, wallHeight, t, 0, 22)
createWall(scene, t, wallHeight, 44, -22, 0)
createWall(scene, t, wallHeight, 44, 22, 0)

// ---- Layer 1 ----
createWall(scene, 35, wallHeight, t, 5, -15)
createWall(scene, 35, wallHeight, t, -5, 15)

// ---- Layer 2 ----
createWall(scene, t, wallHeight, 10, 0, -10)
createWall(scene, t, wallHeight, 10, 0, 10)

// ---- Layer 3 ----
createWall(scene, t, wallHeight, 10, 5.5, 0)
createWall(scene, t, wallHeight, 10, -5.5, 0)

// ---- Layer 4 ----
createWall(scene, 10, wallHeight, t, 10.5, 0)
createWall(scene, 10, wallHeight, t, -10.5, 0)


