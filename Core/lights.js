import * as THREE from 'three'

export const ambientLight = new THREE.AmbientLight('white', 2)
export const dirLight = new THREE.DirectionalLight('#ffffff', 2)
dirLight.position.set(15, 30, 15)