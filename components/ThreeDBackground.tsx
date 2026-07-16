"use client";
import React, { useRef, useMemo, useEffect, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Preload, useGLTF, useAnimations } from '@react-three/drei';
import * as THREE from 'three';
import * as SkeletonUtils from 'three/examples/jsm/utils/SkeletonUtils.js';

const BIRD_COUNT = 5;

type BirdConfig = {
  type: 'outbound' | 'return';
  startX: number;
  endX: number;
  startY: number;
  endY: number;
  arcHeight: number;
  z: number;
  speed: number;
  direction: number; // 1 for L->R, -1 for R->L
  swayAmp: number;
  swaySpeed: number;
  scale: number;
  initialX: number;
  timeOffset: number;
  flapSpeed: number;
};

const generateBirdConfig = (index: number): BirdConfig => {
  const isOutbound = index % 2 === 0;
  
  if (isOutbound) {
    // Bottom-left to Top-right
    const startY = Math.random() * -10 - 5; // Start in the bottom half (-15 to -5)
    const endY = Math.random() * 12 + 4;    // End in the top half (4 to 16)
    return {
      type: 'outbound',
      startX: -25,
      endX: 25,
      startY,
      endY,
      arcHeight: Math.random() * 6 - 3, // Gentle curve up or down in the middle
      z: Math.random() * 15 - 25, // Deep spread from -10 to -25
      speed: Math.random() * 3 + 5.0, // Increased speed
      direction: 1,
      swayAmp: Math.random() * 1.5 + 0.5,
      swaySpeed: Math.random() * 0.4 + 0.2,
      scale: Math.random() * 0.8 + 1.2,
      initialX: Math.random() * 40 - 20, // Spawn closer to the screen initially
      timeOffset: Math.random() * 100,
      flapSpeed: Math.random() * 0.6 + 1.4, // Faster, energetic flapping
    };
  } else {
    // Return flight (Right to Left)
    const startY = Math.random() * 24 - 12; // Start anywhere from bottom to top
    const endY = startY + (Math.random() * 10 - 5); // Drift up or down slightly
    return {
      type: 'return',
      startX: 25,
      endX: -25,
      startY,
      endY,
      arcHeight: Math.random() * 4 - 2,
      z: Math.random() * 15 - 25,
      speed: Math.random() * 3 + 5.5, // Increased speed
      direction: -1,
      swayAmp: Math.random() * 1.5 + 0.5,
      swaySpeed: Math.random() * 0.4 + 0.2,
      scale: Math.random() * 0.8 + 1.2,
      initialX: Math.random() * 40 - 20, // Spawn closer to the screen initially
      timeOffset: Math.random() * 100,
      flapSpeed: Math.random() * 0.6 + 1.5,
    };
  }
};

const BirdInstance = ({
  modelUrl,
  config,
}: {
  modelUrl: string;
  config: BirdConfig;
}) => {
  const group = useRef<THREE.Group>(null);
  const innerGroup = useRef<THREE.Group>(null);
  const { scene, animations } = useGLTF(modelUrl);
  
  // Use state to hold individual bird properties so they can be regenerated seamlessly
  const state = useRef({
    ...config,
    x: config.initialX,
  });

  const clone = useMemo(() => {
    const cloned = SkeletonUtils.clone(scene);
    cloned.traverse((node: any) => {
      if (node.isMesh) {
        node.castShadow = true;
        node.receiveShadow = true;
        if (node.material) {
          node.material = node.material.clone();
          node.material.roughness = 0.3;
          node.material.metalness = 0.1;
          
          if (node.material.color) {
             const hsl = { h: 0, s: 0, l: 0 };
             node.material.color.getHSL(hsl);
             if (hsl.h < 0.1 || hsl.h > 0.9) {
                 node.material.color.setHSL(0.0, 1.0, 0.45);
                 node.material.emissive = new THREE.Color('#3a0000');
                 node.material.emissiveIntensity = 0.3;
             }
          }
        }
      }
    });
    return cloned;
  }, [scene]);

  const { actions, names } = useAnimations(animations, group);

  useEffect(() => {
    if (names && names.length > 0) {
      names.forEach((name) => {
        const action = actions[name];
        if (action) {
          action.reset().play();
          action.setLoop(THREE.LoopRepeat, Infinity);
          action.setEffectiveTimeScale(state.current.flapSpeed);
          action.time = Math.random() * action.getClip().duration;
        }
      });
    }
  }, [actions, names]);

  useFrame((stateContext, delta) => {
    if (!group.current || !innerGroup.current) return;

    const s = state.current;
    const time = stateContext.clock.getElapsedTime() + s.timeOffset;
    
    // Move along X axis
    s.x += s.speed * s.direction * delta;
    
    // Infinite seamless loop with new randomized properties
    if (s.direction === 1 && s.x > s.endX) {
      s.x = s.startX;
      s.startY = Math.random() * -10 - 5;
      s.endY = Math.random() * 12 + 4;
      s.arcHeight = Math.random() * 6 - 3;
      s.z = Math.random() * 15 - 25;
      s.speed = Math.random() * 3 + 5.0;
    } else if (s.direction === -1 && s.x < s.endX) {
      s.x = s.startX;
      s.startY = Math.random() * 24 - 12;
      s.endY = s.startY + (Math.random() * 10 - 5);
      s.arcHeight = Math.random() * 4 - 2;
      s.z = Math.random() * 15 - 25;
      s.speed = Math.random() * 3 + 5.5;
    }

    const progress = (s.x - s.startX) / (s.endX - s.startX);
    // Add smooth bezier-like arc
    const arcOffset = Math.sin(progress * Math.PI) * s.arcHeight;
    const baseY = s.startY + progress * (s.endY - s.startY) + arcOffset;

    // Organic swaying
    const y = baseY + Math.sin(time * s.swaySpeed) * s.swayAmp;
    const z = s.z + Math.cos(time * s.swaySpeed * 0.8) * (s.swayAmp * 0.5);

    group.current.position.set(s.x, y, z);

    // Look ahead to calculate pitch and heading
    const nextX = s.x + s.speed * s.direction * 0.1;
    const nextProgress = (nextX - s.startX) / (s.endX - s.startX);
    const nextArcOffset = Math.sin(nextProgress * Math.PI) * s.arcHeight;
    const nextBaseY = s.startY + nextProgress * (s.endY - s.startY) + nextArcOffset;
    
    const nextY = nextBaseY + Math.sin((time + 0.1) * s.swaySpeed) * s.swayAmp;
    const nextZ = s.z + Math.cos((time + 0.1) * s.swaySpeed * 0.8) * (s.swayAmp * 0.5);

    const nextPos = new THREE.Vector3(nextX, nextY, nextZ);
    group.current.lookAt(nextPos);

    // Subtle banking (roll)
    const dz = nextZ - z;
    const dx = nextX - s.x;
    
    const targetRoll = (dz / dx) * -1.5; 
    
    innerGroup.current.rotation.z = THREE.MathUtils.lerp(
      innerGroup.current.rotation.z, 
      targetRoll, 
      0.1
    );
  });

  return (
    <group ref={group}>
      <group ref={innerGroup} scale={state.current.scale}>
        <group rotation={[0, 0, 0]}>
          <primitive object={clone} />
        </group>
      </group>
    </group>
  );
};

const BirdFlock = () => {
  const modelUrl = '/gisheregrus_nigricollis.glb';
  useGLTF.preload(modelUrl);

  const birdConfigs = useMemo(() => {
    return Array.from({ length: BIRD_COUNT }).map((_, i) => generateBirdConfig(i));
  }, []);

  return (
    <group>
      {birdConfigs.map((config, index) => (
        <BirdInstance key={index} modelUrl={modelUrl} config={config} />
      ))}
    </group>
  );
};

export const ThreeDBackground = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 h-screen w-screen" style={{ background: 'transparent' }}>
      <Canvas 
        dpr={[1, 1.5]} 
        camera={{ position: [0, 2, 5], fov: 50 }} 
        gl={{ alpha: true, antialias: true }}
      >
        {/* Physically based lighting */}
        <ambientLight intensity={0.8} />
        <directionalLight 
          position={[10, 20, 10]} 
          intensity={1.5} 
          castShadow 
          shadow-mapSize={[1024, 1024]}
        />
        <directionalLight position={[-10, -10, -5]} intensity={0.5} color="#aaddff" />
        
        <Environment preset="city" />
        
        <BirdFlock />
        
        <Preload all />
      </Canvas>
    </div>
  );
};
