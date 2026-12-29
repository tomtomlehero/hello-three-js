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
mainCam.position.set(0, 0, 5);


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

const sphereGeo = new THREE.SphereGeometry();
console.log(sphereGeo);
const cubeGeometry = new THREE.BoxGeometry(0.1, 0.1, 0.1);
const cubeMat = new THREE.MeshLambertMaterial();

const vertices = sphereGeo.attributes.position.array;
const normals = sphereGeo.attributes.normal.array;
const forward = new THREE.Vector3(0, 0, 1);
for (let i = 0; i < vertices.length; i += 3) {
  const tmpMesh = new THREE.Mesh(cubeGeometry, cubeMat);

  tmpMesh.position.set(vertices[i], vertices[i + 1], vertices[i + 2]);

  const normalVector = new THREE.Vector3(normals[i], normals[i + 1], normals[i + 2]);
  const quaternion = new THREE.Quaternion().setFromUnitVectors(forward, normalVector);
  tmpMesh.setRotationFromQuaternion(quaternion);

  scene.add(tmpMesh);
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