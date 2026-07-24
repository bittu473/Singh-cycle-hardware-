"use client";

import React, { useState } from "react";
import { Calculator, Hammer, Zap, Droplet, Box, ShieldAlert } from "lucide-react";

type CalculatorTab = "concrete" | "paint" | "plumbing" | "electrical";

export default function HardwareCalculators() {
  const [activeTab, setActiveTab] = useState<CalculatorTab>("concrete");

  // Concrete Inputs
  const [len, setLen] = useState<number>(5);
  const [wid, setWid] = useState<number>(4);
  const [thick, setThick] = useState<number>(0.15); // meters

  // Paint Inputs
  const [wallLen, setWallLen] = useState<number>(12);
  const [wallHeight, setWallHeight] = useState<number>(3);
  const [coats, setCoats] = useState<number>(2);

  // Plumbing Inputs
  const [showers, setShowers] = useState<number>(2);
  const [taps, setTaps] = useState<number>(4);
  const [toilets, setToilets] = useState<number>(2);

  // Electrical Inputs
  const [lightsCount, setLightsCount] = useState<number>(10);
  const [fansCount, setFansCount] = useState<number>(4);
  const [acCount, setAcCount] = useState<number>(1);
  const [drillCount, setDrillCount] = useState<number>(1);

  // Calculations
  // Concrete: Vol = L * W * H
  const concreteVolume = len * wid * thick;
  const cementBagsNeeded = Math.ceil(concreteVolume * 8.2); // approx 8.2 bags per m3 for standard mix
  const sandTons = (concreteVolume * 0.45).toFixed(2);
  const gravelTons = (concreteVolume * 0.9).toFixed(2);

  // Paint: Area = Perimeter * Height
  const wallArea = wallLen * wallHeight;
  const paintLiters = Math.ceil((wallArea * coats) / 10); // 10 sqm per liter average
  const primerLiters = Math.ceil(wallArea / 12); // 12 sqm per liter primer

  // Plumbing load = (showers*3) + (taps*1.5) + (toilets*2) in GPM
  const flowGpm = (showers * 2.5) + (taps * 1.5) + (toilets * 1.6);
  let recommendedPipe = "1/2 inch Schedule 40 PVC";
  if (flowGpm > 15) recommendedPipe = "1.25 inch High-Pressure CPVC";
  else if (flowGpm > 8) recommendedPipe = "3/4 inch Heavy-Duty CPVC";

  // Electrical load = Lights(20W) + Fans(80W) + AC(1500W) + Drill(800W)
  const totalWatts = (lightsCount * 12) + (fansCount * 75) + (acCount * 1800) + (drillCount * 1000);
  const currentAmps = (totalWatts / 230).toFixed(1); // 230V Indian standard AC
  let recommendedBreaker = "16 Amp Single-Pole MCB";
  let wireSize = "1.5 sq mm Flame Retardant Copper";

  if (parseFloat(currentAmps) > 40) {
    recommendedBreaker = "63 Amp Double-Pole MCB / ELCB";
    wireSize = "10.0 sq mm Heavy Multi-strand Copper";
  } else if (parseFloat(currentAmps) > 25) {
    recommendedBreaker = "32 Amp Single-Pole MCB";
    wireSize = "6.0 sq mm Flame Retardant Copper";
  } else if (parseFloat(currentAmps) > 12) {
    recommendedBreaker = "20/25 Amp Single-Pole MCB";
    wireSize = "4.0 sq mm Flame Retardant Copper";
  } else if (parseFloat(currentAmps) > 6) {
    recommendedBreaker = "10/16 Amp Single-Pole MCB";
    wireSize = "2.5 sq mm Flame Retardant Copper";
  }

  return (
    <div className="bg-[#0b0e17] border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
      {/* Header bar */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-950 to-slate-900 border-b border-slate-800 p-5 flex flex-wrap gap-4 justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-amber-500/10 border border-amber-500/35 rounded-xl text-amber-500 shadow-md">
            <Calculator className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] tracking-[0.2em] font-futuristic text-amber-500 uppercase block">Engineers Toolset</span>
            <h3 className="font-display font-bold text-white text-base">SMART PRO ESTIMATORS</h3>
          </div>
        </div>

        {/* Tab switchers */}
        <div className="flex gap-1.5 p-1 bg-slate-950 rounded-lg border border-slate-800/80">
          <button
            onClick={() => setActiveTab("concrete")}
            className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all flex items-center gap-1 ${
              activeTab === "concrete" 
                ? "bg-amber-500 text-slate-950 shadow-md" 
                : "text-slate-400 hover:text-white"
            }`}
          >
            <Box className="w-3.5 h-3.5" /> Concrete
          </button>
          <button
            onClick={() => setActiveTab("paint")}
            className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all flex items-center gap-1 ${
              activeTab === "paint" 
                ? "bg-amber-500 text-slate-950 shadow-md" 
                : "text-slate-400 hover:text-white"
            }`}
          >
            <Hammer className="w-3.5 h-3.5" /> Paint
          </button>
          <button
            onClick={() => setActiveTab("plumbing")}
            className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all flex items-center gap-1 ${
              activeTab === "plumbing" 
                ? "bg-amber-500 text-slate-950 shadow-md" 
                : "text-slate-400 hover:text-white"
            }`}
          >
            <Droplet className="w-3.5 h-3.5" /> Plumbing
          </button>
          <button
            onClick={() => setActiveTab("electrical")}
            className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all flex items-center gap-1 ${
              activeTab === "electrical" 
                ? "bg-amber-500 text-slate-950 shadow-md" 
                : "text-slate-400 hover:text-white"
            }`}
          >
            <Zap className="w-3.5 h-3.5" /> Electrical
          </button>
        </div>
      </div>

      <div className="p-6">
        {/* CONCRETE TAB */}
        {activeTab === "concrete" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Inputs */}
            <div className="flex flex-col gap-4">
              <h4 className="text-sm font-bold text-white flex items-center gap-2">
                Slab Dimensions <span className="text-[10px] text-slate-500">(Metric)</span>
              </h4>
              <div className="flex flex-col gap-3">
                <div className="flex flex-col gap-1.5">
                  <span className="text-[11px] text-slate-400">Length (Meters)</span>
                  <input
                    type="number"
                    value={len}
                    onChange={(e) => setLen(Math.max(0.1, parseFloat(e.target.value) || 0))}
                    className="w-full bg-slate-950 border border-slate-800 hover:border-slate-700 rounded-lg p-2.5 text-sm text-slate-200 focus:outline-none focus:border-amber-500 font-mono"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <span className="text-[11px] text-slate-400">Width (Meters)</span>
                  <input
                    type="number"
                    value={wid}
                    onChange={(e) => setWid(Math.max(0.1, parseFloat(e.target.value) || 0))}
                    className="w-full bg-slate-950 border border-slate-800 hover:border-slate-700 rounded-lg p-2.5 text-sm text-slate-200 focus:outline-none focus:border-amber-500 font-mono"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <span className="text-[11px] text-slate-400">Thickness / Depth (Meters)</span>
                  <input
                    type="number"
                    step="0.01"
                    value={thick}
                    onChange={(e) => setThick(Math.max(0.01, parseFloat(e.target.value) || 0))}
                    className="w-full bg-slate-950 border border-slate-800 hover:border-slate-700 rounded-lg p-2.5 text-sm text-slate-200 focus:outline-none focus:border-amber-500 font-mono"
                  />
                </div>
              </div>
            </div>

            {/* Results */}
            <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-5 flex flex-col justify-between">
              <div className="flex flex-col gap-4">
                <h4 className="text-xs uppercase tracking-wider text-slate-400 font-bold">Estimated Materials</h4>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-slate-900 border border-slate-800 p-3.5 rounded-lg">
                    <span className="text-[10px] text-slate-400 uppercase">Concrete Volume</span>
                    <p className="text-lg font-mono text-amber-500 font-bold">{concreteVolume.toFixed(2)} m³</p>
                  </div>
                  <div className="bg-slate-900 border border-slate-800 p-3.5 rounded-lg">
                    <span className="text-[10px] text-slate-400 uppercase">Cement Bags</span>
                    <p className="text-lg font-mono text-amber-500 font-bold">{cementBagsNeeded} Bags</p>
                    <span className="text-[9px] text-slate-500">M20 grade mix</span>
                  </div>
                  <div className="bg-slate-900 border border-slate-800 p-3.5 rounded-lg">
                    <span className="text-[10px] text-slate-400 uppercase">Coarse Sand</span>
                    <p className="text-lg font-mono text-white font-bold">{sandTons} Tons</p>
                  </div>
                  <div className="bg-slate-900 border border-slate-800 p-3.5 rounded-lg">
                    <span className="text-[10px] text-slate-400 uppercase">Stone Gravel</span>
                    <p className="text-lg font-mono text-white font-bold">{gravelTons} Tons</p>
                  </div>
                </div>
              </div>
              <div className="mt-5 pt-4 border-t border-slate-800 text-[10px] text-slate-500 flex items-center gap-1.5">
                <ShieldAlert className="w-4 h-4 text-amber-500/70" /> Cement recommendations: ACC Gold or Ultratech cement available at lowest Singh rates in catalog.
              </div>
            </div>
          </div>
        )}

        {/* PAINT TAB */}
        {activeTab === "paint" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="flex flex-col gap-4">
              <h4 className="text-sm font-bold text-white flex items-center gap-2">Wall Dimension Estimator</h4>
              <div className="flex flex-col gap-3">
                <div className="flex flex-col gap-1.5">
                  <span className="text-[11px] text-slate-400">Total Wall Width/Perimeter (Feet)</span>
                  <input
                    type="number"
                    value={wallLen}
                    onChange={(e) => setWallLen(Math.max(1, parseFloat(e.target.value) || 0))}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-sm text-slate-200 focus:outline-none focus:border-amber-500 font-mono"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <span className="text-[11px] text-slate-400">Wall Height (Feet)</span>
                  <input
                    type="number"
                    value={wallHeight}
                    onChange={(e) => setWallHeight(Math.max(1, parseFloat(e.target.value) || 0))}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-sm text-slate-200 focus:outline-none focus:border-amber-500 font-mono"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <span className="text-[11px] text-slate-400">Number of Coats</span>
                  <div className="flex gap-2">
                    {[1, 2, 3].map((num) => (
                      <button
                        key={num}
                        onClick={() => setCoats(num)}
                        className={`flex-1 py-1.5 rounded border text-xs font-bold transition-all ${
                          coats === num 
                            ? "bg-amber-500/20 border-amber-500 text-amber-400" 
                            : "bg-slate-950 border-slate-800 text-slate-400 hover:text-white"
                        }`}
                      >
                        {num} Coat{num > 1 ? "s" : ""}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-5 flex flex-col justify-between">
              <div className="flex flex-col gap-4">
                <h4 className="text-xs uppercase tracking-wider text-slate-400 font-bold">Estimated Paint Required</h4>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-slate-900 border border-slate-800 p-3.5 rounded-lg col-span-2">
                    <span className="text-[10px] text-slate-400 uppercase">Estimated Paint Surface Area</span>
                    <p className="text-lg font-mono text-white font-bold">{wallArea} Square Feet</p>
                  </div>
                  <div className="bg-slate-900 border border-slate-800 p-3.5 rounded-lg">
                    <span className="text-[10px] text-slate-400 uppercase">Finishing Paint</span>
                    <p className="text-lg font-mono text-amber-500 font-bold">{paintLiters} Liters</p>
                  </div>
                  <div className="bg-slate-900 border border-slate-800 p-3.5 rounded-lg">
                    <span className="text-[10px] text-slate-400 uppercase">Undercoat Primer</span>
                    <p className="text-lg font-mono text-amber-500 font-bold">{primerLiters} Liters</p>
                  </div>
                </div>
              </div>
              <p className="text-[10px] text-slate-500 mt-4 leading-normal">
                💡 Asian Paints Royale Luxury Acrylic Emulsions are in stock in over 2000 customized color tints. Call support for a free painter inspection.
              </p>
            </div>
          </div>
        )}

        {/* PLUMBING TAB */}
        {activeTab === "plumbing" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="flex flex-col gap-4">
              <h4 className="text-sm font-bold text-white flex items-center gap-2">Appliances Fitting Inventory</h4>
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between bg-slate-950 border border-slate-800 rounded-lg p-2.5">
                  <span className="text-xs text-slate-300">Showers & Overhead sprays</span>
                  <div className="flex items-center gap-2">
                    <button onClick={() => setShowers(Math.max(0, showers - 1))} className="w-7 h-7 bg-slate-900 text-white rounded border border-slate-800 hover:border-slate-600">-</button>
                    <span className="font-mono text-sm text-white w-6 text-center">{showers}</span>
                    <button onClick={() => setShowers(showers + 1)} className="w-7 h-7 bg-slate-900 text-white rounded border border-slate-800 hover:border-slate-600">+</button>
                  </div>
                </div>
                <div className="flex items-center justify-between bg-slate-950 border border-slate-800 rounded-lg p-2.5">
                  <span className="text-xs text-slate-300">Water taps & Basin mixers</span>
                  <div className="flex items-center gap-2">
                    <button onClick={() => setTaps(Math.max(0, taps - 1))} className="w-7 h-7 bg-slate-900 text-white rounded border border-slate-800 hover:border-slate-600">-</button>
                    <span className="font-mono text-sm text-white w-6 text-center">{taps}</span>
                    <button onClick={() => setTaps(taps + 1)} className="w-7 h-7 bg-slate-900 text-white rounded border border-slate-800 hover:border-slate-600">+</button>
                  </div>
                </div>
                <div className="flex items-center justify-between bg-slate-950 border border-slate-800 rounded-lg p-2.5">
                  <span className="text-xs text-slate-300">Western Toilets & Flush Valves</span>
                  <div className="flex items-center gap-2">
                    <button onClick={() => setToilets(Math.max(0, toilets - 1))} className="w-7 h-7 bg-slate-900 text-white rounded border border-slate-800 hover:border-slate-600">-</button>
                    <span className="font-mono text-sm text-white w-6 text-center">{toilets}</span>
                    <button onClick={() => setToilets(toilets + 1)} className="w-7 h-7 bg-slate-900 text-white rounded border border-slate-800 hover:border-slate-600">+</button>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-5 flex flex-col justify-between">
              <div className="flex flex-col gap-4">
                <h4 className="text-xs uppercase tracking-wider text-slate-400 font-bold">Recommended Pipe & Fittings</h4>
                <div className="flex flex-col gap-3">
                  <div className="bg-slate-900 border border-slate-800 p-3.5 rounded-lg">
                    <span className="text-[10px] text-slate-400 uppercase">Estimated Water Demand</span>
                    <p className="text-lg font-mono text-white font-bold">{flowGpm.toFixed(1)} GPM (Gallons/Min)</p>
                  </div>
                  <div className="bg-slate-900 border border-slate-800 p-3.5 rounded-lg">
                    <span className="text-[10px] text-slate-400 uppercase">Recommended Main Line Pipe Diameter</span>
                    <p className="text-sm font-bold text-amber-500 mt-1">{recommendedPipe}</p>
                    <span className="text-[9px] text-slate-500">Allows zero pressure drop when multiple faucets open</span>
                  </div>
                </div>
              </div>
              <p className="text-[10px] text-slate-500 mt-4 leading-normal">
                💧 Astral and Supreme SDR-11 high-pressure pipes, elbows, tees, and Teflon seal tapes are fully stocked.
              </p>
            </div>
          </div>
        )}

        {/* ELECTRICAL TAB */}
        {activeTab === "electrical" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="flex flex-col gap-4">
              <h4 className="text-sm font-bold text-white flex items-center gap-2">Connected load inventory</h4>
              <div className="flex flex-col gap-2">
                {/* Lights */}
                <div className="flex justify-between items-center bg-slate-950 border border-slate-800 p-2 rounded-lg">
                  <span className="text-xs text-slate-300">LED Lights (12W each)</span>
                  <input
                    type="number"
                    value={lightsCount}
                    onChange={(e) => setLightsCount(Math.max(0, parseInt(e.target.value) || 0))}
                    className="w-16 bg-slate-900 border border-slate-800 text-center text-xs text-white py-1 rounded font-mono"
                  />
                </div>
                {/* Fans */}
                <div className="flex justify-between items-center bg-slate-950 border border-slate-800 p-2 rounded-lg">
                  <span className="text-xs text-slate-300">Ceiling Fans (75W each)</span>
                  <input
                    type="number"
                    value={fansCount}
                    onChange={(e) => setFansCount(Math.max(0, parseInt(e.target.value) || 0))}
                    className="w-16 bg-slate-900 border border-slate-800 text-center text-xs text-white py-1 rounded font-mono"
                  />
                </div>
                {/* AC */}
                <div className="flex justify-between items-center bg-slate-950 border border-slate-800 p-2 rounded-lg">
                  <span className="text-xs text-slate-300">Heavy AC Units (1.5 Ton, 1800W)</span>
                  <input
                    type="number"
                    value={acCount}
                    onChange={(e) => setAcCount(Math.max(0, parseInt(e.target.value) || 0))}
                    className="w-16 bg-slate-900 border border-slate-800 text-center text-xs text-white py-1 rounded font-mono"
                  />
                </div>
                {/* Heavy Drills */}
                <div className="flex justify-between items-center bg-slate-950 border border-slate-800 p-2 rounded-lg">
                  <span className="text-xs text-slate-300">Power Tools / Heavy Drill (1000W)</span>
                  <input
                    type="number"
                    value={drillCount}
                    onChange={(e) => setDrillCount(Math.max(0, parseInt(e.target.value) || 0))}
                    className="w-16 bg-slate-900 border border-slate-800 text-center text-xs text-white py-1 rounded font-mono"
                  />
                </div>
              </div>
            </div>

            <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-5 flex flex-col justify-between">
              <div className="flex flex-col gap-4">
                <h4 className="text-xs uppercase tracking-wider text-slate-400 font-bold">Recommended Safety Gear</h4>
                <div className="flex flex-col gap-3">
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-slate-900 border border-slate-800 p-3 rounded-lg">
                      <span className="text-[10px] text-slate-400 uppercase">Estimated Watts</span>
                      <p className="text-base font-mono text-white font-bold">{totalWatts} W</p>
                    </div>
                    <div className="bg-slate-900 border border-slate-800 p-3 rounded-lg">
                      <span className="text-[10px] text-slate-400 uppercase">Estimated Amps</span>
                      <p className="text-base font-mono text-white font-bold">{currentAmps} A</p>
                    </div>
                  </div>
                  <div className="bg-slate-900 border border-slate-800 p-3 rounded-lg">
                    <span className="text-[10px] text-slate-400 uppercase">Recommended MCB circuit breaker</span>
                    <p className="text-xs font-bold text-amber-500 mt-0.5">{recommendedBreaker}</p>
                  </div>
                  <div className="bg-slate-900 border border-slate-800 p-3 rounded-lg">
                    <span className="text-[10px] text-slate-400 uppercase">Recommended Wire Gauge (Standard)</span>
                    <p className="text-xs font-bold text-amber-500 mt-0.5">{wireSize}</p>
                  </div>
                </div>
              </div>
              <p className="text-[10px] text-slate-500 mt-3 leading-normal">
                ⚡ Havells and Polycab double-insulated fireproof copper cables and modular switchboards are available with professional electrician installation.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
