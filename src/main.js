import './style.css';
import * as THREE from 'three';
import {OrbitControls} from 'three/examples/jsm/controls/OrbitControls.js';

// Step 1 - Create a scene
const scene = new THREE.Scene();

// Step 2 - Create a camera
const mainCam = new THREE.PerspectiveCamera(50,
  window.innerWidth / window.innerHeight,
  0.1,
  1000);
mainCam.position.set(0, 0, 7);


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

// Ambient Light
const ambientLight = new THREE.AmbientLight();
ambientLight.intensity = 0.5;
scene.add(ambientLight);

// Directional Light
const dirLight = new THREE.DirectionalLight();
dirLight.position.set(-2, 10, 0);
scene.add(dirLight);

const cubeGeo = new THREE.BoxGeometry();  // define geometry
const cubeMat = new THREE.MeshLambertMaterial(); // define material

const count = 100000;
const instanceMesh = new THREE.InstancedMesh(cubeGeo, cubeMat, count);
scene.add(instanceMesh);
const emptyObject = new THREE.Object3D();
for (let i = 0; i < count; i++){ // render lots of cubes

  // generate random positions from -1 to 1
  let posX = (2 * Math.random()) - 1;
  let posY = (2 * Math.random()) - 1;
  let posZ = (2 * Math.random()) - 1;

  // generate random positions from -1 to 1
  let rotX = (2 * Math.PI * Math.random());
  let rotY = (2 * Math.PI * Math.random());
  let rotZ = (2 * Math.PI * Math.random());

  // generate random scale from 0.01 to 0.1
  let scl = 0.1 * (Math.random() + 0.01);

  emptyObject.position.set(posX, posY, posZ);
  emptyObject.rotation.set(rotX, rotY, rotZ);
  emptyObject.scale.setScalar(scl);
  emptyObject.updateMatrix();
  instanceMesh.setMatrixAt(i, emptyObject.matrix);
}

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


  /**---------------------------------------------------------
   * ---------------------------------------------------------
   */

  renderer.render(scene, mainCam);
}

// Step 7 - Run Animate
animate();