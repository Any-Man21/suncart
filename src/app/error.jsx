"use client";
import React, { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Points,
  PointMaterial,
  Text,
  ScrollControls,
  Scroll,
} from "@react-three/drei";
import * as THREE from "three";
import Link from "next/link";

// ==========================================
// Component: The Dynamic Cyber Particle Field
// ==========================================
function CyberParticleUniverse() {
  const pointsRef = useRef();

  // Generate random digital particles (vertices)
  const [positions] = useState(() => {
    const pos = [];
    for (let i = 0; i < 5000; i++) {
      // Create a large, abstract cloud structure
      pos.push(
        THREE.MathUtils.randFloatSpread(100), // x
        THREE.MathUtils.randFloatSpread(100), // y
        THREE.MathUtils.randFloatSpread(20), // z (shallow depth)
      );
    }
    return new Float32Array(pos);
  });

  // Generate a matching random attribute for particle blinking
  const [blinkingFactors] = useState(() => {
    const factors = [];
    for (let i = 0; i < 5000; i++) {
      factors.push(Math.random());
    }
    return new Float32Array(factors);
  });

  // Animate the particle movement and blink rate
  useFrame((state, delta) => {
    if (!pointsRef.current) return;

    // Slow rotational drift of the entire field
    pointsRef.current.rotation.x += delta * 0.05;
    pointsRef.current.rotation.y += delta * 0.02;

    // Make particles slowly oscillate in depth (Z-axis)
    const positionsArray = pointsRef.current.geometry.attributes.position.array;
    for (let i = 0; i < 5000; i++) {
      // Oscillation based on index and time
      const time = state.clock.elapsedTime;
      const index = i * 3;
      // Modify the Z-value
      positionsArray[index + 2] += Math.sin(time + blinkingFactors[i]) * 0.01;
    }
    // Flag positions as needing an update
    pointsRef.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <Points
      ref={pointsRef}
      positions={positions}
      stride={3}
      frustumCulled={false}
    >
      {/* This is the actual particle material. 
        It defines the color, size, and glowing behavior.
      */}
      <PointMaterial
        transparent
        color="#F59E0B" // Custom sun-gold color
        size={0.15}
        sizeAttenuation={true}
        depthWrite={false}
        blending={THREE.AdditiveBlending} // High-end additive bloom effect
        opacity={0.8}
      />
    </Points>
  );
}

// ==========================================
// Main Component: The Cyber Error Stage
// ==========================================
export default function Error({ error, reset }) {
  // Define volumetric fog and depth
  const fogColor = new THREE.Color("#050505");
  const fogNear = 10;
  const fogFar = 70;

  return (
    <div className="relative h-screen w-full bg-black overflow-hidden font-mono">
      {/* BACKGROUND: The Interactive Cyber Canvas */}
      <div className="absolute inset-0 z-0">
        <Canvas
          camera={{ position: [0, 0, 40], fov: 75 }}
          style={{ width: "100%", height: "100%" }}
          dpr={[1, 2]} // Support high-DPI screens
        >
          {/* Volumetric atmosphere settings */}
          <color attach="background" args={["#000000"]} />
          <fog attach="fog" args={[fogColor, fogNear, fogFar]} />

          {/* Render the core cyber environment */}
          <CyberParticleUniverse />
        </Canvas>
      </div>

      {/* FOREGROUND: The Abstract UI & Interaction */}
      <div className="relative z-10 h-full w-full flex flex-col items-center justify-center p-6 text-center select-none pointer-events-none">
        {/* Large, transparent background code lines */}
        <div
          className="absolute inset-0 flex flex-col items-center justify-center font-black text-transparent opacity-[0.03] space-y-2 pointer-events-none"
          style={{ WebkitTextStroke: "1px rgba(245, 158, 11, 0.4)" }}
        >
          {[
            "0xDEADBEEF 00101101",
            "SYSTEM_STATUS::CRITICAL",
            "SEGMENTATION_FAULT (0xC0000005)",
            "FRACTURED_REALITY_MODEL",
            "SUNCART::CORE::ERROR",
          ].map((line, i) => (
            <span
              key={i}
              className="text-[12vw] leading-tight whitespace-nowrap"
            >
              {line}
            </span>
          ))}
        </div>

        {/* The Core Content Panel */}
        <div className="bg-[#0a0a0a]/80 backdrop-blur-md border border-white/10 rounded-3xl p-10 shadow-2xl pointer-events-auto max-w-xl w-full">
          {/* The Big Number (Framer Motion can animate this) */}
          <h1
            className="text-sun-gold text-[18vw] sm:text-[100px] font-black tracking-tight leading-none mb-4"
            style={{ textShadow: "0 0 20px rgba(245, 158, 11, 0.5)" }}
          >
            500
          </h1>

          {/* The Error Status */}
          <div className="flex items-center gap-3 justify-center text-amber-500 font-bold tracking-[0.2em] uppercase text-xs mb-6">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-amber-500"></span>
            </span>
            Connection Fractured
          </div>

          {/* The Actual Error Message */}
          <p className="text-gray-400 text-sm leading-relaxed mb-8 font-mono bg-black/40 p-4 rounded-xl border border-white/5 break-words">
            {`>> ERROR_CODE: [${error.message || "SYSTEM_INSTANCE_INVALID"}]`}
            <br />
            <span className="text-[11px] text-gray-600 mt-1 block">
              Attempting auto-recovery from last valid state...
            </span>
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => reset()}
              className="w-full sm:w-auto bg-amber-600 text-black px-10 py-4 rounded-xl font-bold tracking-widest text-xs uppercase hover:bg-amber-500 transition-all hover:scale-105 active:scale-95 shadow-lg shadow-amber-600/30"
            >
              Re-Synchronize System
            </button>
            <Link
              href="/"
              className="w-full sm:w-auto text-amber-500 hover:text-white px-8 py-3 rounded-xl text-xs font-medium tracking-wide transition-colors"
            >
              Abort Operations & Return
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
