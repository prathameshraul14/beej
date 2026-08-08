'use client';

import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

interface LivingEarthProps {
  interactive?: boolean;
  className?: string;
  greenLevel?: number; // 0 to 100
  onClickGlobe?: () => void;
}

export const LivingEarth: React.FC<LivingEarthProps> = ({
  interactive = true,
  className = '',
  greenLevel = 85,
  onClickGlobe
}) => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 300;
    const height = container.clientHeight && container.clientHeight > 50 ? container.clientHeight : width;

    // Scene, Camera, Renderer
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.set(0, 0, 4.0);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "high-performance" });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    container.appendChild(renderer.domElement);

    // OrbitControls for Google Earth style Zoom, Rotate, Revolve
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.rotateSpeed = 0.8;
    controls.zoomSpeed = 1.0;
    controls.minDistance = 2.2;
    controls.maxDistance = 7.0;
    controls.enablePan = false;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 0.8;
    controls.enabled = interactive;

    // Texture Loader for High-Res Google Earth / NASA Blue Marble Texture
    const textureLoader = new THREE.TextureLoader();
    const realEarthMapUrl = 'https://unpkg.com/three-globe@2.38.0/example/img/earth-blue-marble.jpg';

    // Earth Sphere Mesh (Crystal-Clear 64x64 Geometry)
    const earthGeo = new THREE.SphereGeometry(1.5, 64, 64);
    const earthMat = new THREE.MeshStandardMaterial({
      roughness: 0.5,
      metalness: 0.05,
    });

    const earthMesh = new THREE.Mesh(earthGeo, earthMat);
    scene.add(earthMesh);

    // Load Crisp High-Res Earth Texture
    textureLoader.load(
      realEarthMapUrl,
      (texture) => {
        texture.colorSpace = THREE.SRGBColorSpace;
        earthMat.map = texture;
        earthMat.needsUpdate = true;
      },
      undefined,
      () => {
        // High-Quality Fallback Canvas if Offline
        const canvas = document.createElement('canvas');
        canvas.width = 2048;
        canvas.height = 1024;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.fillStyle = '#0f2b48';
          ctx.fillRect(0, 0, canvas.width, canvas.height);
          ctx.fillStyle = '#2d5a27';
          ctx.beginPath();
          ctx.ellipse(500, 350, 200, 250, 0, 0, Math.PI * 2);
          ctx.ellipse(650, 650, 220, 280, 0.2, 0, Math.PI * 2);
          ctx.ellipse(1350, 300, 400, 200, 0, 0, Math.PI * 2);
          ctx.ellipse(1100, 550, 220, 240, 0, 0, Math.PI * 2);
          ctx.ellipse(1650, 700, 140, 110, 0, 0, Math.PI * 2);
          ctx.fill();
        }
        earthMat.map = new THREE.CanvasTexture(canvas);
        earthMat.needsUpdate = true;
      }
    );

    // Outer Space Atmosphere Glow
    const atmosphereGeo = new THREE.SphereGeometry(1.55, 32, 32);
    const atmosphereMat = new THREE.MeshBasicMaterial({
      color: 0x29b6f6,
      transparent: true,
      opacity: 0.12,
      side: THREE.BackSide
    });
    const atmosphereMesh = new THREE.Mesh(atmosphereGeo, atmosphereMat);
    scene.add(atmosphereMesh);

    // Orbiting Eco-Particles
    const particleCount = 50;
    const particleGeo = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const radius = 1.65 + Math.random() * 0.3;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.random() * Math.PI - Math.PI / 2;
      positions[i * 3] = radius * Math.cos(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi);
      positions[i * 3 + 2] = radius * Math.cos(phi) * Math.sin(theta);
    }
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0x66bb6a,
      size: 0.04,
      transparent: true,
      opacity: 0.8
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // Vibrant Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.1);
    scene.add(ambientLight);

    const sunLight = new THREE.DirectionalLight(0xffffff, 2.0);
    sunLight.position.set(-5, 3, 5);
    scene.add(sunLight);

    const fillLight = new THREE.DirectionalLight(0x81c784, 0.5);
    fillLight.position.set(5, -2, -3);
    scene.add(fillLight);

    // Animation Render Loop
    let animationFrameId: number;
    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      controls.update();
      particles.rotation.y -= 0.001;
      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 300;
      const h = container.clientHeight && container.clientHeight > 50 ? container.clientHeight : w;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      controls.dispose();
      window.removeEventListener('resize', handleResize);
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [interactive, greenLevel]);

  const handleClick = () => {
    if (onClickGlobe) {
      onClickGlobe();
    } else {
      window.open('https://earth.google.com/web/', '_blank');
    }
  };

  return (
    <div
      onClick={handleClick}
      className={`relative flex items-center justify-center overflow-hidden cursor-pointer group ${className}`}
      title="Click to launch Google Earth"
    >
      <div ref={mountRef} className="w-full h-full min-h-[140px] flex items-center justify-center" />
    </div>
  );
};
