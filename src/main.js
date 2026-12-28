import './style.css';
import * as THREE from 'three';
import {OrbitControls} from 'three/examples/jsm/controls/OrbitControls.js';
import * as TWEEN from '@tweenjs/tween.js';

// Step 1 - Create a scene
const scene = new THREE.Scene();

// Step 2 - Create a camera
const mainCam = new THREE.PerspectiveCamera(50,
  window.innerWidth / window.innerHeight,
  0.1,
  1000);
mainCam.position.set(0, 7, -7);


// Step 3 - Create a renderer
const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

// Step 4 - Create controls
const controls = new OrbitControls(mainCam, renderer.domElement);

// Step 5 - Create Clock
const clock = new THREE.Clock();


/**
 * ---------------------------------------------------------
 * Write code here
 * ↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓
 * ---------------------------------------------------------
 */


// Ground
const planeGeo = new THREE.PlaneGeometry(20, 20);
const mat1 = new THREE.MeshStandardMaterial({color: 0x727272, side: THREE.DoubleSide});
const ground = new THREE.Mesh(planeGeo, mat1);
ground.rotation.x = -0.5 * Math.PI;
ground.position.y = -1;
scene.add(ground);

// Ambient Light
const ambientLight = new THREE.AmbientLight();
ambientLight.intensity = 0.5;
scene.add(ambientLight);

// Directional Light
const dirLight = new THREE.DirectionalLight();
dirLight.position.set(-2, 10, 0);
scene.add(dirLight);

const cubeGeo = new THREE.BoxGeometry(2, 2, 2);
const mat2 = new THREE.MeshStandardMaterial();
const cube = new THREE.Mesh(cubeGeo, mat2);
scene.add(cube);

const tweenGroup = new TWEEN.Group();

const tween1 = new TWEEN.Tween(cube);
tweenGroup.add(tween1);
tween1.to({
  position: {x: -4, y: 2, z: 2},
  rotation: {x: Math.PI, y: Math.PI / 2},
  scale: {x: 2}
}, 2000)
  .easing(TWEEN.Easing.Exponential.InOut);

const tween2 = new TWEEN.Tween(cube);
tweenGroup.add(tween2);
tween2.to({
  rotation: {x: 0, y: 0},
  scale: {x: 1}
}, 1000)
  .easing(TWEEN.Easing.Exponential.InOut)
  .delay(500);

const tween3 = new TWEEN.Tween(cube);
tweenGroup.add(tween3);
tween3.to({
  position: {x: 0, y: 0, z: 0},
}, 1000)
  .easing(TWEEN.Easing.Exponential.InOut)
  .delay(500);

tween1.chain(tween2);
tween2.chain(tween3);

tween1.start();

/**---------------------------------------------------------
 * ---------------------------------------------------------
 */

// Step 6 - Render Scene
renderer.render(scene, mainCam);


// Animation Loop
function animate() {
  requestAnimationFrame(animate);

  controls.update();

  /**
   * ---------------------------------------------------------
   * Write animation code here
   * ↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓
   * ---------------------------------------------------------
   */
  tweenGroup.update();
  /**---------------------------------------------------------
   * ---------------------------------------------------------
   */

  renderer.render(scene, mainCam);
}

// Step 7 - Run Animate
animate();