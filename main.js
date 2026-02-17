import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import { plane } from './Geometry/Plane'
import { ball } from './Geometry/Ball'
import { walls } from './Geometry/Wall'
import { scene } from './Core/scene'
import { camera } from './Core/camera'
import { renderer } from './Core/renderer'
import { ambientLight, dirLight } from './Core/lights'



// controls
const controls = new OrbitControls(camera, renderer.domElement)
controls.enableDamping = true


scene.add(ambientLight)
scene.add(dirLight)
scene.add(plane)
scene.add(ball)
// maze


//  RESIZE 
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight
  camera.updateProjectionMatrix()
  renderer.setSize(window.innerWidth, window.innerHeight)
})

// PHYSICS
let velocityY = 0.5
const gravity = -0.03
const bounceForce = 0.5

// MOVEMENT 
const keys = {}
const moveSpeed = 0.3

window.addEventListener('keydown', (e) => (keys[e.key] = true))
window.addEventListener('keyup', (e) => (keys[e.key] = false))

// Edges Geometry
const geometry = new THREE.BoxGeometry(5,10,5);
const edges = new THREE.EdgesGeometry( geometry );
const line = new THREE.LineSegments( edges );
line.position.set(20, 0, -24)
scene.add( line );


//ANIMATE
function animate() {
  requestAnimationFrame(animate)

  //Vertical Bounce
  velocityY += gravity
  ball.position.y += velocityY

  if (ball.position.y <= 1) {
    ball.position.y = 1
    velocityY = bounceForce
  }

  //Horizontal Movement
  let moveX = 0
  let moveZ = 0

  if (keys['ArrowUp']) moveZ -= moveSpeed
  if (keys['ArrowDown']) moveZ += moveSpeed
  if (keys['ArrowLeft']) moveX -= moveSpeed
  if (keys['ArrowRight']) moveX += moveSpeed

  const oldX = ball.position.x
  const oldZ = ball.position.z

  ball.position.x += moveX
  ball.position.z += moveZ

  // Collision detection with walls
  const ballBox = new THREE.Box3().setFromObject(ball)

  for (let wall of walls) {
    const wallBox = new THREE.Box3().setFromObject(wall)

    if (ballBox.intersectsBox(wallBox)) {
      ball.position.x = oldX
      ball.position.z = oldZ
      break
    }
  }

  controls.update()
  renderer.render(scene, camera)
}

animate()



