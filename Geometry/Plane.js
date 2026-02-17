import * as THREE from 'three'

// ground
export const plane = new THREE.Mesh(
  new THREE.PlaneGeometry(100, 100),
  new THREE.MeshPhysicalMaterial({
    color: 0x48A111,
  })
)
plane.rotation.x = -Math.PI / 2
plane.receiveShadow = true

