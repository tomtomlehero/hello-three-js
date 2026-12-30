import './style.css';
import * as THREE from 'three';
import {OrbitControls} from 'three/examples/jsm/controls/OrbitControls.js';
import {EffectComposer, RenderPass, UnrealBloomPass, GlitchPass} from 'three/examples/jsm/Addons.js';

// Step 1 - Create a scene
const scene = new THREE.Scene();

// Step 2 - Create a camera
const mainCam = new THREE.PerspectiveCamera(50,
  window.innerWidth / window.innerHeight,
  0.1,
  1000);
mainCam.position.set(0, 3, 10);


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
dirLight.position.set(0, 10, 2);
scene.add(dirLight);

const count = 100;

const composer = new EffectComposer(renderer);
const renderPass = new RenderPass(scene, mainCam);
composer.addPass(renderPass);
const bloom = new UnrealBloomPass(
  new THREE.Vector2(window.innerWidth, window.innerHeight),
  1, 0, 0);
composer.addPass(bloom);
const glitchPass = new GlitchPass();
composer.addPass(glitchPass);


// Instanced Mesh to Hold 100 cubes
const boxGeo = new THREE.BoxGeometry(0.5, 0.5, 0.5);
const boxMat = new THREE.MeshLambertMaterial();
const instancedMesh = new THREE.InstancedMesh(boxGeo, boxMat, count);
scene.add(instancedMesh);

// empty object to set instances
const dummy = new THREE.Object3D();

// Create 100 random positions, rotation, and colors
for (let i= 0; i < count; i++){

  // random position
  let posX = 4 * (2 * Math.random() - 1);
  let posY = 4 * (2 * Math.random() - 1);
  let posZ = 4 * (2 * Math.random() - 1);

  // random rotation
  let rotX = Math.PI * (2 * Math.random() - 1);
  let rotY = Math.PI * (2 * Math.random() - 1);
  let rotZ = Math.PI * (2 * Math.random() - 1);

  // random color
  let r = Math.random();
  let g = Math.random();
  let b = Math.random();

  // update empty object
  dummy.position.set(posX, posY, posZ);
  dummy.rotation.set(rotX, rotY, rotZ);
  dummy.updateMatrix();

  // set instance
  instancedMesh.setMatrixAt(i, dummy.matrix);
  instancedMesh.setColorAt(i, new THREE.Color(r, g, b));

}

// tell renderer to update material color
instancedMesh.instanceColor.needsUpdate = true;


/**---------------------------------------------------------
 * ---------------------------------------------------------
 */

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
    // rotate instanced mesh
  let dt = clock.getDelta();
  instancedMesh.rotation.y += 0.5 * dt;
  instancedMesh.rotation.x += 0.5 * dt;

  /**---------------------------------------------------------
   * ---------------------------------------------------------
   */

  composer.render(dt);
}

// Step 7 - Run Animate
animate();