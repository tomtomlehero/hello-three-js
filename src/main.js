import './style.css';
import * as THREE from 'three';
import {OrbitControls} from 'three/examples/jsm/controls/OrbitControls.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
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

const cubeTexture = new THREE.CubeTextureLoader()
  .setPath('images/Cube-Map/')
  .load([
    'px.png',
    'nx.png',
    'py.png',
    'ny.png',
    'pz.png',
    'nz.png'
  ]);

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

let soldier;
let mixer;
let runAction;
let idleAction;
let shootAction;
let currentAction;

const modelLoader = new GLTFLoader();
modelLoader.load('src/assets/toon_shooter_game_kit/Character_Soldier.gltf', (data)=>{

  soldier = data.scene;
  soldier.position.y = -1;

  mixer = new THREE.AnimationMixer(soldier);
  runAction = mixer.clipAction(data.animations[10]);
  idleAction = mixer.clipAction(data.animations[3]);
  shootAction = mixer.clipAction(data.animations[4]);
  scene.add(soldier);
  currentAction = idleAction;
  idleAction.play();
});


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

  if (mixer) {
    mixer.update(clock.getDelta());
  }

  /**---------------------------------------------------------
   * ---------------------------------------------------------
   */

  renderer.render(scene, mainCam);
}

// Step 7 - Run Animate
animate();

window.addEventListener('keydown', (e) =>  {
  switch(e.key) {
    case 'a': launchAction(runAction);
    break;
    case 's': launchAction(shootAction);
    break;
  }
});

window.addEventListener('keyup', (e) =>
  launchAction(idleAction)
);

function launchAction(action) {
  if (currentAction !== action) {
    action.reset();
    action.crossFadeFrom(currentAction, 0.5);
    action.play();
    currentAction = action;
  }

}
