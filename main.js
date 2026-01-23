import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.160/build/three.module.js";
import { GLTFLoader } from "https://cdn.jsdelivr.net/npm/three@0.160/examples/jsm/loaders/GLTFLoader.js";

const canvas = document.getElementById("three-canvas");
const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(35, innerWidth / innerHeight, 0.1, 100);
camera.position.set(0, 1.6, 1.5);

const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
renderer.setSize(innerWidth, innerHeight);
renderer.setPixelRatio(devicePixelRatio);

scene.add(new THREE.AmbientLight(0xffffff, 1.2));
const light = new THREE.DirectionalLight(0xffffff, 2);
light.position.set(2, 5, 5);
scene.add(light);

let model, mixer;
const clock = new THREE.Clock();

new GLTFLoader().load("./models/nigam_breathing.glb", (gltf) => {
  model = gltf.scene;

  // ✅ FIX VISIBILITY
  model.scale.set(1, 1, 1);     // change later if needed
  model.position.set(0, 0, 0); // center model
  model.rotation.set(0, 0, 0);

  scene.add(model);

  mixer = new THREE.AnimationMixer(model);
  gltf.animations.forEach(clip => {
    mixer.clipAction(clip).play();
  });

  console.log("✅ Model loaded");
});


let drag = false, lastX = 0, limit = Math.PI;

addEventListener("mousedown", e => { drag = true; lastX = e.clientX; });
addEventListener("mouseup", () => drag = false);
addEventListener("mousemove", e => {
  if (!drag || !model) return;
  const d = (e.clientX - lastX) * 0.005;
  model.rotation.y = THREE.MathUtils.clamp(model.rotation.y + d, -limit, limit);
  lastX = e.clientX;
});

 addEventListener("scroll", () => {
  const y = window.scrollY;

  if (y < 400) {
    camera.position.z = 1.5;
    limit = Math.PI;
  } else if (y < 900) {
    camera.position.z = 2.5;
    limit = Math.PI;
  } else {
    camera.position.z = 4;
    limit = Math.PI * 2;
  }
});


// UI Elements (FIXED)
const brain = document.getElementById("brain");
const leftPanel = document.getElementById("left-panel");
const rightPanel = document.getElementById("right-panel");

brain.addEventListener("click", () => {
  leftPanel.classList.toggle("show");
  rightPanel.classList.toggle("show");
});

function animate() {
  requestAnimationFrame(animate);
  if (mixer) mixer.update(clock.getDelta());
  renderer.render(scene, camera);
}
animate();
