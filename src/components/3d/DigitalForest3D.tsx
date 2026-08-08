'use client';

import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { PlantedTree } from '@/lib/types';
import { Sparkles, Calendar, Wind, ShieldCheck, X, Eye, ZoomIn, ZoomOut, RotateCcw, Volume2, VolumeX, Sun, Moon, CloudRain, CloudSun } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export type EnvironmentMode = 'day' | 'sunset' | 'night';
export type WeatherMode = 'sunny' | 'rain' | 'mist' | 'wind';

interface DigitalForest3DProps {
  trees: PlantedTree[];
  environment: EnvironmentMode;
  weather: WeatherMode;
  onOpenTreeMemory: (tree: PlantedTree) => void;
  onDiscoveryFound?: (msg: string) => void;
}

export const DigitalForest3D: React.FC<DigitalForest3DProps> = ({
  trees,
  environment,
  weather,
  onOpenTreeMemory,
  onDiscoveryFound
}) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [selectedTree, setSelectedTree] = useState<PlantedTree | null>(null);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(false);
  const controlsRef = useRef<OrbitControls | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 360;
    const height = container.clientHeight && container.clientHeight > 100 ? container.clientHeight : 500;

    const scene = new THREE.Scene();

    // Background Color based on Environment Mode
    if (environment === 'night') {
      scene.background = new THREE.Color('#04120f');
    } else if (environment === 'sunset') {
      scene.background = new THREE.Color('#2e1a12');
    } else {
      scene.background = new THREE.Color('#FBF9F4');
    }

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.set(0, 4.8, 7.2);

    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = true;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // OrbitControls for Camera Zoom & Pan
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.minDistance = 3.0;
    controls.maxDistance = 11.0;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 0.7;
    controlsRef.current = controls;

    // Soil Island Ground Base
    const islandGeo = new THREE.CylinderGeometry(4.0, 4.3, 0.7, 32);
    const islandMat = new THREE.MeshStandardMaterial({
      color: environment === 'night' ? '#2e1c14' : '#795548',
      roughness: 0.8
    });
    const island = new THREE.Mesh(islandGeo, islandMat);
    island.position.y = -0.35;
    island.receiveShadow = true;
    scene.add(island);

    // Lush Grass Layer with Flowers & Rocks
    const grassGeo = new THREE.CylinderGeometry(4.0, 4.0, 0.12, 32);
    const grassMat = new THREE.MeshStandardMaterial({
      color: environment === 'night' ? '#01261F' : environment === 'sunset' ? '#1B5E20' : '#2E7D32',
      roughness: 0.5
    });
    const grass = new THREE.Mesh(grassGeo, grassMat);
    grass.position.y = 0.06;
    grass.receiveShadow = true;
    scene.add(grass);

    // Winding Stream River Ribbon
    const riverGeo = new THREE.PlaneGeometry(1.4, 8);
    const riverMat = new THREE.MeshStandardMaterial({
      color: environment === 'night' ? '#0D47A1' : '#B3E5FC',
      roughness: 0.1,
      metalness: 0.85
    });
    const river = new THREE.Mesh(riverGeo, riverMat);
    river.rotation.x = -Math.PI / 2;
    river.position.y = 0.13;
    scene.add(river);

    // Flowers & Glowing Firefly Specks
    const flowerColors = [0xc1ff72, 0xffd54f, 0xef5350, 0xab47bc];
    for (let i = 0; i < 28; i++) {
      const fx = (Math.random() - 0.5) * 6.6;
      const fz = (Math.random() - 0.5) * 6.6;
      if (Math.hypot(fx, fz) < 3.6) {
        const flowerGeo = new THREE.SphereGeometry(0.06, 8, 8);
        const flowerMat = new THREE.MeshStandardMaterial({
          color: flowerColors[i % flowerColors.length],
          emissive: environment === 'night' ? flowerColors[i % flowerColors.length] : 0x000000,
          emissiveIntensity: environment === 'night' ? 0.7 : 0
        });
        const flower = new THREE.Mesh(flowerGeo, flowerMat);
        flower.position.set(fx, 0.14, fz);
        scene.add(flower);
      }
    }

    // Raycaster for Tree Tap Interaction
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();
    const treeMeshes: { mesh: THREE.Group; data: PlantedTree }[] = [];

    // Create 3D Trees with Growth Stages
    trees.forEach((treeData) => {
      const treeGroup = new THREE.Group();

      let canopyCount = 3;
      let trunkHeight = 0.9;
      let baseScale = 1.0;

      if (treeData.growthStage === 'Seed') {
        canopyCount = 1;
        trunkHeight = 0.25;
        baseScale = 0.45;
      } else if (treeData.growthStage === 'Sprout') {
        canopyCount = 1;
        trunkHeight = 0.45;
        baseScale = 0.65;
      } else if (treeData.growthStage === 'Sapling') {
        canopyCount = 2;
        trunkHeight = 0.7;
        baseScale = 0.85;
      }

      // Trunk
      const trunkGeo = new THREE.CylinderGeometry(0.07 * baseScale, 0.12 * baseScale, trunkHeight, 8);
      const trunkMat = new THREE.MeshStandardMaterial({ color: '#5D4037' });
      const trunk = new THREE.Mesh(trunkGeo, trunkMat);
      trunk.position.y = trunkHeight / 2;
      trunk.castShadow = true;
      treeGroup.add(trunk);

      // Canopy Cones (Stitch Lime & Forest Shades)
      const canopyColors = ['#01261F', '#1A3C34', '#2E7D32'];
      for (let c = 0; c < canopyCount; c++) {
        const radius = (0.58 - c * 0.12) * baseScale;
        const hLayer = 0.72 * baseScale;
        const canopyGeo = new THREE.ConeGeometry(radius, hLayer, 8);
        const canopyMat = new THREE.MeshStandardMaterial({
          color: canopyColors[c % canopyColors.length],
          roughness: 0.4,
          emissive: environment === 'night' ? 0x01261f : 0x000000,
          emissiveIntensity: environment === 'night' ? 0.3 : 0
        });
        const canopy = new THREE.Mesh(canopyGeo, canopyMat);
        canopy.position.y = trunkHeight + c * 0.36 * baseScale;
        canopy.castShadow = true;
        treeGroup.add(canopy);
      }

      // Position Tree
      const [px, py, pz] = treeData.position;
      treeGroup.position.set(px, py + 0.12, pz);
      scene.add(treeGroup);

      treeMeshes.push({ mesh: treeGroup, data: treeData });
    });

    // Floating Particles (Leaves in Day / Fireflies at Night / Rain)
    const particleCount = weather === 'rain' ? 140 : 45;
    const particleGeo = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 7.5;
      positions[i * 3 + 1] = Math.random() * 4 + 0.2;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 7.5;
    }
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: weather === 'rain' ? 0xb3e5fc : environment === 'night' ? 0xc1ff72 : 0x66bb6a,
      size: weather === 'rain' ? 0.03 : 0.06,
      transparent: true,
      opacity: 0.85
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // Orbiting Butterfly / Discovery Object
    const butterflyGeo = new THREE.SphereGeometry(0.09, 8, 8);
    const butterflyMat = new THREE.MeshBasicMaterial({ color: 0xc1ff72 });
    const butterfly = new THREE.Mesh(butterflyGeo, butterflyMat);
    butterfly.position.set(1.8, 1.6, 1.2);
    scene.add(butterfly);

    // Lighting
    const ambientLight = new THREE.AmbientLight(
      0xffffff,
      environment === 'night' ? 0.35 : environment === 'sunset' ? 0.75 : 1.15
    );
    scene.add(ambientLight);

    const sunLight = new THREE.DirectionalLight(
      environment === 'sunset' ? 0xff7043 : environment === 'night' ? 0x90caf9 : 0xfff8e1,
      environment === 'night' ? 0.6 : 1.7
    );
    sunLight.position.set(4, 7, 5);
    sunLight.castShadow = true;
    scene.add(sunLight);

    // Tap Click Event
    const handleClick = (e: MouseEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(mouse, camera);

      // Butterfly Discovery
      const bflyIntersects = raycaster.intersectObject(butterfly);
      if (bflyIntersects.length > 0) {
        onDiscoveryFound?.('🎉 Forest Discovery: You discovered a rare golden seed!');
        return;
      }

      // Tree Tap
      const allTreeObjects = treeMeshes.flatMap(item => item.mesh.children);
      const intersects = raycaster.intersectObjects(allTreeObjects);

      if (intersects.length > 0) {
        const hitObject = intersects[0].object;
        const matched = treeMeshes.find(item => item.mesh.children.includes(hitObject));
        if (matched) {
          setSelectedTree(matched.data);
          const [tx, ty, tz] = matched.data.position;
          controls.target.set(tx, ty + 0.5, tz);
        }
      }
    };

    const domElem = renderer.domElement;
    domElem.addEventListener('click', handleClick);

    // Animation Loop
    let animationId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      controls.update();

      // Rain / Particle Movement
      const posArray = particleGeo.attributes.position.array as Float32Array;
      for (let i = 0; i < particleCount; i++) {
        if (weather === 'rain') {
          posArray[i * 3 + 1] -= 0.08;
          if (posArray[i * 3 + 1] < 0.1) posArray[i * 3 + 1] = 4.0;
        } else {
          posArray[i * 3 + 1] += Math.sin(elapsedTime + i) * 0.002;
        }
      }
      particleGeo.attributes.position.needsUpdate = true;

      // Orbiting Butterfly Animation
      butterfly.position.x = 2.1 * Math.cos(elapsedTime * 1.5);
      butterfly.position.z = 2.1 * Math.sin(elapsedTime * 1.5);
      butterfly.position.y = 1.5 + Math.sin(elapsedTime * 3.0) * 0.2;

      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 360;
      const h = container.clientHeight && container.clientHeight > 100 ? container.clientHeight : 500;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationId);
      controls.dispose();
      domElem.removeEventListener('click', handleClick);
      window.removeEventListener('resize', handleResize);
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [trees, environment, weather]);

  const handleResetCamera = () => {
    if (controlsRef.current) {
      controlsRef.current.target.set(0, 0, 0);
      controlsRef.current.object.position.set(0, 4.8, 7.2);
    }
  };

  const handleZoomIn = () => {
    if (controlsRef.current) {
      controlsRef.current.object.position.multiplyScalar(0.85);
    }
  };

  const handleZoomOut = () => {
    if (controlsRef.current) {
      controlsRef.current.object.position.multiplyScalar(1.15);
    }
  };

  return (
    <div className="relative w-full h-full min-h-[480px]">
      <div ref={mountRef} className="w-full h-[500px] rounded-3xl overflow-hidden cursor-grab active:cursor-grabbing" />

      {/* Floating Camera Controls Overlay */}
      <div className="absolute top-4 right-4 flex flex-col gap-1.5 z-20">
        <button onClick={handleZoomIn} className="p-2 rounded-full stitch-glass text-[#01261F] hover:bg-black/10 shadow-sm">
          <ZoomIn className="w-4 h-4" />
        </button>
        <button onClick={handleZoomOut} className="p-2 rounded-full stitch-glass text-[#01261F] hover:bg-black/10 shadow-sm">
          <ZoomOut className="w-4 h-4" />
        </button>
        <button onClick={handleResetCamera} className="p-2 rounded-full stitch-glass text-[#01261F] hover:bg-black/10 shadow-sm">
          <RotateCcw className="w-4 h-4" />
        </button>
      </div>

      {/* Floating Sound & Hint Overlay */}
      <div className="absolute top-4 left-4 flex items-center gap-2 z-20">
        <div className="stitch-glass px-3 py-1.5 rounded-full flex items-center gap-1.5 text-xs font-black text-[#01261F]">
          <Sparkles className="w-3.5 h-3.5 text-[#01261F]" />
          <span>Tap tree to inspect • Tap butterfly</span>
        </div>
        <button
          onClick={() => setSoundEnabled(!soundEnabled)}
          className="p-2 rounded-full stitch-glass text-[#01261F] hover:bg-black/10 shadow-sm"
        >
          {soundEnabled ? <Volume2 className="w-4 h-4 text-[#01261F]" /> : <VolumeX className="w-4 h-4 text-gray-400" />}
        </button>
      </div>

      {/* Glassmorphism Tree Information Card Modal */}
      <AnimatePresence>
        {selectedTree && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="absolute inset-x-4 bottom-4 z-30 stitch-glass-dark p-5 rounded-3xl text-white shadow-2xl space-y-3 border border-[#C1FF72]/40"
          >
            <div className="flex justify-between items-center pb-2 border-b border-white/10">
              <div className="flex items-center gap-2">
                <span className="text-xs font-black uppercase text-[#01261F] bg-[#C1FF72] px-3 py-0.5 rounded-full">
                  🌳 TREE #{selectedTree.id.replace('tree-', '0')}
                </span>
                <span className="text-xs text-[#C1FF72] font-extrabold">{selectedTree.growthStage} Stage</span>
              </div>
              <button
                onClick={() => setSelectedTree(null)}
                className="p-1.5 rounded-full bg-white/10 hover:bg-white/20"
              >
                <X className="w-4 h-4 text-white" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs">
              <div>
                <span className="text-white/60 text-[10px] uppercase font-bold block">Planted Date</span>
                <span className="font-extrabold text-white">{selectedTree.datePlanted}</span>
              </div>
              <div>
                <span className="text-white/60 text-[10px] uppercase font-bold block">Mission</span>
                <span className="font-extrabold text-[#C1FF72] truncate block">{selectedTree.missionTitle}</span>
              </div>
              <div>
                <span className="text-white/60 text-[10px] uppercase font-bold block">CO₂ Absorbed</span>
                <span className="font-extrabold text-[#B3E5FC]">-{selectedTree.carbonSaved} kg CO₂</span>
              </div>
              <div>
                <span className="text-white/60 text-[10px] uppercase font-bold block">Growth Rate</span>
                <span className="font-extrabold text-[#FFD54F]">72% (Thriving)</span>
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={() => {
                  onOpenTreeMemory(selectedTree);
                  setSelectedTree(null);
                }}
                className="w-full py-2.5 px-4 stitch-btn-lime font-black text-xs flex items-center justify-center gap-1.5 shadow-md"
              >
                <Eye className="w-4 h-4 text-[#01261F]" />
                <span>View Memory</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
