import * as THREE from 'three'

// camera
const aspect = window.innerWidth / window.innerHeight;
const frustumSize = 20; // adjust as needed to fit your scene

export const camera = new THREE.OrthographicCamera(
  -frustumSize * aspect,   // left
   frustumSize * aspect,   // right
   frustumSize,             // top
  -frustumSize,             // bottom
   0.1,                     // near
   1000                     // far
);

// Optional: position the camera
camera.position.set(20, 20, 20);
camera.lookAt(0, 0, 0);

// export const camera = new THREE.PerspectiveCamera(
//   60,
//   window.innerWidth / window.innerHeight,
//   0.1,
//   1000
// )
// camera.position.set(0, 15, 25)