import * as THREE from 'three';
import './style.css';

const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(
  75, window.innerWidth / window.innerHeight,
  0.1, 1000);
camera.position.set(3, -2, 10);

const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

const cubeGeometry = new THREE.BoxGeometry(2, 2, 2);
const sphereGeometry = new THREE.SphereGeometry(2, 16, 16);
const planeGeometry = new THREE.PlaneGeometry(6, 4, 6, 6);
const material = new THREE.MeshBasicMaterial({
  color: 0xffffff,
  wireframe: true
});

const mesh = new THREE.Mesh(planeGeometry, material);
mesh.position.set(5, 0, 0);
scene.add(mesh);

const axesHelper = new THREE.AxesHelper(5);
scene.add(axesHelper);

renderer.render(scene, camera);

function animate() {
  requestAnimationFrame(animate);
  mesh.rotation.x += 0.005;
  mesh.rotation.y += 0.005;
  renderer.render(scene, camera);
}

animate();