import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import GUI from 'lil-gui';


// Set up the scene, camera, and renderer
const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);
camera.position.set(0, 2, 5);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true; // Enable shadows
document.body.appendChild(renderer.domElement);


let ambient = new THREE.AmbientLight(0xffffff, 0.5);
scene.add(ambient); 


let directional = new THREE.DirectionalLight(0xffffff, 1);
directional.position.set(2, 2, 2);
scene.add(directional);


const helper = new THREE.DirectionalLightHelper(directional, 2);
scene.add(helper);

let point = new THREE.PointLight(0xffffff, 1, 10, 2);
point.position.set(.3, -1.8, 1);
scene.add(point);

// Texture loader
const loader = new THREE.TextureLoader();
const color = loader.load('./text/color.jpg');
const roughness = loader.load('./text/roughness.jpg');
const normal = loader.load('./text/normal.png');
const height = loader.load('./text/height.png');

// Material with lighting support
const material = new THREE.MeshStandardMaterial({
  map: color,
  roughnessMap: roughness,
  normalMap: normal,
  // displacementMap: height,
  // displacementScale: 0.001
});

// Geometry and mesh
const geometry = new THREE.BoxGeometry(3, 1.8, 2); // more segments for displacement
const cube = new THREE.Mesh(geometry, material);
cube.castShadow = true;
cube.receiveShadow = true;
scene.add(cube);

// Ground plane to catch shadow
const plane = new THREE.Mesh(
  new THREE.PlaneGeometry(10, 10),
  new THREE.ShadowMaterial({ opacity: 0.3 })
);
plane.rotation.x = -Math.PI / 2;
plane.position.y = -1;
plane.receiveShadow = true;
scene.add(plane);

// Lights
const keyLight = new THREE.DirectionalLight(0xffffff, 1.2);
keyLight.position.set(5, 10, 7.5);
keyLight.castShadow = true;
scene.add(keyLight);

const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
scene.add(ambientLight);

const backLight = new THREE.PointLight(0xffffff, 1, 100);
backLight.position.set(0, 5, -5);
scene.add(backLight);

// Orbit controls
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.1;

// Resize listener
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

// Add lil-gui panel for material and mesh settings

// Assuming lil-gui is already imported as GUI
const gui = new GUI();

// Material settings folder
const materialFolder = gui.addFolder('Material');
materialFolder.add(material, 'roughness', 0, 1).name('Roughness');
if (material.metalness !== undefined) {
  materialFolder.add(material, 'metalness', 0, 1).name('Metalness');
}
if (material.displacementScale !== undefined) {
  materialFolder.add(material, 'displacementScale', 0, 0.1).name('Displacement Scale');
}
materialFolder.addColor({ color: material.color.getHex() }, 'color')
  .name('Color')
  .onChange(value => {
    material.color.set(value);
  });
materialFolder.open();

// Mesh settings folder
const meshFolder = gui.addFolder('Cube Mesh');
meshFolder.add(cube.position, 'x', -5, 5).name('Position X');
meshFolder.add(cube.position, 'y', -5, 5).name('Position Y');
meshFolder.add(cube.position, 'z', -5, 5).name('Position Z');
meshFolder.add(cube.rotation, 'x', 0, Math.PI * 2).name('Rotation X');
meshFolder.add(cube.rotation, 'y', 0, Math.PI * 2).name('Rotation Y');
meshFolder.add(cube.rotation, 'z', 0, Math.PI * 2).name('Rotation Z');
meshFolder.add(cube.scale, 'x', 0.1, 5).name('Scale X');
meshFolder.add(cube.scale, 'y', 0.1, 5).name('Scale Y');
meshFolder.add(cube.scale, 'z', 0.1, 5).name('Scale Z');
meshFolder.open();



// Animation loop
function animate() {
  requestAnimationFrame(animate);
  controls.update();
  renderer.render(scene, camera);
}

animate();





