"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { useCursor } from "../ui/CustomCursor";

export const HeroCanvas: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { setCursorState, resetCursor } = useCursor();

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // 1. Scene, Camera, Renderer
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      45,
      container.clientWidth / container.clientHeight,
      0.1,
      100
    );
    camera.position.set(0, 0, 7.5);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.3;
    container.appendChild(renderer.domElement);

    // 2. Quantum Emblem Group (Knowledge Polyhedron + Orbital Rings + Data Particles)
    const emblemGroup = new THREE.Group();
    scene.add(emblemGroup);

    // Core: Dodecahedron of Intellectual Mastery
    const coreGeometry = new THREE.DodecahedronGeometry(1.5, 0);
    const coreMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x0f172a,
      emissive: 0x10b981,
      emissiveIntensity: 0.35,
      metalness: 0.85,
      roughness: 0.15,
      clearcoat: 1.0,
      clearcoatRoughness: 0.1,
      reflectivity: 0.9,
    });
    const coreMesh = new THREE.Mesh(coreGeometry, coreMaterial);
    emblemGroup.add(coreMesh);

    // Outer Wireframe Cage: Emerald & Cyan Lattice
    const wireGeometry = new THREE.IcosahedronGeometry(1.85, 1);
    const wireMaterial = new THREE.MeshBasicMaterial({
      color: 0x06b6d4,
      wireframe: true,
      transparent: true,
      opacity: 0.45,
    });
    const wireMesh = new THREE.Mesh(wireGeometry, wireMaterial);
    emblemGroup.add(wireMesh);

    // Orbital Ring 1: STEM & Science (Emerald)
    const ring1Geometry = new THREE.TorusGeometry(2.35, 0.022, 16, 100);
    const ring1Material = new THREE.MeshStandardMaterial({
      color: 0x10b981,
      metalness: 0.9,
      roughness: 0.2,
      emissive: 0x10b981,
      emissiveIntensity: 0.5,
    });
    const ring1 = new THREE.Mesh(ring1Geometry, ring1Material);
    ring1.rotation.x = Math.PI / 3.2;
    emblemGroup.add(ring1);

    // Orbital Ring 2: Languages & Humanities (Sky Cyan)
    const ring2Geometry = new THREE.TorusGeometry(2.7, 0.018, 16, 100);
    const ring2Material = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      metalness: 0.9,
      roughness: 0.2,
      emissive: 0x38bdf8,
      emissiveIntensity: 0.4,
    });
    const ring2 = new THREE.Mesh(ring2Geometry, ring2Material);
    ring2.rotation.y = Math.PI / 3.5;
    ring2.rotation.z = Math.PI / 6;
    emblemGroup.add(ring2);

    // Orbital Ring 3: Leadership & Character (Gold)
    const ring3Geometry = new THREE.TorusGeometry(3.0, 0.015, 16, 100);
    const ring3Material = new THREE.MeshStandardMaterial({
      color: 0xd4af37,
      metalness: 0.9,
      roughness: 0.2,
      emissive: 0xd4af37,
      emissiveIntensity: 0.35,
    });
    const ring3 = new THREE.Mesh(ring3Geometry, ring3Material);
    ring3.rotation.x = -Math.PI / 4;
    ring3.rotation.z = Math.PI / 4;
    emblemGroup.add(ring3);

    // 3. Floating Stellar Particles
    const particleCount = 200;
    const particleGeometry = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount; i++) {
      const radius = 3.5 + Math.random() * 4.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);

      particlePositions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      particlePositions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      particlePositions[i * 3 + 2] = radius * Math.cos(phi);
    }

    particleGeometry.setAttribute("position", new THREE.BufferAttribute(particlePositions, 3));
    const particleMaterial = new THREE.PointsMaterial({
      color: 0x10b981,
      size: 0.05,
      transparent: true,
      opacity: 0.65,
      blending: THREE.AdditiveBlending,
    });
    const particles = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particles);

    // 4. Lighting
    const ambientLight = new THREE.AmbientLight(0x191d26, 2.4);
    scene.add(ambientLight);

    const emeraldKeyLight = new THREE.PointLight(0x10b981, 9, 20);
    emeraldKeyLight.position.set(5, 5, 5);
    scene.add(emeraldKeyLight);

    const cyanFillLight = new THREE.PointLight(0x06b6d4, 7, 20);
    cyanFillLight.position.set(-5, -3, -3);
    scene.add(cyanFillLight);

    const goldRimLight = new THREE.PointLight(0xd4af37, 5, 20);
    goldRimLight.position.set(0, 7, 4);
    scene.add(goldRimLight);

    // 5. Mouse Interaction
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      targetX = x * 1.5;
      targetY = y * 1.5;
    };

    window.addEventListener("mousemove", handleMouseMove);

    // 6. Animation Loop
    let animationFrameId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      if (!prefersReducedMotion) {
        mouseX += (targetX - mouseX) * 0.05;
        mouseY += (targetY - mouseY) * 0.05;

        emblemGroup.rotation.y = elapsedTime * 0.2 + mouseX;
        emblemGroup.rotation.x = Math.sin(elapsedTime * 0.15) * 0.2 + mouseY;

        coreMesh.rotation.y = -elapsedTime * 0.2;
        wireMesh.rotation.z = elapsedTime * 0.25;

        ring1.rotation.z = elapsedTime * 0.35;
        ring2.rotation.x = -elapsedTime * 0.3;
        ring3.rotation.y = elapsedTime * 0.25;

        emblemGroup.position.y = Math.sin(elapsedTime * 0.8) * 0.15;

        particles.rotation.y = elapsedTime * 0.03;
        particles.rotation.x = elapsedTime * 0.015;
      }

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      if (!container) return;
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      coreGeometry.dispose();
      coreMaterial.dispose();
      wireGeometry.dispose();
      wireMaterial.dispose();
      ring1Geometry.dispose();
      ring1Material.dispose();
      ring2Geometry.dispose();
      ring2Material.dispose();
      ring3Geometry.dispose();
      ring3Material.dispose();
      particleGeometry.dispose();
      particleMaterial.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => setCursorState("three-d", "INTERACT 3D")}
      onMouseLeave={resetCursor}
      className="w-full h-full min-h-[420px] sm:min-h-[540px] relative cursor-grab active:cursor-grabbing"
      aria-label="SFAE Quantum Emblem of Leadership & Knowledge"
    />
  );
};
