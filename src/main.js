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
mainCam.position.set(0, 7, -7);


// Step 3 - Create a renderer
const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

// Step 4 - Create controls
const controls = new OrbitControls(mainCam, renderer.domElement);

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

// generate 50 random boxes
const cubeGeo = new THREE.BoxGeometry();

for (let i=0; i<50; i++){
  // generate random position
  let x = (2 * Math.random() - 1) * 4 * Math.random();
  let y = (2 * Math.random() - 1) * 4 * Math.random();
  let z = (2 * Math.random() - 1) * 4 * Math.random();

  // generate random scale
  let sclX = Math.random() + 0.1;
  let sclY = Math.random() + 0.1;
  let sclZ = Math.random() + 0.1;

  // generate random color
  let r = Math.random();
  let g = Math.random();
  let b = Math.random();
  let tmpColor = new THREE.Color(r, g, b);

  let tmpMesh = new THREE.Mesh(
    cubeGeo,
    new THREE.MeshLambertMaterial({color: tmpColor})
  );
  tmpMesh.position.set(x, y, z);
  tmpMesh.scale.set(sclX, sclY, sclZ);
  scene.add(tmpMesh);

}

const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();
const dragPlane = new THREE.Plane();
const selectionOffset = new THREE.Vector3();
let selectedObject;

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

window.addEventListener('mousedown', (event) => {
  pointer.x = 2 * (event.clientX / window.innerWidth) - 1;
  pointer.y = -2 * (event.clientY / window.innerHeight) + 1;
  raycaster.setFromCamera(pointer, mainCam);
  const intersects = raycaster.intersectObjects(scene.children);
  if (intersects.length !== 0){
    selectedObject = intersects[0].object;
    const vectorNormal = new THREE.Vector3().copy(mainCam.position).normalize();
    dragPlane.setFromNormalAndCoplanarPoint(vectorNormal, selectedObject.position);
    selectionOffset.copy(intersects[0].point).sub(selectedObject.position);
  }
});

window.addEventListener('mousemove', (event) => {
  pointer.x = 2 * (event.clientX / window.innerWidth) - 1;
  pointer.y = -2 * (event.clientY / window.innerHeight) + 1;
  if (selectedObject) {
    raycaster.setFromCamera(pointer, mainCam);
    const intersectionPoint = new THREE.Vector3();
    raycaster.ray.intersectPlane(dragPlane, intersectionPoint);
    selectedObject.position.copy(intersectionPoint).sub(selectionOffset);
    controls.enabled = false;
  }
});

window.addEventListener('mouseup', (event) => {
  selectedObject = null;
  controls.enabled = true;
});
