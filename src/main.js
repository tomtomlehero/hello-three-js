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
mainCam.position.set(0, 5, 5);

// Step 3 - Create a renderer
const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

// Step 4 - Create controls
const controls = new OrbitControls(mainCam, renderer.domElement);


// Step 5 - lights
const pLight = new THREE.PointLight();
pLight.position.set(2, 2, 1);
pLight.intensity = 4;
scene.add(pLight);

const pLightHelper = new THREE.PointLightHelper(pLight);
scene.add(pLightHelper);

const aLight = new THREE.AmbientLight();
scene.add(aLight);

// Step 6 - Add a grid
scene.add(new THREE.GridHelper());


// https://polyhaven.com/
// https://freepbr.com/
// https://3dtextures.me/

/**
 * ---------------------------------------------------------
 * Write code here
 * ↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓
 * ---------------------------------------------------------
 */

const textureLoader = new THREE.TextureLoader();
const colorMap = textureLoader.load('images/aerial_rocks_02_1k/aerial_rocks_02_diff_1k.jpg');
const normalMap = textureLoader.load('images/aerial_rocks_02_1k/aerial_rocks_02_nor_gl_1k.jpg');
const dispMap = textureLoader.load('images/aerial_rocks_02_1k/aerial_rocks_02_disp_1k.jpg');
// colorMap.repeat.set(2, 2);
// colorMap.wrapS = THREE.RepeatWrapping;
// colorMap.wrapT = THREE.RepeatWrapping;

const planeGeo = new THREE.PlaneGeometry(1, 1, 64, 64);

const material = new THREE.MeshStandardMaterial({
  map: colorMap,
  displacementMap: dispMap,
  displacementScale: 0.1
});

const mesh = new THREE.Mesh(planeGeo, material);

scene.add(mesh);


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

  /**---------------------------------------------------------
   * ---------------------------------------------------------
   */

  renderer.render(scene, mainCam);
}

animate();

// Step 7 - Move light with keyboard
window.addEventListener('keydown', function(e){
  switch(e.key){
    case 'a':
      pLight.position.x -= 0.25;
      break;
    case 'd':
      pLight.position.x += 0.25;
      break;
    case 'q':
      pLight.position.y += 0.25;
      break;
    case 'e':
      pLight.position.y -= 0.25;
      break;
    case 'w':
      pLight.position.z -= 0.25;
      break;
    case 's':
      pLight.position.z += 0.25;
      break;
  }
});