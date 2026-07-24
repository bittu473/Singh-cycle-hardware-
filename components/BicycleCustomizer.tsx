"use client";

import React, { useState } from "react";
import { useStore } from "@/hooks/use-store";
import { motion } from "motion/react";
import { Paintbrush, Settings, ShoppingCart, Award, Hammer, Bike, Check, Coins } from "lucide-react";

const FRAME_COLORS = [
  { name: "Cyber Matte Black", hex: "#111827", text: "text-slate-400" },
  { name: "Monarch Luxury Gold", hex: "#d97706", text: "text-amber-500" },
  { name: "Liquid Platinum Silver", hex: "#94a3b8", text: "text-slate-300" },
  { name: "Apex Racing Red", hex: "#dc2626", text: "text-red-500" },
  { name: "Toxic Stealth Green", hex: "#16a34a", text: "text-green-500" },
];

const WHEEL_SIZES = [
  { value: "26T", label: "26T Sport (Ages 10-14, Height 140-160cm)", priceDelta: 0 },
  { value: "27.5T", label: "27.5T Hybrid (Commuter, Height 155-180cm)", priceDelta: 1500 },
  { value: "29T", label: "29T Overlord (Off-road, Height 170-195cm)", priceDelta: 3000 },
];

const GEAR_SYSTEMS = [
  { value: "Single Speed", label: "Single-Speed (Zero maintenance)", priceDelta: 0 },
  { value: "7-Speed Shimano Tourney", label: "7-Speed Shimano Tourney (Urban commuter)", priceDelta: 4500 },
  { value: "21-Speed Shimano Pro", label: "21-Speed Shimano Pro (All-terrain climbing)", priceDelta: 8000 },
  { value: "9-Speed Shimano Altus", label: "9-Speed Shimano Altus (Premium smooth indexing)", priceDelta: 6000 },
];

const SUSPENSIONS = [
  { value: "Rigid Aero Fork", label: "Rigid Lightweight Carbon (Speed & commuter)", priceDelta: 0 },
  { value: "Front Hydraulic Lockout", label: "Front Hydraulic Air Lockout (Shock absorb)", priceDelta: 3500 },
  { value: "Dual RockShox Active", label: "Dual Active Air RockShox (Extreme MTB)", priceDelta: 7000 },
];

const OPTIONAL_ACCESSORIES = [
  { name: "Singh Heavy Chain Lock", desc: "Hardened steel combo lock", price: 999 },
  { name: "Dual-Laser Safety LED Lights", desc: "Front & rear projection lights", price: 1200 },
  { name: "Holographic Wireless Speedometer", desc: "Speed & calorie tracker HUD", price: 1800 },
  { name: "Ultra-lightweight Carbon Bottle Cage", desc: "Weighs only 18 grams", price: 850 },
];

export default function BicycleCustomizer() {
  const { customBike, updateCustomBike, addToCart } = useStore();
  const [successMsg, setSuccessMsg] = useState<boolean>(false);

  const toggleAccessory = (accName: string) => {
    const isSelected = customBike.accessories.includes(accName);
    const nextAccs = isSelected 
      ? customBike.accessories.filter(a => a !== accName)
      : [...customBike.accessories, accName];
    updateCustomBike({ accessories: nextAccs });
  };

  const handleAddToCart = () => {
    // We construct a custom Product item representing this bike build
    const customProduct = {
      id: "custom-bike-" + Date.now(),
      name: `Custom assembled Apex Superbike (${customBike.wheelSize})`,
      category: "bicycles" as const,
      subCategory: "Premium Cycles",
      price: customBike.totalPrice,
      mrp: customBike.totalPrice + 12000,
      rating: 5.0,
      reviewsCount: 1,
      image: "https://picsum.photos/seed/custombike/800/600",
      description: `Bespoke assembled cycle. Color: ${FRAME_COLORS.find(c=>c.hex === customBike.frameColor)?.name}. Gears: ${customBike.gearSystem}. Suspension: ${customBike.suspension}. Wheel Size: ${customBike.wheelSize}. Bundle accessories: ${customBike.accessories.join(', ') || 'None'}. Hand-tuned by Singh expert master-mechanics.`,
      stockStatus: "in_stock" as const,
      deliveryTime: "3-4 Days",
      features: [
        `Custom dynamic Frame color: ${FRAME_COLORS.find(c=>c.hex === customBike.frameColor)?.name}`,
        `Gear Train setup: ${customBike.gearSystem}`,
        `Active Suspension Fork: ${customBike.suspension}`,
        `Custom accessories bundle: ${customBike.accessories.length} premium items attached`
      ],
      specifications: {
        "Frame Color": FRAME_COLORS.find(c=>c.hex === customBike.frameColor)?.name || "Matte Black",
        "Wheel Size": customBike.wheelSize,
        "Gear System": customBike.gearSystem,
        "Suspension": customBike.suspension,
        "Accessories Attached": customBike.accessories,
        "Assembly Status": "Fully Assembled & Hand Tuned",
        "Estimated Ship Date": "Ships within 48 hours"
      },
      reviews: []
    };

    addToCart(customProduct, 1);
    setSuccessMsg(true);
    setTimeout(() => setSuccessMsg(false), 4000);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 w-full">
      {/* Visual Live Projection Canvas */}
      <div className="lg:col-span-7 flex flex-col justify-between items-center bg-[#0d111c] border border-amber-500/15 rounded-2xl p-6 relative overflow-hidden min-h-[400px]">
        {/* Abstract metallic grid backdrop */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(245,158,11,0.06),transparent_70%)] pointer-events-none" />
        <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-amber-500/30 to-transparent" />

        <div className="w-full flex justify-between items-center z-10">
          <div>
            <span className="text-[10px] tracking-[0.25em] font-futuristic text-amber-500 block uppercase">Cyber Builder Labs</span>
            <h3 className="font-display text-white font-bold text-lg flex items-center gap-2">
              BUILD-YOUR-OWN-APEX <Bike className="w-5 h-5 text-amber-500" />
            </h3>
          </div>
          <div className="px-3 py-1 bg-amber-500/10 border border-amber-500/20 rounded-full text-xs text-amber-400 font-bold flex items-center gap-1">
            <Award className="w-3.5 h-3.5" /> High-Spec Build
          </div>
        </div>

        {/* Live Vector color changing bicycle visual representation */}
        <div className="relative w-full flex-1 flex items-center justify-center py-6 select-none">
          <div className="absolute bottom-4 w-[75%] h-6 bg-black/40 blur-lg rounded-full" />
          
          <svg viewBox="0 0 800 500" className="w-full max-h-[300px] drop-shadow-[0_10px_35px_rgba(0,0,0,0.7)]">
            {/* Wheels (Size changing slightly based on selection) */}
            <circle 
              cx={600} cy={300} 
              r={customBike.wheelSize === "29T" ? 104 : customBike.wheelSize === "27.5T" ? 96 : 88} 
              fill="none" 
              stroke="#475569" 
              strokeWidth={8} 
              strokeDasharray="2 6" 
            />
            <circle cx={600} cy={300} r={customBike.wheelSize === "29T" ? 112 : customBike.wheelSize === "27.5T" ? 104 : 96} fill="none" stroke="#f59e0b" strokeWidth={1} strokeOpacity={0.3} />
            <circle cx={600} cy={300} r={10} fill="#000" />

            <circle 
              cx={200} cy={300} 
              r={customBike.wheelSize === "29T" ? 104 : customBike.wheelSize === "27.5T" ? 96 : 88} 
              fill="none" 
              stroke="#475569" 
              strokeWidth={8} 
              strokeDasharray="2 6" 
            />
            <circle cx={200} cy={300} r={customBike.wheelSize === "29T" ? 112 : customBike.wheelSize === "27.5T" ? 104 : 96} fill="none" stroke="#f59e0b" strokeWidth={1} strokeOpacity={0.3} />
            <circle cx={200} cy={300} r={10} fill="#000" />

            {/* Custom color-changing active Frame */}
            <path 
              d="M200,300 L380,180 L500,300 L200,300 M380,180 L350,300 L200,300" 
              fill="none" 
              stroke={customBike.frameColor} 
              strokeWidth={16} 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              className="transition-colors duration-500 drop-shadow-[0_0_8px_rgba(255,255,255,0.1)]"
            />

            {/* Forks (Fork Changes based on Active Suspension selection) */}
            <path 
              d={customBike.suspension.includes("Dual") ? "M500,300 L580,140 L540,100 M580,140 L600,300" : "M500,300 L580,140 L540,100 M580,140 L600,300"} 
              fill="none" 
              stroke="#64748b" 
              strokeWidth={customBike.suspension.includes("Rigid") ? 8 : 12} 
              strokeLinecap="round" 
            />
            {customBike.suspension.includes("Lockout") && (
              <circle cx={540} cy={220} r={8} fill="#f59e0b" />
            )}
            {customBike.suspension.includes("Dual") && (
              <g>
                <circle cx={540} cy={220} r={8} fill="#ef4444" />
                <rect x={180} y={220} width={12} height={20} rx={2} fill="#ef4444" />
              </g>
            )}

            <path d="M540,100 L590,95" fill="none" stroke="#0f172a" strokeWidth={6} strokeLinecap="round" />

            {/* Accessories indicator dots */}
            {customBike.accessories.includes("Dual-Laser Safety LED Lights") && (
              <g>
                <circle cx={590} cy={95} r={7} fill="#ef4444" className="animate-ping" />
                <circle cx={590} cy={95} r={5} fill="#ef4444" />
              </g>
            )}
            {customBike.accessories.includes("Singh Heavy Chain Lock") && (
              <path d="M350,200 Q320,230 350,260" fill="none" stroke="#f59e0b" strokeWidth={6} strokeDasharray="2 2" />
            )}

            {/* Chain gear */}
            <circle cx={350} cy={300} r={18} fill="none" stroke="#f59e0b" strokeWidth={2} />
            <path d="M200,300 L350,300" fill="none" stroke="#cbd5e1" strokeWidth={2} />
          </svg>
        </div>

        {/* Real-time Summary Bar */}
        <div className="w-full bg-slate-950/80 border border-slate-800 rounded-xl p-4 flex flex-wrap gap-4 justify-between items-center z-10">
          <div className="flex flex-col">
            <span className="text-[10px] uppercase tracking-wider text-slate-400">Total Build Price</span>
            <span className="text-xl font-mono text-amber-500 font-extrabold flex items-center">
              ₹{customBike.totalPrice.toLocaleString()}
            </span>
          </div>
          <div className="flex flex-wrap gap-1.5 max-w-xs">
            <span className="text-[10px] px-2.5 py-0.5 bg-slate-900 border border-slate-800 rounded-full text-slate-300">
              {customBike.wheelSize}
            </span>
            <span className="text-[10px] px-2.5 py-0.5 bg-slate-900 border border-slate-800 rounded-full text-slate-300">
              {customBike.gearSystem.split(" ")[0]}
            </span>
            <span className="text-[10px] px-2.5 py-0.5 bg-slate-900 border border-slate-800 rounded-full text-slate-300">
              {customBike.suspension.split(" ")[0]}
            </span>
          </div>
        </div>
      </div>

      {/* Custom Options Panel */}
      <div className="lg:col-span-5 flex flex-col gap-6">
        {/* Color Palette Option */}
        <div className="bg-[#0b0e17] border border-slate-800 rounded-xl p-5 flex flex-col gap-3">
          <h4 className="font-display text-sm text-white font-bold flex items-center gap-2">
            <Paintbrush className="w-4 h-4 text-amber-500" /> 1. Select Frame finish
          </h4>
          <div className="flex flex-wrap gap-3">
            {FRAME_COLORS.map((color) => {
              const isActive = customBike.frameColor === color.hex;
              return (
                <button
                  key={color.name}
                  onClick={() => updateCustomBike({ frameColor: color.hex })}
                  className={`relative w-10 h-10 rounded-full border-2 transition-all flex items-center justify-center ${
                    isActive ? "border-amber-500 scale-110 shadow-lg shadow-amber-500/10" : "border-slate-800 hover:border-slate-600 scale-100"
                  }`}
                  style={{ backgroundColor: color.hex }}
                  title={color.name}
                >
                  {isActive && <Check className="w-5 h-5 text-white drop-shadow-md" />}
                </button>
              );
            })}
          </div>
          <span className="text-xs text-slate-400 font-mono italic">
            Active: {FRAME_COLORS.find(c => c.hex === customBike.frameColor)?.name}
          </span>
        </div>

        {/* Technical Specs Option */}
        <div className="bg-[#0b0e17] border border-slate-800 rounded-xl p-5 flex flex-col gap-4">
          <h4 className="font-display text-sm text-white font-bold flex items-center gap-2">
            <Settings className="w-4 h-4 text-amber-500" /> 2. Tech Specifications
          </h4>

          {/* Wheels */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] uppercase text-slate-400 font-bold">Wheel Size</label>
            <div className="grid grid-cols-1 gap-2">
              {WHEEL_SIZES.map((item) => (
                <button
                  key={item.value}
                  onClick={() => updateCustomBike({ wheelSize: item.value })}
                  className={`px-4 py-2.5 rounded-lg border text-left text-xs transition-colors flex justify-between items-center ${
                    customBike.wheelSize === item.value
                      ? "bg-amber-500/10 border-amber-500/50 text-white font-bold"
                      : "bg-slate-900/50 border-slate-800 hover:border-slate-700 text-slate-300"
                  }`}
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-amber-500">
                    {item.priceDelta > 0 ? `+₹${item.priceDelta}` : "Base"}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Gear System */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] uppercase text-slate-400 font-bold">Gear train</label>
            <select
              value={customBike.gearSystem}
              onChange={(e) => updateCustomBike({ gearSystem: e.target.value })}
              className="w-full bg-slate-900/80 border border-slate-800 rounded-lg p-2.5 text-xs text-slate-300 focus:outline-none focus:border-amber-500"
            >
              {GEAR_SYSTEMS.map((item) => (
                <option key={item.value} value={item.value}>
                  {item.label} {item.priceDelta > 0 ? `(+₹${item.priceDelta})` : ""}
                </option>
              ))}
            </select>
          </div>

          {/* Suspension Fork */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] uppercase text-slate-400 font-bold">Suspension fork</label>
            <select
              value={customBike.suspension}
              onChange={(e) => updateCustomBike({ suspension: e.target.value })}
              className="w-full bg-slate-900/80 border border-slate-800 rounded-lg p-2.5 text-xs text-slate-300 focus:outline-none focus:border-amber-500"
            >
              {SUSPENSIONS.map((item) => (
                <option key={item.value} value={item.value}>
                  {item.label} {item.priceDelta > 0 ? `(+₹${item.priceDelta})` : ""}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Accessories Option */}
        <div className="bg-[#0b0e17] border border-slate-800 rounded-xl p-5 flex flex-col gap-3">
          <h4 className="font-display text-sm text-white font-bold flex items-center gap-2">
            <Hammer className="w-4 h-4 text-amber-500" /> 3. Bundle Premium Accessories
          </h4>
          <div className="grid grid-cols-1 gap-2">
            {OPTIONAL_ACCESSORIES.map((item) => {
              const isSelected = customBike.accessories.includes(item.name);
              return (
                <button
                  key={item.name}
                  onClick={() => toggleAccessory(item.name)}
                  className={`p-3 rounded-lg border text-left text-xs transition-all flex items-center justify-between ${
                    isSelected
                      ? "bg-amber-500/10 border-amber-500/50 text-white font-bold scale-[1.01]"
                      : "bg-slate-900/40 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200"
                  }`}
                >
                  <div className="flex flex-col">
                    <span>{item.name}</span>
                    <span className="text-[10px] text-slate-500 font-normal">{item.desc}</span>
                  </div>
                  <span className="font-mono text-amber-500">+₹{item.price}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Action Button */}
        <div className="flex flex-col gap-3">
          <button
            onClick={handleAddToCart}
            className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 font-bold py-3.5 px-6 rounded-xl transition-all duration-300 flex items-center justify-center gap-2.5 shadow-lg shadow-amber-500/15"
          >
            <ShoppingCart className="w-5 h-5 fill-slate-950" /> Add Custom Superbike to Cart
          </button>
          
          {successMsg && (
            <motion.p 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center text-xs text-green-400 font-bold"
            >
              ✓ Your customized bike configuration was compiled & added to your cart successfully!
            </motion.p>
          )}
        </div>
      </div>
    </div>
  );
}
