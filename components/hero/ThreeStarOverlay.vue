<template>
  <div class="fixed inset-0 pointer-events-none z-50">
    <canvas ref="canvasRef" class="w-full h-full"></canvas>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useHead } from '#imports'

import starModelUrl from '~/assets/3d_model/4_point_star.glb?url'

const canvasRef = ref(null)
let animationFrameId = null

useHead({
  script: [
    { src: 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js' },
    { src: 'https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/loaders/GLTFLoader.js' },
    { src: 'https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js' },
    { src: 'https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/ScrollTrigger.min.js' }
  ]
})

onMounted(() => {
  const checkInterval = setInterval(() => {
    if (window.THREE && window.THREE.GLTFLoader && window.gsap && window.ScrollTrigger) {
      clearInterval(checkInterval)
      init3D()
    }
  }, 100)
})

onUnmounted(() => {
  if (animationFrameId) cancelAnimationFrame(animationFrameId)
})

function init3D() {
  const THREE = window.THREE
  const gsap = window.gsap
  gsap.registerPlugin(window.ScrollTrigger)

  const canvas = canvasRef.value
  const scene = new THREE.Scene()

  const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 1000)
  camera.position.z = 10

  const renderer = new THREE.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true
  })
  renderer.setSize(window.innerWidth, window.innerHeight)
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))

  // Ambient Lighting
  const ambientLight = new THREE.AmbientLight(0xffffff, 2.0)
  scene.add(ambientLight)

  // Directional Light hitting the front of the star
  const directionalLight = new THREE.DirectionalLight(0xffffff, 4.0)
  directionalLight.position.set(0, 0, 5)
  scene.add(directionalLight)

  const loader = new THREE.GLTFLoader()
  let starModel = null
  let originalMaterials = []

  loader.load(starModelUrl, (gltf) => {
    starModel = gltf.scene
    
    starModel.scale.set(1.0, 1.0, 1.0)
    
    // Initial Hero Position (Higher up, above the globe)
    starModel.position.set(0, 3.2, 0)
    
    // Rotate 90 degrees on X-axis to stand the star up so it faces the camera
    starModel.rotation.set(Math.PI / 2, 0, 0)
    
    starModel.traverse((child) => {
      if (child.isMesh) {
        const mat = new THREE.MeshStandardMaterial({
          color: 0xffd700, // Solid Golden base
          metalness: 0.8,
          roughness: 0.2, 
          emissive: 0xffe066, // Light golden glow instead of pure white
          emissiveIntensity: 0.15 // Default baseline
        })
        child.material = mat
        originalMaterials.push(mat)
      }
    })

    scene.add(starModel)
    
    setupScrollAnimation(starModel, gsap)
  })

  // Physics-based shine loop
  const clock = new THREE.Clock()
  let targetScrollIntensity = 0
  let currentScrollIntensity = 0

  function tick() {
    animationFrameId = requestAnimationFrame(tick)
    
    const time = clock.getElapsedTime()
    
    if (originalMaterials.length > 0) {
      // 1. Slow, continuous breathing base glow (between 0.1 and 0.2)
      const basePulse = 0.15 + (Math.sin(time * 2.5) * 0.05) 
      
      // 2. Smoothly ease current scroll intensity towards the target
      currentScrollIntensity += (targetScrollIntensity - currentScrollIntensity) * 0.1
      
      // 3. Constantly decay target scroll intensity so the shine fades out when you stop scrolling
      targetScrollIntensity *= 0.92 
      
      // 4. Combine them
      const finalIntensity = basePulse + currentScrollIntensity
      
      originalMaterials.forEach(mat => {
        mat.emissiveIntensity = finalIntensity
      })
    }

    renderer.render(scene, camera)
  }
  tick()

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight
    camera.updateProjectionMatrix()
    renderer.setSize(window.innerWidth, window.innerHeight)
  })

  // Scroll Velocity tracking
  let lastScrollY = window.scrollY
  window.addEventListener('scroll', () => {
    const currentScrollY = window.scrollY
    const velocity = Math.abs(currentScrollY - lastScrollY)
    lastScrollY = currentScrollY

    // Add velocity spikes to the target intensity (capped at 1.2 to avoid pure white blowout)
    targetScrollIntensity = Math.min(targetScrollIntensity + velocity * 0.015, 1.2)
  })
}

function setupScrollAnimation(model, gsap) {
  gsap.to(model.position, {
    scrollTrigger: {
      trigger: document.body,
      start: "top top",
      end: "+=500", 
      scrub: 0.5, 
    },
    y: 3.45, // Lowered significantly so it centers perfectly in the navbar
    ease: "power2.out"
  })

  gsap.to(model.scale, {
    scrollTrigger: {
      trigger: document.body,
      start: "top top",
      end: "+=500", 
      scrub: 0.5,
    },
    x: 0.25,
    y: 0.25,
    z: 0.25,
    ease: "power2.out"
  })
}
</script>
