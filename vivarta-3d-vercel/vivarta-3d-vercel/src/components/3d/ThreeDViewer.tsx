"use client";

import React, { useState, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Html, Grid } from "@react-three/drei";
import * as THREE from "three";

type GlazingType = "sapphire" | "bronze" | "silver";
type LightingMode = "day" | "golden" | "dusk";

const GLAZING_COLORS: Record<GlazingType, { color: string; metalness: number; roughness: number; label: string }> = {
  sapphire: { color: "#1e3a5f", metalness: 0.85, roughness: 0.15, label: "Low-E Sapphire Glass" },
  bronze: { color: "#5c4028", metalness: 0.8, roughness: 0.2, label: "Double-Glazed Bronze" },
  silver: { color: "#475569", metalness: 0.92, roughness: 0.1, label: "Solar Reflective Silver" },
};

function TwinTowersModel({
  glazing,
  selectedFloor,
  xray,
  autoRotate,
}: {
  glazing: GlazingType;
  selectedFloor: number | null;
  xray: boolean;
  autoRotate: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const g = GLAZING_COLORS[glazing];

  useFrame((_, delta) => {
    if (autoRotate && groupRef.current) {
      groupRef.current.rotation.y += delta * 0.15;
    }
  });

  const floors = Array.from({ length: 12 }, (_, i) => i + 1);

  return (
    <group ref={groupRef} position={[0, -2, 0]}>
      {/* Podium Base */}
      <mesh position={[0, 0.8, 0]} castShadow receiveShadow>
        <boxGeometry args={[9.5, 1.6, 6]} />
        <meshStandardMaterial color="#2a3142" roughness={0.6} metalness={0.2} wireframe={xray} />
      </mesh>

      {/* Tower A & Tower B Floors */}
      {floors.map((floor) => {
        const y = 1.9 + floor * 0.55;
        const isHighlighted = selectedFloor === floor;
        const isHidden = selectedFloor !== null && floor > selectedFloor;
        if (isHidden) return null;

        return (
          <group key={floor}>
            {/* Tower A */}
            <mesh position={[-2.4, y, 0]} castShadow receiveShadow>
              <boxGeometry args={[3.2, 0.48, 3.2]} />
              <meshStandardMaterial
                color={isHighlighted ? "#C5A880" : g.color}
                metalness={g.metalness}
                roughness={g.roughness}
                transparent={xray}
                opacity={xray ? 0.35 : 1}
                wireframe={xray}
              />
            </mesh>
            {/* Tower B */}
            <mesh position={[2.4, y, 0]} castShadow receiveShadow>
              <boxGeometry args={[3.2, 0.48, 3.2]} />
              <meshStandardMaterial
                color={isHighlighted ? "#C5A880" : g.color}
                metalness={g.metalness}
                roughness={g.roughness}
                transparent={xray}
                opacity={xray ? 0.35 : 1}
                wireframe={xray}
              />
            </mesh>
          </group>
        );
      })}

      {/* Level 9 Skybridge Atrium */}
      {(!selectedFloor || selectedFloor >= 9) && (
        <mesh position={[0, 1.9 + 9 * 0.55, 0]} castShadow>
          <boxGeometry args={[2.0, 0.65, 1.6]} />
          <meshStandardMaterial color="#C5A880" metalness={0.7} roughness={0.2} wireframe={xray} />
        </mesh>
      )}

      {/* Tower Crane Silhouette */}
      <group position={[5.2, 0, -2]}>
        <mesh position={[0, 5.2, 0]}>
          <boxGeometry args={[0.3, 10.4, 0.3]} />
          <meshStandardMaterial color="#D97706" />
        </mesh>
        <mesh position={[-1.8, 10.2, 0]}>
          <boxGeometry args={[5.2, 0.25, 0.25]} />
          <meshStandardMaterial color="#D97706" />
        </mesh>
      </group>

      {/* Spatial Hotspots */}
      <Html position={[0, 7.6, 1.2]} center>
        <div className="whitespace-nowrap rounded border border-gold-500/60 bg-[#0A0F1D]/90 px-2 py-1 text-[10px] font-semibold text-gold-400 shadow-lg">
          ● Skybridge Atrium (L18)
        </div>
      </Html>
      <Html position={[-3.2, 9.2, 0]} center>
        <div className="whitespace-nowrap rounded border border-white/20 bg-[#0A0F1D]/90 px-2 py-1 text-[10px] font-semibold text-white shadow-lg">
          ● 250kW Solar Roof
        </div>
      </Html>
      <Html position={[0, 1.3, 3.2]} center>
        <div className="whitespace-nowrap rounded border border-emerald-400/50 bg-[#0A0F1D]/90 px-2 py-1 text-[10px] font-semibold text-emerald-300 shadow-lg">
          ● Landscaped Podium
        </div>
      </Html>
    </group>
  );
}

export default function ThreeDViewer({ projectName = "Vivarta Tech Park" }: { projectName?: string }) {
  const [glazing, setGlazing] = useState<GlazingType>("sapphire");
  const [lighting, setLighting] = useState<LightingMode>("golden");
  const [selectedFloor, setSelectedFloor] = useState<number | null>(null);
  const [xray, setXray] = useState(false);
  const [autoRotate, setAutoRotate] = useState(true);

  const lightConfig = {
    day: { pos: [10, 20, 10] as [number, number, number], color: "#ffffff", intensity: 1.5, bg: "#101828" },
    golden: { pos: [18, 8, 12] as [number, number, number], color: "#ffb86c", intensity: 1.35, bg: "#0D1322" },
    dusk: { pos: [-14, 5, -10] as [number, number, number], color: "#7c93c3", intensity: 0.85, bg: "#070B14" },
  }[lighting];

  return (
    <div className="flex h-full flex-col overflow-hidden rounded-xl border border-white/10 bg-[#0A0F1D]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-[#111726] px-4 py-2.5 text-xs">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
          <span className="font-semibold text-white">{projectName} — Live WebGL 2.0 Digital Twin</span>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setXray(!xray)}
            className={`rounded px-2.5 py-1 text-[11px] font-medium transition ${
              xray ? "bg-gold-500 text-[#0A0F1D]" : "border border-white/15 bg-white/5 text-gray-300"
            }`}
          >
            {xray ? "BIM X-Ray: ON" : "BIM X-Ray"}
          </button>
          <button
            onClick={() => setAutoRotate(!autoRotate)}
            className={`rounded px-2.5 py-1 text-[11px] font-medium transition ${
              autoRotate ? "bg-white/15 text-white" : "border border-white/15 bg-white/5 text-gray-400"
            }`}
          >
            {autoRotate ? "Orbit: Auto" : "Orbit: Manual"}
          </button>
        </div>
      </div>

      <div className="relative h-[420px] w-full flex-1" style={{ backgroundColor: lightConfig.bg }}>
        <Canvas shadows camera={{ position: [12, 9, 14], fov: 42 }}>
          <ambientLight intensity={0.45} />
          <directionalLight position={lightConfig.pos} color={lightConfig.color} intensity={lightConfig.intensity} castShadow />
          <TwinTowersModel glazing={glazing} selectedFloor={selectedFloor} xray={xray} autoRotate={autoRotate} />
          <Grid position={[0, -2.01, 0]} args={[28, 28]} cellColor="#1e293b" sectionColor="#334155" fadeDistance={35} />
          <OrbitControls enableDamping dampingFactor={0.05} maxPolarAngle={Math.PI / 2 - 0.05} />
        </Canvas>
      </div>

      <div className="grid grid-cols-1 gap-3 border-t border-white/10 bg-[#111726] p-3 text-xs sm:grid-cols-3">
        <div>
          <span className="mb-1 block text-[10px] uppercase tracking-wider text-gray-400">Facade Glazing</span>
          <div className="flex gap-1.5">
            {(Object.keys(GLAZING_COLORS) as GlazingType[]).map((key) => (
              <button
                key={key}
                onClick={() => setGlazing(key)}
                className={`rounded px-2 py-1 text-[11px] capitalize ${
                  glazing === key ? "bg-gold-500 font-bold text-[#0A0F1D]" : "bg-white/5 text-gray-300"
                }`}
              >
                {key}
              </button>
            ))}
          </div>
        </div>

        <div>
          <span className="mb-1 block text-[10px] uppercase tracking-wider text-gray-400">Pune Sun-Path Lighting</span>
          <div className="flex gap-1.5">
            {(["day", "golden", "dusk"] as LightingMode[]).map((mode) => (
              <button
                key={mode}
                onClick={() => setLighting(mode)}
                className={`rounded px-2 py-1 text-[11px] capitalize ${
                  lighting === mode ? "bg-gold-500 font-bold text-[#0A0F1D]" : "bg-white/5 text-gray-300"
                }`}
              >
                {mode}
              </button>
            ))}
          </div>
        </div>

        <div>
          <span className="mb-1 block text-[10px] uppercase tracking-wider text-gray-400">
            Floor Cutaway: {selectedFloor ? `Up to Level ${selectedFloor * 2}` : "All 24 Floors"}
          </span>
          <div className="flex items-center gap-2">
            <input
              type="range"
              min={1}
              max={12}
              value={selectedFloor ?? 12}
              onChange={(e) => {
                const v = Number(e.target.value);
                setSelectedFloor(v === 12 ? null : v);
              }}
              className="w-full accent-[#C5A880]"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
