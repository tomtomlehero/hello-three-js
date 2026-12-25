import * as THREE from 'three';
import {OrbitControls} from 'three/examples/jsm/controls/OrbitControls.js'
import './style.css';

// Step 1 - Create a scene
const scene = new THREE.Scene();

// Step 2 - Create a camera
const camera = new THREE.PerspectiveCamera(75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000);
camera.position.set(0, 0, 5);

// Step 3 - Create a renderer
const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);


/**
 * ---------------------------------------------------------
 * Write code here
 * ↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓
 * ---------------------------------------------------------
 */
const control = new OrbitControls(camera, renderer.domElement);
control.rotateSpeed = 2;
control.panSpeed = 0.5;
control.zoomSpeed = 2;
control.enableDamping = true;
control.dampingFactor = 0.001;


// material for geometries
const material = new THREE.MeshNormalMaterial();

// array will hold three geometries: cylinder, sphere, box
const geo = [];
geo[0] = new THREE.CylinderGeometry(0.25, 0.25);
geo[1] = new THREE.SphereGeometry(0.25);
geo[2] = new THREE.BoxGeometry(0.25, 0.25, 0.25);

// Create 50 meshes, give random geometry and location
for (let i=0; i<50; i++){
  let x = 4 * (2 * Math.random() - 1);
  let z = 4 * (2 * Math.random() - 1);
  let randInt = Math.floor(Math.random()*3);

  let tmpMesh = new THREE.Mesh(geo[randInt], material);
  tmpMesh.position.set(x, 0, z);

  scene.add(tmpMesh);
}

/**---------------------------------------------------------
 * ---------------------------------------------------------
 */

// Render Scene
renderer.render(scene, camera);

// Animation Loop
function animate() {
  requestAnimationFrame(animate);

  control.update();
  renderer.render(scene, camera);
}

animate();