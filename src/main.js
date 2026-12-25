import * as THREE from 'three';
import './style.css';

const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000);
camera.position.set(0, 0, 5);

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

for (let i=0; i<10; i++){
  let tmpMesh = new THREE.Mesh(geometry, material);

  tmpMesh.position.x = 4 * (2*Math.random()-1.0);
  tmpMesh.position.y = 2 * (2*Math.random()-1.0);
  tmpMesh.position.z = 2 * (2*Math.random()-1.0);

  let rndScale = Math.random()+0.1;
  tmpMesh.scale.set(rndScale, rndScale, rndScale);

  scene.add(tmpMesh);
}

renderer.render(scene, camera);

/**---------------------------------------------------------
 * ---------------------------------------------------------
 */

renderer.render(scene, camera);


function animate() {
  requestAnimationFrame(animate);


  renderer.render(scene, camera);
}

animate();