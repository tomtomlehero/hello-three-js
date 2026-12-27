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

const pointLight1 = new THREE.PointLight(0xffffff);
pointLight1.position.set(0, 2.5, 0);
const pointLightHelper = new THREE.PointLightHelper(pointLight1);
scene.add(pointLight1);
scene.add(pointLightHelper);

const pointLight2 = new THREE.PointLight(0xffffff, 4);
pointLight2.position.set(4, 4, 0);
const pointLightHelper2 = new THREE.PointLightHelper(pointLight2);
scene.add(pointLight2);
scene.add(pointLightHelper2);

renderer.shadowMap.enabled = true;
pointLight1.castShadow = true;
pointLight2.castShadow = true;
ground.receiveShadow = true;
cube.castShadow = true;
ball.castShadow = true;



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

  pointLight1.intensity = t + 4.5;
  pointLight1.position.z = s;

  /**---------------------------------------------------------
   * ---------------------------------------------------------
   */

  renderer.render(scene, mainCam);
}

animate();