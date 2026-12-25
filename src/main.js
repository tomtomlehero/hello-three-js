import * as THREE from 'three';
import './style.css';

const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000);
camera.position.set(0, 8, 10);

const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

/**
 * ---------------------------------------------------------
 * Write code here
 * ↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓
 * ---------------------------------------------------------
 */

const material = new THREE.MeshNormalMaterial();
const geometry = new THREE.BoxGeometry(1, 1, 1);

const cube1 = new THREE.Mesh(geometry, material);
const cube2 = new THREE.Mesh(geometry, material);
const cube3 = new THREE.Mesh(geometry, material);

cube1.position.set(0, 4, 0);
cube2.position.set(2.5, 0, 0);
cube3.position.set(5, 0, 0);

cube1.name = 'cube1';
cube2.name = 'cube2';
cube3.name = 'cube3';

cube1.add(new THREE.AxesHelper(2));
cube2.add(new THREE.AxesHelper(2));
cube3.add(new THREE.AxesHelper(2));

scene.add(cube1);
cube1.add(cube2);
cube2.add(cube3);

console.log(scene);
const someCube = scene.getObjectByName('cube2');
console.log(someCube);

/**---------------------------------------------------------
 * ---------------------------------------------------------
 */

renderer.render(scene, camera);

function animate() {
  requestAnimationFrame(animate);
  cube1.rotation.y += 0.01;
  cube2.rotation.y += 0.02;
  cube3.rotation.y += 0.03;
  renderer.render(scene, camera);
}

animate();