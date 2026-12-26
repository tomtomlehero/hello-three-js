import * as THREE from 'three';
import {OrbitControls} from 'three/examples/jsm/controls/OrbitControls.js';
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
const controls = new OrbitControls(camera, renderer.domElement);

// material for geometries
const material = new THREE.MeshNormalMaterial();

// array will hold three geometries: cylinder, sphere, box
const boxGeo = new THREE.BoxGeometry();
const sphereGeo = new THREE.SphereGeometry();
const cylinderGeo = new THREE.CylinderGeometry(0.5, 0.5, 1);

const box = new THREE.Mesh(boxGeo, material);
const sphere = new THREE.Mesh(sphereGeo, material);
const cylinder = new THREE.Mesh(cylinderGeo, material);

box.position.x = -3;
box.position.z = -1;
cylinder.position.x = 3;
cylinder.position.z = 1;

scene.add(box);
scene.add(sphere);
scene.add(cylinder);


/**---------------------------------------------------------
 * ---------------------------------------------------------
 */

// Render Scene
renderer.render(scene, camera);

// Animation Loop
function animate() {
  requestAnimationFrame(animate);

  controls.update();

  renderer.render(scene, camera);
}

animate();

window.addEventListener('resize', (ev)=>{
  renderer.setSize(window.innerWidth, window.innerHeight);
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
});
