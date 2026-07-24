"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { RotateCw, ZoomIn, ZoomOut, Shield, Zap, CircleAlert, Eye } from "lucide-react";

interface Hotspot {
  id: string;
  name: string;
  x: number; // percentage
  y: number; // percentage
  title: string;
  desc: string;
}

const BIKE_HOTSPOTS: Hotspot[] = [
  {
    id: "frame",
    name: "Carbon Fiber Frame",
    x: 48,
    y: 42,
    title: "Aerospace Carbon Fiber Monocoque",
    desc: "Engineered with Japanese Toray T800 carbon fiber. Extremely high stiffness-to-weight ratio, total frame weight is just 980g with lifetime replacement warranty."
  },
  {
    id: "motor",
    name: "Brushless Motor",
    x: 55,
    y: 65,
    title: "250W Smart Brushless Hub Motor",
    desc: "Ultra-compact silent electric motor delivering 60Nm torque. Highly responsive speed sensors adjust pedal assist dynamically based on incline terrain."
  },
  {
    id: "battery",
    name: "Lithium Battery",
    x: 43,
    y: 53,
    title: "Integrated 48V 14Ah Smart Battery",
    desc: "Samsung cells seamlessly locked inside the down-tube. Fully charges in 3.5 hours, providing up to 100km of premium power assist, with built-in thermal guards."
  },
  {
    id: "brakes",
    name: "Hydraulic Disc Brakes",
    x: 18,
    y: 75,
    title: "Shimano Dual-Hydraulic Disc Brakes",
    desc: "180mm high-heat dissipation steel rotors coupled with hydraulic mineral oil calipers. Guarantees surgical stopping power in wet, dry, or muddy slopes."
  },
  {
    id: "suspension",
    name: "RockShox Suspension",
    x: 28,
    y: 35,
    title: "RockShox Solo Air Front Suspension",
    desc: "100mm travel with dynamic mechanical lockout and rebound dampening adjustment. Perfectly absorbs rocky trails while maintaining aerodynamic stability."
  }
];

// We can mock rotation frames using beautifully styled high-contrast SVG projections or 
// dynamic css-perspective visual matrices that shift based on rotation angle.
// This is incredibly creative, performant, looks ultra-premium and avoids heavy model download delays.
export default function Interactive3DViewer() {
  const [rotation, setRotation] = useState<number>(0); // 0 to 360
  const [zoom, setZoom] = useState<number>(1); // 1 to 1.5
  const [activeHotspot, setActiveHotspot] = useState<Hotspot | null>(null);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const dragStartRef = useRef<number>(0);
  const rotationStartRef = useRef<number>(0);

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    dragStartRef.current = e.clientX;
    rotationStartRef.current = rotation;
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    const deltaX = e.clientX - dragStartRef.current;
    // Map movement to 0-360 degrees rotation
    let newRotation = (rotationStartRef.current + deltaX * 0.8) % 360;
    if (newRotation < 0) newRotation += 360;
    setRotation(newRotation);
    setActiveHotspot(null); // hide during drag
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  // Auto rotate slightly for preview cinematic feel
  useEffect(() => {
    if (isDragging) return;
    const interval = setInterval(() => {
      setRotation(prev => (prev + 0.5) % 360);
    }, 100);
    return () => clearInterval(interval);
  }, [isDragging]);

  // Project coordinates or visual characteristics depending on rotation
  // For standard 3D simulation, we can tilt the bike perspective!
  const tiltY = Math.sin((rotation * Math.PI) / 180) * 8;
  const scaleX = Math.cos((rotation * Math.PI) / 180);

  return (
    <div className="relative w-full aspect-[4/3] bg-gradient-to-b from-[#0e131f] to-[#07090e] border border-amber-500/10 rounded-2xl overflow-hidden shadow-2xl flex flex-col items-center justify-between p-6">
      {/* HUD overlays */}
      <div className="absolute top-4 left-4 flex flex-col gap-1 z-10 pointer-events-none">
        <span className="text-[10px] tracking-[0.2em] font-futuristic text-amber-500 uppercase">Interactive Showroom</span>
        <h3 className="text-lg font-display text-white font-bold flex items-center gap-2">
          APEX ULTRA 3D VIEW <Eye className="w-4 h-4 text-amber-500" />
        </h3>
        <p className="text-xs text-slate-400">Drag to rotate 360° | Hover hotspots</p>
      </div>

      <div className="absolute top-4 right-4 flex gap-2 z-10">
        <button 
          onClick={() => setZoom(prev => Math.min(prev + 0.1, 1.4))}
          className="p-2 bg-slate-900/80 border border-slate-800 rounded-lg hover:border-amber-500 text-white transition-colors"
          title="Zoom In"
        >
          <ZoomIn className="w-4 h-4" />
        </button>
        <button 
          onClick={() => setZoom(prev => Math.max(prev - 0.1, 1))}
          className="p-2 bg-slate-900/80 border border-slate-800 rounded-lg hover:border-amber-500 text-white transition-colors"
          title="Zoom Out"
        >
          <ZoomOut className="w-4 h-4" />
        </button>
        <button 
          onClick={() => setRotation(0)}
          className="p-2 bg-slate-900/80 border border-slate-800 rounded-lg hover:border-amber-500 text-white transition-colors"
          title="Reset View"
        >
          <RotateCw className="w-4 h-4" />
        </button>
      </div>

      {/* Main 3D Stage */}
      <div 
        className="relative w-full flex-1 flex items-center justify-center cursor-grab active:cursor-grabbing select-none"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
      >
        {/* Glow backdrop grid */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(245,158,11,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(245,158,11,0.03)_1px,transparent_1px)] bg-[size:30px_30px] opacity-40 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />

        {/* Dynamic Metallic Vector Render of the cycle */}
        <div 
          className="relative transition-transform duration-300 ease-out flex items-center justify-center"
          style={{
            transform: `scale(${zoom})`,
            width: "80%",
            height: "80%",
          }}
        >
          {/* Platform Floor shadow */}
          <div 
            className="absolute bottom-4 left-1/2 -translate-x-1/2 w-[85%] h-8 bg-amber-500/10 blur-xl rounded-full transition-transform duration-100"
            style={{
              transform: `translateX(-50%) scaleX(${Math.max(0.2, Math.abs(scaleX))})`,
              opacity: 0.6 + Math.abs(scaleX) * 0.4
            }}
          />

          {/* Core Interactive Visual - A futuristic holographic bicycle representation */}
          <motion.div 
            className="relative w-full h-full flex items-center justify-center"
            style={{
              perspective: "1000px",
            }}
          >
            <div 
              className="relative w-full h-full flex items-center justify-center transition-all duration-150"
              style={{
                transform: `rotateY(${rotation}deg) rotateX(${tiltY}deg)`,
                transformStyle: "preserve-3d"
              }}
            >
              {/* Bicycle Silhouette / SVG schematic */}
              <svg 
                viewBox="0 0 800 500" 
                className="w-full h-full max-h-[360px] text-amber-500 drop-shadow-[0_0_15px_rgba(245,158,11,0.3)] transition-all"
                style={{
                  opacity: 0.85 + Math.abs(scaleX) * 0.15,
                }}
              >
                {/* Wheels */}
                {/* Front Wheel */}
                <circle 
                  cx={600} cy={300} r={100} 
                  fill="none" 
                  stroke="url(#goldGrad)" 
                  strokeWidth={8} 
                  strokeDasharray="4 8"
                  style={{ transformOrigin: "600px 300px", transform: `rotate(${-rotation * 3}deg)` }} 
                />
                <circle cx={600} cy={300} r={106} fill="none" stroke="#f59e0b" strokeWidth={1} strokeOpacity={0.4} />
                <circle cx={600} cy={300} r={12} fill="#334155" />
                
                {/* Rear Wheel */}
                <circle 
                  cx={200} cy={300} r={100} 
                  fill="none" 
                  stroke="url(#goldGrad)" 
                  strokeWidth={8} 
                  strokeDasharray="4 8"
                  style={{ transformOrigin: "200px 300px", transform: `rotate(${-rotation * 3}deg)` }} 
                />
                <circle cx={200} cy={300} r={106} fill="none" stroke="#f59e0b" strokeWidth={1} strokeOpacity={0.4} />
                <circle cx={200} cy={300} r={12} fill="#334155" />

                {/* Frame Structure (Triangles) */}
                {/* Main Triangle */}
                <path 
                  d="M200,300 L380,180 L500,300 L200,300 M380,180 L350,300 L200,300" 
                  fill="none" 
                  stroke="url(#metalGrad)" 
                  strokeWidth={14} 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                />
                
                {/* Front Fork & Handlebars */}
                <path 
                  d="M500,300 L580,140 L540,100 M580,140 L600,300" 
                  fill="none" 
                  stroke="url(#metalGrad)" 
                  strokeWidth={10} 
                  strokeLinecap="round" 
                />
                <path d="M540,100 L590,95" fill="none" stroke="#f59e0b" strokeWidth={6} strokeLinecap="round" />

                {/* Battery Pack Integration */}
                <rect 
                  x={320} y={210} width={130} height={24} rx={8}
                  transform="rotate(-33 320 210)"
                  fill="url(#goldGrad)" 
                  className="animate-pulse"
                />
                <text 
                  x={340} y={226} 
                  transform="rotate(-33 320 210)" 
                  fill="#000" 
                  fontSize="8px" 
                  fontWeight="bold"
                  fontFamily="monospace"
                >
                  SAMSUNG 48V
                </text>

                {/* Motor Hub (Rear Wheel Hub) */}
                <circle cx={200} cy={300} r={28} fill="#1e293b" stroke="#f59e0b" strokeWidth={3} />
                <path d="M190,300 L210,300 M200,290 L200,310" stroke="#f59e0b" strokeWidth={2} />

                {/* Chain & Pedals */}
                <path d="M200,300 L350,300" fill="none" stroke="#e2e8f0" strokeWidth={2} strokeDasharray="3 3" />
                <circle cx={350} cy={300} r={22} fill="none" stroke="#f59e0b" strokeWidth={3} />
                <line x1={350} y1={285} x2={350} y2={315} stroke="#cbd5e1" strokeWidth={4} strokeLinecap="round" />

                {/* Seat Post & Saddle */}
                <path d="M350,300 L330,160" fill="none" stroke="#64748b" strokeWidth={8} />
                <path d="M305,160 L355,160" fill="none" stroke="#1e293b" strokeWidth={12} strokeLinecap="round" />

                {/* Definition for Luxury Gradients */}
                <defs>
                  <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#f59e0b" />
                    <stop offset="50%" stopColor="#fbbf24" />
                    <stop offset="100%" stopColor="#b45309" />
                  </linearGradient>
                  <linearGradient id="metalGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#cbd5e1" />
                    <stop offset="30%" stopColor="#94a3b8" />
                    <stop offset="70%" stopColor="#1e293b" />
                    <stop offset="100%" stopColor="#0f172a" />
                  </linearGradient>
                </defs>
              </svg>

              {/* Hologram Floating Hotspots overlay (only visible from front angles) */}
              {Math.abs(scaleX) > 0.4 && (
                <div className="absolute inset-0 pointer-events-auto">
                  {BIKE_HOTSPOTS.map((hs) => {
                    // Reposition hotspots mathematically based on 3D rotation projection
                    const shiftedX = hs.x + (1 - scaleX) * (50 - hs.x) * 0.9;
                    return (
                      <button
                        key={hs.id}
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveHotspot(hs);
                        }}
                        onMouseEnter={() => setActiveHotspot(hs)}
                        className={`absolute w-6 h-6 -translate-x-1/2 -translate-y-1/2 rounded-full flex items-center justify-center transition-all ${
                          activeHotspot?.id === hs.id 
                            ? "bg-amber-500 scale-125 ring-4 ring-amber-500/30 z-20" 
                            : "bg-slate-900/90 hover:bg-amber-500 text-amber-500 hover:text-white border border-amber-500/50 scale-100 ring-2 ring-transparent hover:ring-amber-500/30 hover:scale-110 z-10"
                        }`}
                        style={{
                          left: `${shiftedX}%`,
                          top: `${hs.y}%`,
                        }}
                      >
                        <Zap className="w-3 h-3 fill-current" />
                        
                        {/* Radar Pulse circle */}
                        {activeHotspot?.id !== hs.id && (
                          <span className="absolute inset-0 rounded-full bg-amber-500/20 animate-ping" />
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Control panel & Rotator bar */}
      <div className="w-full max-w-md flex flex-col gap-3 mt-4 z-10">
        <div className="flex justify-between items-center text-xs text-slate-400">
          <span>0° Base Frame</span>
          <span className="font-mono text-amber-500 font-bold">{Math.round(rotation)}° Rotation</span>
          <span>360° Panorama</span>
        </div>
        <input 
          type="range" 
          min="0" 
          max="359" 
          value={Math.round(rotation)} 
          onChange={(e) => {
            setRotation(parseInt(e.target.value));
            setActiveHotspot(null);
          }}
          className="w-full accent-amber-500 h-1 bg-slate-800 rounded-lg cursor-pointer appearance-none"
        />
      </div>

      {/* Hotspot details Modal */}
      <AnimatePresence>
        {activeHotspot && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 15 }}
            className="absolute bottom-16 left-4 right-4 bg-slate-950/95 border border-amber-500/35 rounded-xl p-4 shadow-2xl z-20"
          >
            <div className="flex items-start gap-3">
              <div className="p-2 bg-amber-500/10 border border-amber-500/30 rounded-lg text-amber-500">
                <Shield className="w-5 h-5" />
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-center">
                  <h4 className="font-display font-bold text-sm text-white">{activeHotspot.title}</h4>
                  <button 
                    onClick={() => setActiveHotspot(null)}
                    className="text-xs text-slate-400 hover:text-amber-500 px-1"
                  >
                    Dismiss
                  </button>
                </div>
                <p className="text-xs text-slate-300 mt-1 leading-relaxed">{activeHotspot.desc}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
