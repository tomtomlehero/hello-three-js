import * as THREE from 'three';
import {OrbitControls} from 'three/examples/jsm/controls/OrbitControls.js';
import './style.css';

// Step 1 - Create a scene
const scene = new THREE.Scene();

// Step 2 - Create a camera
const mainCam = new THREE.PerspectiveCamera(50,
  window.innerWidth / window.innerHeight,
  0.1,
  1000);
mainCam.position.set(6, 8, -7);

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
const planeGeo = new THREE.PlaneGeometry(10, 10);
const mat1 = new THREE.MeshStandardMaterial({color: 0x727272});
const ground = new THREE.Mesh(planeGeo, mat1);
ground.rotation.x = -0.5 * Math.PI;

// Cube
const boxGeo = new THREE.BoxGeometry(1, 1, 1);
const mat2 = new THREE.MeshStandardMaterial({color:0x00FFCC});
const cube = new THREE.Mesh(boxGeo, mat2);
cube.position.set(-2.35, 1, -1);

// Ball
const sphereGeo = new THREE.SphereGeometry(1);
const mat3 = new THREE.MeshStandardMaterial({color: 0xBB00FF});
const ball = new THREE.Mesh(sphereGeo, mat3);
ball.position.set(2.45, 1.32, 0);


scene.add(ground);
scene.add(cube);
scene.add(ball);

const directionalLight = new THREE.DirectionalLight(0xffffff, 3);
directionalLight.position.set(5,10,7);
directionalLight.target = ball;
const directionalLightHelper = new THREE.DirectionalLightHelper(directionalLight);
scene.add(directionalLight);
scene.add(directionalLightHelper);

/**---------------------------------------------------------
 * ---------------------------------------------------------
 */

// Render Scene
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
  let v = clock.getElapsedTime();
  let s = 4 * Math.cos( v );
  let t = 4 * Math.sin( v );

  directionalLight.position.x = s;
  directionalLight.position.z = s;
  directionalLightHelper.update();


  /**---------------------------------------------------------
   * ---------------------------------------------------------
   */

  renderer.render(scene, mainCam);
}

animate();