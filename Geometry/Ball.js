import * as THREE from 'three'

const ballGeometry = new THREE.SphereGeometry(1, 64, 64)
const ballMaterial = new THREE.MeshStandardMaterial({
  color: 'orange',
  metalness: 0.5,
  clearcoat: 0.5,
})

export const ball = new THREE.Mesh(ballGeometry, ballMaterial)
ball.position.set(0, 2, 0)
ball.castShadow = true


// Outline effect
const outlineMaterial = new THREE.MeshBasicMaterial({
  color: 'white',
  side: THREE.BackSide
})

const outline = new THREE.Mesh(ballGeometry, outlineMaterial)
outline.scale.set(1.07, 1.07, 1.07)
ball.add(outline)