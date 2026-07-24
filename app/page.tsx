"use client";

import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useStore, Address, Order } from "@/hooks/use-store";
import { CATEGORIES, BICYCLE_SUBCATEGORIES, HARDWARE_SUBCATEGORIES, GROCERY_SUBCATEGORIES, Product } from "@/lib/catalog";

// Icons
import { 
  Bike, Hammer, ShoppingBag, Search, User, ShoppingCart, MapPin, Sparkles, 
  Menu, Plus, Minus, Trash2, Clock, CreditCard, Calendar, Wrench, Phone, 
  Map, Settings, Coins, LogOut, Filter, SlidersHorizontal, History, 
  Heart, Share2, FileText, ChevronRight, Star, Volume2, QrCode, 
  Package, Truck, CheckCircle2, Building2, Eye, Shield, Award, HelpCircle, Mic
} from "lucide-react";

// Components
import Interactive3DViewer from "@/components/Interactive3DViewer";
import BicycleCustomizer from "@/components/BicycleCustomizer";
import HardwareCalculators from "@/components/HardwareCalculators";
import AIChatAssistant from "@/components/AIChatAssistant";

type ViewMode = "home" | "catalog" | "product-detail" | "custom-bike" | "calculators" | "bookings" | "wallet" | "orders" | "profile" | "checkout";

export default function SuperApp() {
  const {
    products, cart, addToCart, removeFromCart, updateCartQuantity, clearCart,
    appliedCoupon, applyCoupon, removeCoupon, pincode, isPincodeVerified, verifyPincode,
    deliverySlot, setDeliverySlot, user, userData, loginUser, registerUser, logoutUser,
    addresses, addAddress, deleteAddress, setDefaultAddress, orders, placeOrder, reorder,
    cancelOrder, serviceBookings, bookService, notifications, markNotificationsAsRead
  } = useStore();

  // Navigation State
  const [currentView, setCurrentView] = useState<ViewMode>("home");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedSubCategory, setSelectedSubCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [voiceSearchActive, setVoiceSearchActive] = useState<boolean>(false);
  const [barcodeScanActive, setBarcodeScanActive] = useState<boolean>(false);

  // Filter UI States
  const [priceRange, setPriceRange] = useState<number>(100000);
  const [sortBy, setSortBy] = useState<string>("popular");

  // Cart & Drawer States
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState<boolean>(false);
  
  // Auth Modal States
  const [authModalOpen, setAuthModalOpen] = useState<boolean>(false);
  const [authTab, setAuthTab] = useState<"login" | "register">("login");
  const [emailInput, setEmailInput] = useState<string>("");
  const [passInput, setPassInput] = useState<string>("");
  const [nameInput, setNameInput] = useState<string>("");
  const [phoneInput, setPhoneInput] = useState<string>("");
  const [authError, setAuthError] = useState<string>("");

  // Booking Form States
  const [bookingType, setBookingType] = useState<"Bicycle Service" | "Repair" | "Hardware Installation">("Bicycle Service");
  const [bookingSubType, setBookingSubType] = useState<string>("Standard Overhaul tuning");
  const [bookingDate, setBookingDate] = useState<string>("2026-07-25");
  const [bookingSlot, setBookingSlot] = useState<string>("10:00 AM - 12:00 PM");
  const [bookingNotes, setBookingNotes] = useState<string>("");

  // Checkout Form States
  const [checkoutAddressId, setCheckoutAddressId] = useState<string>("addr-1");
  const [checkoutDeliveryOption, setCheckoutDeliveryOption] = useState<string>("Express Delivery (10 min)");
  const [checkoutPaymentMethod, setCheckoutPaymentMethod] = useState<string>("UPI / GPay / PhonePe");
  const [isPlacingOrder, setIsPlacingOrder] = useState<boolean>(false);
  const [pincodeCheckInput, setPincodeCheckInput] = useState<string>("");
  const [pincodeAlert, setPincodeAlert] = useState<string>("");

  // Product page variables
  const [selectedSize, setSelectedSize] = useState<string>("");
  const [selectedColor, setSelectedColor] = useState<string>("");

  // Wallet Top-up Mock
  const [topupAmount, setTopupAmount] = useState<number>(1000);

  // Address Dialog
  const [addressModalOpen, setAddressModalOpen] = useState<boolean>(false);
  const [addrType, setAddrType] = useState<"Home" | "Work" | "Other">("Home");
  const [addrName, setAddrName] = useState<string>("");
  const [addrPhone, setAddrPhone] = useState<string>("");
  const [addrLine1, setAddrLine1] = useState<string>("");
  const [addrLine2, setAddrLine2] = useState<string>("");
  const [addrLandmark, setAddrLandmark] = useState<string>("");
  const [addrPin, setAddrPin] = useState<string>("110001");

  // Voice Search mock
  const triggerVoiceSearch = () => {
    setVoiceSearchActive(true);
    setTimeout(() => {
      setSearchQuery("Electric cycles");
      setVoiceSearchActive(false);
      setCurrentView("catalog");
      setSelectedCategory("bicycles");
    }, 2000);
  };

  // Barcode Scan mock
  const triggerBarcodeScan = () => {
    setBarcodeScanActive(true);
    setTimeout(() => {
      setBarcodeScanActive(false);
      const drill = products.find(p => p.id === "hard-drill-20v");
      if (drill) {
        setSelectedProduct(drill);
        setCurrentView("product-detail");
      }
    }, 2000);
  };

  // Pincode Availability Form handler
  const handlePincodeCheck = (e: React.FormEvent) => {
    e.preventDefault();
    if (verifyPincode(pincodeCheckInput)) {
      setPincodeAlert("✓ Deliverable in 10-mins!");
    } else {
      setPincodeAlert("✕ Delivery takes 1-2 Days standard.");
    }
  };

  // Auth Submit
  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");
    try {
      if (authTab === "login") {
        await loginUser(emailInput, passInput);
      } else {
        await registerUser(emailInput, passInput, nameInput, phoneInput);
      }
      setAuthModalOpen(false);
    } catch (err: any) {
      setAuthError(err.message || "Authentication failed. Try again.");
    }
  };

  // Add address
  const handleAddAddress = (e: React.FormEvent) => {
    e.preventDefault();
    addAddress({
      type: addrType,
      fullName: addrName,
      phone: addrPhone,
      pincode: addrPin,
      addressLine1: addrLine1,
      addressLine2: addrLine2,
      landmark: addrLandmark,
      city: "New Delhi",
      state: "Delhi",
      isDefault: addresses.length === 0,
    });
    setAddressModalOpen(false);
    // Reset fields
    setAddrName("");
    setAddrPhone("");
    setAddrLine1("");
    setAddrLine2("");
    setAddrLandmark("");
  };

  // Cart operations
  const subtotal = useMemo(() => {
    return cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  }, [cart]);

  const discount = useMemo(() => {
    if (appliedCoupon === "SINGH10") return subtotal * 0.1;
    if (appliedCoupon === "PROHARDWARE") return subtotal * 0.15;
    if (appliedCoupon === "FESTIVE35") return subtotal * 0.35;
    return 0;
  }, [appliedCoupon, subtotal]);

  const gstTax = subtotal * 0.18;
  const deliveryFee = subtotal > 1500 ? 0 : 150;
  const grandTotal = subtotal - discount + gstTax + deliveryFee;

  // Filtered Products List
  const filteredProducts = useMemo(() => {
    return products.filter(p => {
      const matchSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.subCategory.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchCat = selectedCategory === "all" || p.category === selectedCategory;
      const matchSubCat = selectedSubCategory === "all" || p.subCategory === selectedSubCategory;
      const matchPrice = p.price <= priceRange;

      return matchSearch && matchCat && matchSubCat && matchPrice;
    }).sort((a, b) => {
      if (sortBy === "price-low") return a.price - b.price;
      if (sortBy === "price-high") return b.price - a.price;
      if (sortBy === "rating") return b.rating - a.rating;
      return b.reviewsCount - a.reviewsCount; // popular
    });
  }, [products, searchQuery, selectedCategory, selectedSubCategory, priceRange, sortBy]);

  // Flash sales
  const flashSaleProducts = products.filter(p => p.flashSale || p.price < p.mrp * 0.7);

  return (
    <div className="min-h-screen bg-[#07090e] text-slate-100 flex flex-col relative overflow-x-hidden font-sans">
      
      {/* 1. LUXURY ANIMATED BRAND HEADER */}
      <header className="sticky top-0 z-40 bg-slate-950/80 backdrop-blur-md border-b border-amber-500/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo area */}
            <div 
              onClick={() => setCurrentView("home")}
              className="flex items-center gap-3 cursor-pointer group"
            >
              <div className="relative w-12 h-12 bg-gradient-to-br from-amber-500 via-amber-600 to-amber-700 rounded-xl flex items-center justify-center text-slate-950 font-bold shadow-lg shadow-amber-500/10 group-hover:rotate-6 transition-transform">
                <Bike className="w-6 h-6 fill-slate-950 absolute -top-1 -right-1 stroke-2 text-slate-950 animate-bounce" />
                <Hammer className="w-5 h-5 absolute bottom-1.5 left-1.5" />
              </div>
              <div className="flex flex-col">
                <h1 className="text-sm font-futuristic font-extrabold tracking-[0.2em] text-white leading-none">
                  SINGH
                </h1>
                <span className="text-[10px] font-display font-bold text-amber-500 tracking-widest mt-1">
                  CYCLE & HARDWARE
                </span>
              </div>
            </div>

            {/* Quick Location verification Check & Delivery info */}
            <div className="hidden md:flex items-center gap-2 bg-slate-900/50 border border-slate-800 rounded-full px-4 py-2 text-xs">
              <MapPin className="w-4 h-4 text-amber-500 animate-pulse" />
              <div className="flex flex-col text-left">
                <span className="text-[10px] text-slate-500 uppercase font-bold leading-none">Delivering to</span>
                <span className="text-slate-200 font-semibold mt-0.5 font-mono">{pincode}</span>
              </div>
              <span className="h-5 w-[1px] bg-slate-800 mx-2" />
              <div className="flex flex-col text-left">
                <span className="text-[10px] text-slate-500 uppercase font-bold leading-none">Express Slot</span>
                <span className="text-amber-500 font-bold mt-0.5">{deliverySlot}</span>
              </div>
            </div>

            {/* Main navigation links */}
            <nav className="hidden lg:flex items-center gap-6">
              <button 
                onClick={() => { setCurrentView("catalog"); setSelectedCategory("all"); }}
                className={`text-xs uppercase font-bold tracking-wider hover:text-amber-500 transition-colors ${currentView === "catalog" ? "text-amber-500" : "text-slate-400"}`}
              >
                Store Explorer
              </button>
              <button 
                onClick={() => setCurrentView("custom-bike")}
                className={`text-xs uppercase font-bold tracking-wider hover:text-amber-500 transition-colors ${currentView === "custom-bike" ? "text-amber-500" : "text-slate-400"}`}
              >
                Custom Bike Assembly
              </button>
              <button 
                onClick={() => setCurrentView("calculators")}
                className={`text-xs uppercase font-bold tracking-wider hover:text-amber-500 transition-colors ${currentView === "calculators" ? "text-amber-500" : "text-slate-400"}`}
              >
                Pro Estimators
              </button>
              <button 
                onClick={() => setCurrentView("bookings")}
                className={`text-xs uppercase font-bold tracking-wider hover:text-amber-500 transition-colors ${currentView === "bookings" ? "text-amber-500" : "text-slate-400"}`}
              >
                Book Repairs / Service
              </button>
            </nav>

            {/* Action Bar: Search, User Profile, Notifications, Cart */}
            <div className="flex items-center gap-3">
              {/* Notifications */}
              <button 
                onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
                className="p-2.5 bg-slate-900 border border-slate-800 rounded-xl hover:border-amber-500 text-slate-300 hover:text-white transition-all relative"
              >
                <Clock className="w-4 h-4" />
                {notifications.some(n => !n.read) && (
                  <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-amber-500 rounded-full animate-ping" />
                )}
              </button>

              {/* User Profile / Auth Toggle */}
              <button 
                onClick={() => {
                  if (user) {
                    setCurrentView("profile");
                  } else {
                    setAuthModalOpen(true);
                  }
                }}
                className="p-2.5 bg-slate-900 border border-slate-800 rounded-xl hover:border-amber-500 text-slate-300 hover:text-white transition-all flex items-center gap-2"
              >
                <User className="w-4 h-4" />
                <span className="hidden md:inline text-xs font-semibold">
                  {user ? (userData?.fullName.split(" ")[0] || "Singh Patron") : "Sign In"}
                </span>
              </button>

              {/* Shopping Cart button */}
              <button 
                onClick={() => setIsCartOpen(true)}
                className="p-2.5 bg-gradient-to-r from-amber-500 to-amber-600 border border-amber-400/20 rounded-xl text-slate-950 font-extrabold hover:brightness-110 transition-all flex items-center gap-2 relative shadow-md shadow-amber-500/10"
              >
                <ShoppingCart className="w-4 h-4 fill-slate-950" />
                <span className="hidden sm:inline text-xs">{cart.length} item{cart.length !== 1 ? "s" : ""}</span>
                {cart.length > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-red-500 text-white border-2 border-slate-950 rounded-full flex items-center justify-center text-[10px] font-bold">
                    {cart.reduce((s,i) => s + i.quantity, 0)}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Live notification alerts dropdown */}
      <AnimatePresence>
        {isNotificationsOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute top-24 right-4 md:right-32 w-80 bg-slate-950 border border-slate-800 rounded-xl shadow-2xl z-50 p-4"
          >
            <div className="flex justify-between items-center pb-2 border-b border-slate-900">
              <span className="text-xs font-bold text-white flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-amber-500" /> SYSTEM ALERTS
              </span>
              <button 
                onClick={() => {
                  markNotificationsAsRead();
                  setIsNotificationsOpen(false);
                }}
                className="text-[10px] text-amber-500 hover:underline"
              >
                Mark read
              </button>
            </div>
            <div className="flex flex-col gap-3 mt-3 max-h-60 overflow-y-auto pr-1">
              {notifications.map(n => (
                <div key={n.id} className="text-left text-xs bg-slate-900/50 p-2.5 rounded border border-slate-800">
                  <span className="text-[10px] text-slate-500 block font-mono">{n.time}</span>
                  <h5 className="font-bold text-slate-200 mt-0.5">{n.title}</h5>
                  <p className="text-slate-400 text-[11px] mt-0.5 leading-normal">{n.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2. MAIN HUB VIEWS PANEL */}
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        
        {/* VIEW 1: HOME PAGE */}
        {currentView === "home" && (
          <div className="flex flex-col gap-12">
            
            {/* Cinematic Futuristic Brand Hero Section */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-gradient-to-br from-[#0c0f1d] via-[#07090f] to-[#0a0d17] border border-amber-500/15 rounded-3xl p-6 md:p-10 relative overflow-hidden shadow-2xl">
              <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500/10 rounded-full blur-[100px] pointer-events-none" />
              
              <div className="lg:col-span-7 flex flex-col items-start text-left gap-5">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-500/10 border border-amber-500/20 rounded-full text-xs text-amber-400 font-bold animate-pulse">
                  <Sparkles className="w-3.5 h-3.5" /> Next-Gen Local Commerce
                </div>
                <h2 className="text-3xl md:text-5xl font-display font-extrabold text-white leading-tight">
                  THE FUTURISTIC <br />
                  <span className="metallic-gold-text">SINGH SHOWROOM & MARKETPLACE</span>
                </h2>
                <p className="text-slate-400 text-sm md:text-base max-w-xl leading-relaxed">
                  We have combined our legendary premium bicycle showroom, professional heavy-duty hardware warehouse, and a 10-minute grocery supermarket into one ultra-premium digital super hub. Hand-tuned, quality guaranteed, locally delivered.
                </p>

                {/* Instant voice / search bar */}
                <div className="w-full max-w-md flex flex-col gap-3 mt-2">
                  <div className="relative flex items-center bg-slate-950/90 border border-slate-800 rounded-xl p-1.5 focus-within:border-amber-500 transition-colors shadow-lg">
                    <Search className="w-5 h-5 text-slate-500 ml-3 flex-shrink-0" />
                    <input 
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search cycles, spanners, basmati rice..."
                      className="w-full bg-transparent text-sm text-slate-100 placeholder-slate-500 px-3 focus:outline-none"
                    />
                    <div className="flex items-center gap-1.5 flex-shrink-0">
                      <button 
                        onClick={triggerVoiceSearch}
                        className={`p-2 rounded-lg transition-colors ${voiceSearchActive ? "bg-red-500/20 text-red-400" : "hover:bg-slate-900 text-slate-400 hover:text-white"}`}
                        title="Voice Search"
                      >
                        <Mic className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={triggerBarcodeScan}
                        className={`p-2 rounded-lg transition-colors ${barcodeScanActive ? "bg-amber-500/20 text-amber-400" : "hover:bg-slate-900 text-slate-400 hover:text-white"}`}
                        title="Scan Barcode"
                      >
                        <QrCode className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => {
                          setCurrentView("catalog");
                        }}
                        className="bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs font-bold px-4 py-2 rounded-lg transition-all"
                      >
                        Explore
                      </button>
                    </div>
                  </div>
                  {voiceSearchActive && (
                    <span className="text-xs text-red-400 font-semibold animate-pulse">{"🎤 Listening for query ... \"Electric Cycles\""}</span>
                  )}
                  {barcodeScanActive && (
                    <span className="text-xs text-amber-400 font-semibold animate-pulse">📷 Scanning barcode matrix...</span>
                  )}
                </div>

                {/* Micro-indicators */}
                <div className="flex flex-wrap gap-4 mt-2">
                  <div className="flex items-center gap-1.5 text-xs text-slate-400">
                    <Clock className="w-4 h-4 text-amber-500" /> 10-Min Delivery Limit
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-slate-400">
                    <Award className="w-4 h-4 text-amber-500" /> Brand Warranties
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-slate-400">
                    <Wrench className="w-4 h-4 text-amber-500" /> Hand-Assembled Repairs
                  </div>
                </div>
              </div>

              {/* Home 3D interactive preview container */}
              <div className="lg:col-span-5 flex justify-center">
                <Interactive3DViewer />
              </div>
            </div>

            {/* Smart Category Carousel/Grid */}
            <div className="flex flex-col gap-4 text-left">
              <div className="flex justify-between items-end">
                <div>
                  <span className="text-[10px] tracking-[0.2em] font-futuristic text-amber-500 uppercase">Interactive Showroom</span>
                  <h3 className="font-display font-bold text-xl text-white">CHOOSE YOUR SHOWROOM</h3>
                </div>
                <button 
                  onClick={() => { setCurrentView("catalog"); setSelectedCategory("all"); }}
                  className="text-xs text-amber-500 hover:underline flex items-center gap-1"
                >
                  All Products <ChevronRight className="w-3 h-3" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {CATEGORIES.map((cat) => (
                  <div 
                    key={cat.id}
                    onClick={() => {
                      setSelectedCategory(cat.id);
                      setSelectedSubCategory("all");
                      setCurrentView("catalog");
                    }}
                    className="group relative bg-slate-950 border border-slate-800 hover:border-amber-500/50 rounded-2xl p-6 cursor-pointer overflow-hidden transition-all duration-300"
                  >
                    <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-amber-500/5 group-hover:bg-amber-500/10 rounded-full blur-xl transition-all" />
                    <div className="w-12 h-12 bg-slate-900 border border-slate-800 rounded-xl flex items-center justify-center text-amber-500 mb-4 transition-transform group-hover:scale-110">
                      {cat.id === "bicycles" ? <Bike className="w-6 h-6" /> : cat.id === "hardware" ? <Hammer className="w-6 h-6" /> : <ShoppingBag className="w-6 h-6" />}
                    </div>
                    <h4 className="font-display font-bold text-base text-white group-hover:text-amber-500 transition-colors">
                      {cat.name}
                    </h4>
                    <p className="text-slate-400 text-xs mt-1 leading-normal">
                      {cat.desc}
                    </p>
                    <div className="mt-4 flex items-center text-[10px] text-amber-500 font-bold uppercase tracking-wider gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      Enter Showroom <ChevronRight className="w-3.5 h-3.5" />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Premium 3D Featured / Flash Sale Showcase */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Flash sale panel */}
              <div className="lg:col-span-8 flex flex-col gap-6 text-left">
                <div className="flex justify-between items-end">
                  <div>
                    <span className="text-[10px] tracking-[0.2em] font-futuristic text-red-500 uppercase">Flash Deals</span>
                    <h3 className="font-display font-bold text-xl text-white">LIMITED COUNTDOWN OFFERS</h3>
                  </div>
                  <div className="flex items-center gap-1.5 bg-red-500/10 border border-red-500/20 text-red-400 font-mono text-xs font-bold px-3 py-1 rounded-full animate-pulse">
                    Ends in 02h : 14m : 45s
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {flashSaleProducts.map(p => (
                    <div 
                      key={p.id}
                      onClick={() => {
                        setSelectedProduct(p);
                        setCurrentView("product-detail");
                      }}
                      className="bg-[#0b0e17] border border-slate-800 hover:border-amber-500/40 rounded-xl overflow-hidden cursor-pointer group transition-all"
                    >
                      <div className="relative aspect-[4/3] bg-slate-950 overflow-hidden">
                        <img 
                          src={p.image} 
                          alt={p.name} 
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute top-3 left-3 px-2 py-0.5 bg-red-600 text-white font-mono text-[9px] font-bold uppercase rounded">
                          Save {Math.round((1 - p.price/p.mrp)*100)}%
                        </div>
                        <div className="absolute top-3 right-3 px-2 py-0.5 bg-slate-950/80 border border-slate-800 text-amber-500 font-mono text-[9px] font-bold rounded">
                          {p.deliveryTime === "10 mins" ? "⚡ 10 MINS" : "DELIVERED SAME DAY"}
                        </div>
                      </div>
                      <div className="p-4 flex flex-col gap-2">
                        <span className="text-[9px] uppercase tracking-wider text-slate-500 font-semibold">{p.subCategory}</span>
                        <h4 className="font-display text-sm text-white font-bold group-hover:text-amber-500 transition-colors truncate">
                          {p.name}
                        </h4>
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-mono text-amber-500 font-extrabold">₹{p.price.toLocaleString()}</span>
                          <span className="text-xs font-mono text-slate-500 line-through">₹{p.mrp.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between items-center pt-2 border-t border-slate-900 text-xs">
                          <span className="text-amber-500 flex items-center gap-0.5"><Star className="w-3.5 h-3.5 fill-current" /> {p.rating}</span>
                          <span className="text-slate-400 font-medium">{p.reviewsCount} Reviews</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* AI shopping advice prompt or fast booking access side column */}
              <div className="lg:col-span-4 flex flex-col gap-6 text-left">
                <div className="bg-[#0d111c] border border-amber-500/10 rounded-2xl p-5">
                  <span className="text-[10px] uppercase tracking-wider font-futuristic text-amber-500 block">AI Concierge Labs</span>
                  <h4 className="font-display font-bold text-white text-base mt-1">Smart Assembly Help</h4>
                  <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                    Need professional calculations or custom bicycle recommendations? Try asking our custom Singh AI Assistant or explore our specialized builder panels below.
                  </p>
                  <div className="flex flex-col gap-2 mt-4">
                    <button 
                      onClick={() => setCurrentView("custom-bike")}
                      className="w-full py-2.5 px-4 bg-slate-950 hover:bg-slate-900 border border-slate-800 hover:border-amber-500/50 text-xs font-bold text-white rounded-lg transition-all text-center flex items-center justify-center gap-2"
                    >
                      <Bike className="w-4 h-4 text-amber-500" /> Custom assembly builder
                    </button>
                    <button 
                      onClick={() => setCurrentView("calculators")}
                      className="w-full py-2.5 px-4 bg-slate-950 hover:bg-slate-900 border border-slate-800 hover:border-amber-500/50 text-xs font-bold text-white rounded-lg transition-all text-center flex items-center justify-center gap-2"
                    >
                      <Hammer className="w-4 h-4 text-amber-500" /> Pro Estimation Estimators
                    </button>
                  </div>
                </div>

                {/* Quick Delivery Pincode verification check */}
                <div className="bg-slate-950 border border-slate-800 rounded-2xl p-5">
                  <h4 className="font-display font-bold text-white text-sm flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-amber-500" /> Check Instant Delivery
                  </h4>
                  <p className="text-xs text-slate-400 mt-1.5">
                    Check if your colony or address is in our 10-minute grocery or hardware priority delivery pipeline.
                  </p>
                  <form onSubmit={handlePincodeCheck} className="flex gap-2 mt-4">
                    <input 
                      type="text" 
                      placeholder="Enter 6-digit Pincode" 
                      value={pincodeCheckInput}
                      onChange={(e) => setPincodeCheckInput(e.target.value)}
                      className="flex-1 bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500 font-mono"
                    />
                    <button 
                      type="submit"
                      className="px-4 py-2 bg-amber-500 text-slate-950 text-xs font-bold rounded-lg hover:bg-amber-600 transition-colors"
                    >
                      Verify
                    </button>
                  </form>
                  {pincodeAlert && (
                    <p className={`text-xs mt-2.5 font-bold ${pincodeAlert.includes("✓") ? "text-green-400" : "text-amber-500"}`}>{pincodeAlert}</p>
                  )}
                </div>
              </div>
            </div>

            {/* Dedicated Professional Showroom banner grids (MTB, Plumbing tools, Groceries subscription) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
              <div className="bg-gradient-to-r from-slate-950 to-[#0e1424] border border-slate-800 rounded-2xl p-6 flex flex-col justify-between min-h-[180px]">
                <div className="flex flex-col gap-1.5">
                  <span className="text-[9px] uppercase tracking-wider text-amber-500 font-bold">Showroom Premium</span>
                  <h4 className="font-display font-bold text-white text-lg">BIKE TEST RIDE & SERVICE CENTER</h4>
                  <p className="text-xs text-slate-400 leading-relaxed max-w-sm mt-1">
                    Book a physical test ride for our premium Apex E-Bikes or schedule a master gear-indexing tuneup service directly at your doorstep.
                  </p>
                </div>
                <button 
                  onClick={() => setCurrentView("bookings")}
                  className="self-start mt-4 px-4 py-2 bg-amber-500/10 hover:bg-amber-500 border border-amber-500/30 hover:border-transparent text-amber-400 hover:text-slate-950 text-xs font-bold rounded-lg transition-all"
                >
                  Schedule service appointment
                </button>
              </div>

              <div className="bg-gradient-to-r from-slate-950 to-[#0c1514] border border-slate-800 rounded-2xl p-6 flex flex-col justify-between min-h-[180px]">
                <div className="flex flex-col gap-1.5">
                  <span className="text-[9px] uppercase tracking-wider text-amber-500 font-bold">Supermarket Express</span>
                  <h4 className="font-display font-bold text-white text-lg">10-MINUTE DAILY STAPLES SUBSCRIPTION</h4>
                  <p className="text-xs text-slate-400 leading-relaxed max-w-sm mt-1">
                    Set up a stress-free daily subscription for Punjab fresh dairy, butter, eggs, bread, or long-grain basmati rice. Delivered every morning at 7:00 AM.
                  </p>
                </div>
                <button 
                  onClick={() => {
                    setSelectedCategory("grocery");
                    setCurrentView("catalog");
                  }}
                  className="self-start mt-4 px-4 py-2 bg-amber-500/10 hover:bg-amber-500 border border-amber-500/30 hover:border-transparent text-amber-400 hover:text-slate-950 text-xs font-bold rounded-lg transition-all"
                >
                  Configure subscription lists
                </button>
              </div>
            </div>

            {/* Best Sellers and New Arrivals Sections */}
            <div className="flex flex-col gap-6 text-left">
              <div>
                <span className="text-[10px] tracking-[0.2em] font-futuristic text-amber-500 uppercase">Top Catalog Pickups</span>
                <h3 className="font-display font-bold text-xl text-white">TRENDING IN STORE TODAY</h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
                {products.filter(p => p.isTrending || p.isBestSeller).slice(0, 4).map(p => (
                  <div 
                    key={p.id}
                    onClick={() => {
                      setSelectedProduct(p);
                      setCurrentView("product-detail");
                    }}
                    className="bg-[#0b0e17] border border-slate-800 hover:border-amber-500/30 rounded-xl overflow-hidden cursor-pointer group transition-all"
                  >
                    <div className="relative aspect-square bg-slate-950 overflow-hidden">
                      <img 
                        src={p.image} 
                        alt={p.name} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      {p.isBestSeller && (
                        <div className="absolute top-2.5 left-2.5 px-2 py-0.5 bg-amber-500 text-slate-950 font-mono text-[8px] font-bold uppercase rounded-full">
                          Best Seller
                        </div>
                      )}
                    </div>
                    <div className="p-3.5 flex flex-col gap-1.5">
                      <span className="text-[8px] uppercase tracking-wider text-slate-500 font-bold">{p.subCategory}</span>
                      <h4 className="font-display text-xs text-white font-bold group-hover:text-amber-500 transition-colors truncate">
                        {p.name}
                      </h4>
                      <div className="flex justify-between items-center mt-1">
                        <span className="text-sm font-mono text-amber-500 font-extrabold">₹{p.price.toLocaleString()}</span>
                        <span className="text-[10px] text-slate-400 flex items-center gap-0.5"><Star className="w-3 h-3 fill-current text-amber-500" /> {p.rating}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

        {/* VIEW 2: STORE CATALOG EXPLORER */}
        {currentView === "catalog" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Sidebar filter controls */}
            <div className="lg:col-span-3 bg-slate-950 border border-slate-800 rounded-2xl p-5 flex flex-col gap-6 text-left">
              <div className="flex justify-between items-center pb-3 border-b border-slate-900">
                <h4 className="font-display font-bold text-sm text-white flex items-center gap-2">
                  <Filter className="w-4 h-4 text-amber-500" /> FILTER CONTROLS
                </h4>
                <button 
                  onClick={() => {
                    setSelectedCategory("all");
                    setSelectedSubCategory("all");
                    setSearchQuery("");
                    setPriceRange(100000);
                  }}
                  className="text-[10px] text-amber-500 hover:underline"
                >
                  Reset All
                </button>
              </div>

              {/* Showrooms selector */}
              <div className="flex flex-col gap-2">
                <span className="text-[10px] uppercase tracking-wider text-slate-500 font-bold">Active Showroom</span>
                <div className="flex flex-col gap-1.5">
                  <button
                    onClick={() => { setSelectedCategory("all"); setSelectedSubCategory("all"); }}
                    className={`px-3 py-2 text-xs rounded-lg text-left transition-colors font-medium ${selectedCategory === "all" ? "bg-amber-500/10 border border-amber-500/30 text-white" : "text-slate-400 hover:text-white"}`}
                  >
                    All Showrooms
                  </button>
                  {CATEGORIES.map(cat => (
                    <button
                      key={cat.id}
                      onClick={() => { setSelectedCategory(cat.id); setSelectedSubCategory("all"); }}
                      className={`px-3 py-2 text-xs rounded-lg text-left transition-colors font-medium ${selectedCategory === cat.id ? "bg-amber-500/10 border border-amber-500/30 text-white" : "text-slate-400 hover:text-white"}`}
                    >
                      {cat.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Subcategories */}
              {selectedCategory !== "all" && (
                <div className="flex flex-col gap-2">
                  <span className="text-[10px] uppercase tracking-wider text-slate-500 font-bold">Sub Category</span>
                  <div className="flex flex-col gap-1.5 max-h-48 overflow-y-auto pr-1">
                    <button
                      onClick={() => setSelectedSubCategory("all")}
                      className={`px-3 py-1.5 text-xs rounded-lg text-left transition-colors ${selectedSubCategory === "all" ? "text-amber-500 font-bold" : "text-slate-400 hover:text-white"}`}
                    >
                      All Sub-categories
                    </button>
                    {(selectedCategory === "bicycles" ? BICYCLE_SUBCATEGORIES : 
                      selectedCategory === "hardware" ? HARDWARE_SUBCATEGORIES : 
                      GROCERY_SUBCATEGORIES).map(sub => (
                      <button
                        key={sub}
                        onClick={() => setSelectedSubCategory(sub)}
                        className={`px-3 py-1.5 text-xs rounded-lg text-left transition-colors ${selectedSubCategory === sub ? "text-amber-500 font-bold" : "text-slate-400 hover:text-white"}`}
                      >
                        {sub}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Price filter */}
              <div className="flex flex-col gap-2.5">
                <span className="text-[10px] uppercase tracking-wider text-slate-500 font-bold">Maximum Price</span>
                <input 
                  type="range" 
                  min="100" 
                  max="120000" 
                  step="500"
                  value={priceRange}
                  onChange={(e) => setPriceRange(parseInt(e.target.value))}
                  className="w-full accent-amber-500 h-1 bg-slate-900 rounded-lg cursor-pointer"
                />
                <div className="flex justify-between items-center text-xs font-mono text-slate-400">
                  <span>₹100</span>
                  <span className="text-amber-500 font-bold">₹{priceRange.toLocaleString()}</span>
                </div>
              </div>

              {/* Sorting */}
              <div className="flex flex-col gap-2">
                <span className="text-[10px] uppercase tracking-wider text-slate-500 font-bold">Sort By</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-xs text-slate-300 focus:outline-none focus:border-amber-500"
                >
                  <option value="popular">Popularity / Reviews</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Rating: Highest first</option>
                </select>
              </div>
            </div>

            {/* Catalog list area */}
            <div className="lg:col-span-9 flex flex-col gap-6 text-left">
              <div className="flex flex-wrap gap-4 items-center justify-between pb-4 border-b border-slate-900">
                <div className="flex flex-col">
                  <span className="text-[10px] uppercase tracking-wider text-slate-500 font-bold">Showroom catalog</span>
                  <h3 className="font-display font-bold text-lg text-white">
                    {selectedCategory === "all" ? "ALL PREMIUM DEALS" : CATEGORIES.find(c=>c.id === selectedCategory)?.name}
                  </h3>
                </div>
                <span className="text-xs text-slate-400 font-mono">
                  Showing {filteredProducts.length} high-quality item{filteredProducts.length !== 1 ? "s" : ""}
                </span>
              </div>

              {filteredProducts.length === 0 ? (
                <div className="py-20 text-center flex flex-col items-center gap-4 bg-[#090d16] border border-slate-800 rounded-2xl p-6">
                  <SlidersHorizontal className="w-10 h-10 text-amber-500/50 animate-bounce" />
                  <p className="text-slate-400 text-sm font-semibold">No products found matching your active filter choices.</p>
                  <button 
                    onClick={() => { setSelectedCategory("all"); setSelectedSubCategory("all"); setSearchQuery(""); }}
                    className="px-4 py-2 bg-amber-500 text-slate-950 font-bold text-xs rounded-lg"
                  >
                    Reset Explorer Filter
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                  {filteredProducts.map(p => (
                    <div 
                      key={p.id}
                      onClick={() => {
                        setSelectedProduct(p);
                        setCurrentView("product-detail");
                      }}
                      className="bg-[#0b0e17] border border-slate-800 hover:border-amber-500/40 rounded-2xl overflow-hidden cursor-pointer group transition-all"
                    >
                      <div className="relative aspect-[4/3] bg-slate-950 overflow-hidden">
                        <img 
                          src={p.image} 
                          alt={p.name} 
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        {p.isBestSeller && (
                          <div className="absolute top-3 left-3 px-2 py-0.5 bg-amber-500 text-slate-950 font-mono text-[8px] font-bold uppercase rounded-full">
                            Best Seller
                          </div>
                        )}
                        <div className="absolute top-3 right-3 px-2 py-0.5 bg-slate-950/80 border border-slate-800 text-amber-500 font-mono text-[8px] font-bold rounded">
                          {p.deliveryTime === "10 mins" ? "⚡ 10 MINS" : p.deliveryTime}
                        </div>
                      </div>
                      <div className="p-4 flex flex-col gap-2">
                        <span className="text-[8px] uppercase tracking-wider text-slate-500 font-bold">{p.subCategory}</span>
                        <h4 className="font-display text-sm text-white font-bold group-hover:text-amber-500 transition-colors truncate">
                          {p.name}
                        </h4>
                        <p className="text-slate-400 text-xs line-clamp-2 leading-relaxed h-8">
                          {p.description}
                        </p>
                        <div className="flex items-center gap-2 pt-1">
                          <span className="text-base font-mono text-amber-500 font-extrabold">₹{p.price.toLocaleString()}</span>
                          {p.mrp > p.price && (
                            <span className="text-xs font-mono text-slate-500 line-through">₹{p.mrp.toLocaleString()}</span>
                          )}
                        </div>
                        <div className="flex justify-between items-center pt-3 border-t border-slate-900 text-xs">
                          <span className="text-amber-500 flex items-center gap-0.5 font-bold"><Star className="w-3.5 h-3.5 fill-current" /> {p.rating}</span>
                          <span className="text-slate-400 font-medium">{p.reviewsCount} Reviews</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* VIEW 3: PRODUCT DETAILS PAGE */}
        {currentView === "product-detail" && selectedProduct && (
          <div className="flex flex-col gap-12 text-left">
            <button 
              onClick={() => setCurrentView("catalog")}
              className="self-start text-xs text-amber-500 hover:underline flex items-center gap-1"
            >
              ← Back to Showroom Catalog
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
              {/* Left Column: Media & 3D representation */}
              <div className="lg:col-span-6 flex flex-col gap-6">
                {selectedProduct.category === "bicycles" ? (
                  // Bicycles show the high-end 3D Rotator Viewer!
                  <Interactive3DViewer />
                ) : (
                  // Other products show premium photographic display with gold borders
                  <div className="relative aspect-video w-full bg-[#0d111c] border border-amber-500/15 rounded-2xl overflow-hidden shadow-2xl">
                    <img 
                      src={selectedProduct.image} 
                      alt={selectedProduct.name} 
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-60" />
                  </div>
                )}

                {/* Technical Specifications details table */}
                <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6">
                  <h4 className="font-display font-bold text-sm text-white border-b border-slate-900 pb-2 flex items-center gap-2">
                    <FileText className="w-4 h-4 text-amber-500" /> TECHNICAL SPECIFICATIONS
                  </h4>
                  <div className="flex flex-col mt-4 gap-2">
                    {Object.entries(selectedProduct.specifications).map(([key, val]) => (
                      <div key={key} className="flex justify-between text-xs py-1 border-b border-slate-900/40">
                        <span className="text-slate-500 font-medium">{key}</span>
                        <span className="text-slate-200 font-semibold font-mono text-right max-w-[70%]">
                          {Array.isArray(val) ? val.join(", ") : val}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column: Pricing, options, calculators, actions */}
              <div className="lg:col-span-6 flex flex-col gap-6">
                <div className="flex flex-col gap-2">
                  <span className="text-xs uppercase tracking-wider text-amber-500 font-bold">{selectedProduct.subCategory}</span>
                  <h2 className="text-2xl md:text-3xl font-display font-extrabold text-white">
                    {selectedProduct.name}
                  </h2>
                  <div className="flex items-center gap-4 mt-1">
                    <div className="flex items-center gap-0.5 text-amber-500 font-bold text-sm">
                      <Star className="w-4 h-4 fill-current" /> {selectedProduct.rating}
                    </div>
                    <span className="text-xs text-slate-500 font-medium">{selectedProduct.reviewsCount} verified reviews</span>
                    <span className="h-4 w-[1px] bg-slate-800" />
                    <span className={`text-xs font-bold uppercase ${selectedProduct.stockStatus === "in_stock" ? "text-green-400" : "text-amber-500"}`}>
                      {selectedProduct.stockStatus === "in_stock" ? "✓ Fully Stocked" : "Low Stock Alert"}
                    </span>
                  </div>
                </div>

                <div className="bg-[#0b0e17] border border-slate-800 rounded-2xl p-6 flex justify-between items-center">
                  <div className="flex flex-col">
                    <span className="text-[10px] uppercase text-slate-400">Singh Special Price</span>
                    <div className="flex items-center gap-3 mt-1">
                      <span className="text-2xl font-mono text-amber-500 font-extrabold">₹{selectedProduct.price.toLocaleString()}</span>
                      {selectedProduct.mrp > selectedProduct.price && (
                        <span className="text-sm font-mono text-slate-500 line-through">₹{selectedProduct.mrp.toLocaleString()}</span>
                      )}
                    </div>
                  </div>
                  <div className="px-3 py-1.5 bg-amber-500/10 border border-amber-500/25 rounded-lg text-xs font-mono text-amber-400 font-bold">
                    Save ₹{(selectedProduct.mrp - selectedProduct.price).toLocaleString()} Instantly
                  </div>
                </div>

                <p className="text-slate-300 text-xs leading-relaxed">
                  {selectedProduct.description}
                </p>

                {/* Sizing tools / calculators depending on category */}
                {selectedProduct.category === "bicycles" && (
                  <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 flex flex-col gap-2 text-left">
                    <h5 className="text-xs font-bold text-white flex items-center gap-1.5">
                      <Settings className="w-3.5 h-3.5 text-amber-500" /> Height Sizing Recommendation
                    </h5>
                    <p className="text-[11px] text-slate-400">
                      Standard frame is perfectly tuned for rider heights between <b>165cm - 190cm</b>. Complete assembly tools and manuals are included in the crate.
                    </p>
                    <button 
                      onClick={() => setCurrentView("custom-bike")}
                      className="text-[10px] text-amber-500 font-bold uppercase tracking-wider hover:underline text-left mt-1"
                    >
                      Want customized dimensions? Run Bike Configurator →
                    </button>
                  </div>
                )}

                {selectedProduct.category === "hardware" && (
                  <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 flex flex-col gap-2 text-left">
                    <h5 className="text-xs font-bold text-white flex items-center gap-1.5">
                      <Settings className="w-3.5 h-3.5 text-amber-500" /> DIY Construction Calculators
                    </h5>
                    <p className="text-[11px] text-slate-400">
                      Unsure about how many liters, sand bags, or drill bit sizes match this? Run our estimation algorithm.
                    </p>
                    <button 
                      onClick={() => setCurrentView("calculators")}
                      className="text-[10px] text-amber-500 font-bold uppercase tracking-wider hover:underline text-left mt-1"
                    >
                      Run Pro Hardware Estimator →
                    </button>
                  </div>
                )}

                {/* Multi-feature bullets list */}
                <div className="flex flex-col gap-2.5">
                  <span className="text-[10px] uppercase tracking-wider text-slate-500 font-bold">Key Characteristics</span>
                  <div className="flex flex-col gap-2">
                    {selectedProduct.features.map((feat, idx) => (
                      <div key={idx} className="flex gap-2 text-xs text-slate-300">
                        <CheckCircle2 className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Action buttons */}
                <div className="flex flex-col gap-3 mt-4">
                  <div className="flex gap-3">
                    <button
                      onClick={() => {
                        addToCart(selectedProduct, 1);
                        setIsCartOpen(true);
                      }}
                      className="flex-1 py-4 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 font-extrabold rounded-xl transition-all shadow-lg shadow-amber-500/10 flex items-center justify-center gap-2"
                    >
                      <ShoppingCart className="w-5 h-5 fill-slate-950" /> Add to Shopping Cart
                    </button>
                    <button
                      onClick={() => {
                        addToCart(selectedProduct, 1);
                        setCurrentView("checkout");
                      }}
                      className="px-6 py-4 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-xs text-white font-bold rounded-xl transition-colors"
                    >
                      Buy Now Express
                    </button>
                  </div>
                  <p className="text-center text-[10px] text-slate-500">
                    🔒 Secured payment with 7-Day Hassle-Free Singh Replacement protection.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* VIEW 4: CUSTOM BICYCLE ASSEMBLY */}
        {currentView === "custom-bike" && (
          <div className="flex flex-col gap-10">
            <div className="text-left">
              <span className="text-[10px] tracking-[0.25em] font-futuristic text-amber-500 block uppercase">Singh Custom Labs</span>
              <h2 className="text-2xl md:text-3xl font-display font-extrabold text-white">CUSTOM BIKE ASSEMBLY LABORATORY</h2>
              <p className="text-slate-400 text-xs mt-1.5 max-w-2xl">
                Bespoke assemble your ultimate ride. Choose metallic coatings, Shimano gear ratios, suspension configurations, and custom accessory bundles. Hand-assembled, balanced, and safety-certified by Singh master technicians.
              </p>
            </div>
            <BicycleCustomizer />
          </div>
        )}

        {/* VIEW 5: HARDWARE CALCULATORS */}
        {currentView === "calculators" && (
          <div className="flex flex-col gap-10">
            <div className="text-left">
              <span className="text-[10px] tracking-[0.25em] font-futuristic text-amber-500 block uppercase">Industrial Pro-Calculators</span>
              <h2 className="text-2xl md:text-3xl font-display font-extrabold text-white">SMART HARDWARE ESTIMATORS</h2>
              <p className="text-slate-400 text-xs mt-1.5 max-w-2xl">
                Avoid material wastage. Enter your sizing dimensions or appliance inventory below, and our algorithm will calculate exact cement bags, liters of premium paint, plumbing CPVC pipe diameters, or electrical MCB circuit breaker AMPS.
              </p>
            </div>
            <HardwareCalculators />
          </div>
        )}

        {/* VIEW 6: REPAIRS & SERVICE BOOKINGS */}
        {currentView === "bookings" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start text-left">
            
            {/* Form */}
            <div className="lg:col-span-7 bg-[#0b0e17] border border-slate-800 rounded-2xl p-6 flex flex-col gap-6">
              <div>
                <span className="text-[10px] uppercase font-futuristic tracking-wider text-amber-500 block">Singh Certified Hub</span>
                <h3 className="font-display font-bold text-lg text-white mt-1">SCHEDULE CYCLE SERVICE OR REPAIR WORK</h3>
                <p className="text-xs text-slate-400 mt-1">
                  Our professional mechanic fleet will pick up, service, balance, and return your cycle. Or schedule professional home construction plumbing/installation services.
                </p>
              </div>

              <form 
                onSubmit={(e) => {
                  e.preventDefault();
                  bookService({
                    type: bookingType,
                    subType: bookingSubType,
                    date: bookingDate,
                    timeSlot: bookingSlot,
                    notes: bookingNotes
                  });
                }}
                className="flex flex-col gap-4"
              >
                <div className="flex flex-col gap-1.5">
                  <span className="text-xs text-slate-400">Appointment service category</span>
                  <div className="grid grid-cols-3 gap-2.5">
                    {[
                      { id: "Bicycle Service", label: "Cycle tuneup" },
                      { id: "Repair", label: "General repairs" },
                      { id: "Hardware Installation", label: "Electrical/Plumb" }
                    ].map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setBookingType(item.id as any)}
                        className={`py-2 rounded-lg border text-xs font-bold transition-all ${
                          bookingType === item.id 
                            ? "bg-amber-500/20 border-amber-500 text-amber-400" 
                            : "bg-slate-950 border-slate-800 text-slate-400 hover:text-white"
                        }`}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <span className="text-xs text-slate-400">Specify requirements (e.g. Gear tuning, Fork overhaul, faucet fitting)</span>
                  <input
                    type="text"
                    value={bookingSubType}
                    onChange={(e) => setBookingSubType(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:border-amber-500"
                    placeholder="Enter short requirement"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <span className="text-xs text-slate-400">Appointment date</span>
                    <input
                      type="date"
                      value={bookingDate}
                      onChange={(e) => setBookingDate(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:border-amber-500 font-mono"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <span className="text-xs text-slate-400">Preferred time slot</span>
                    <select
                      value={bookingSlot}
                      onChange={(e) => setBookingSlot(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:border-amber-500"
                    >
                      <option>09:00 AM - 11:00 AM</option>
                      <option>11:00 AM - 01:00 PM</option>
                      <option>02:00 PM - 04:00 PM</option>
                      <option>04:00 PM - 06:00 PM</option>
                    </select>
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <span className="text-xs text-slate-400">Additional Instructions / Landmarks / Notes</span>
                  <textarea
                    rows={3}
                    value={bookingNotes}
                    onChange={(e) => setBookingNotes(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:border-amber-500"
                    placeholder="Optional details..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 font-bold rounded-xl transition-all shadow-md"
                >
                  ✓ Schedule Certified Appointment
                </button>
              </form>
            </div>

            {/* List */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              <div className="bg-slate-950 border border-slate-800 rounded-2xl p-5">
                <h4 className="font-display font-bold text-sm text-white flex items-center gap-2 mb-4">
                  <History className="w-4 h-4 text-amber-500" /> ACTIVE APPOINTMENTS
                </h4>

                {serviceBookings.length === 0 ? (
                  <p className="text-xs text-slate-500 text-center py-8">No active service or repair bookings at this moment.</p>
                ) : (
                  <div className="flex flex-col gap-3">
                    {serviceBookings.map((b) => (
                      <div key={b.id} className="p-3.5 bg-[#0b0e17] border border-slate-800 rounded-xl">
                        <div className="flex justify-between items-center pb-2 border-b border-slate-900">
                          <span className="text-xs font-bold text-amber-500 uppercase">{b.type}</span>
                          <span className="px-2 py-0.5 bg-amber-500/10 text-amber-400 text-[9px] font-mono font-bold rounded-full">{b.status}</span>
                        </div>
                        <p className="text-xs text-slate-200 mt-2"><b>Service:</b> {b.subType}</p>
                        <p className="text-[11px] text-slate-400 mt-1"><b>Date:</b> {b.date} | <b>Slot:</b> {b.timeSlot}</p>
                        {b.notes && <p className="text-[10px] text-slate-500 italic mt-1.5">Notes: {b.notes}</p>}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

          </div>
        )}

        {/* VIEW 7: CHECKOUT FLOW */}
        {currentView === "checkout" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 text-left">
            <div className="lg:col-span-8 flex flex-col gap-6">
              
              {/* Step 1: Deliver Address */}
              <div className="bg-[#0b0e17] border border-slate-800 rounded-2xl p-6 flex flex-col gap-4">
                <h4 className="font-display font-bold text-sm text-white flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-amber-500" /> STEP 1: SELECT DELIVERY ADDRESS
                </h4>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {addresses.map((addr) => (
                    <div 
                      key={addr.id}
                      onClick={() => setCheckoutAddressId(addr.id)}
                      className={`p-4 rounded-xl border cursor-pointer transition-all ${
                        checkoutAddressId === addr.id 
                          ? "bg-amber-500/10 border-amber-500 text-white" 
                          : "bg-slate-950 border-slate-900 text-slate-400 hover:border-slate-800"
                      }`}
                    >
                      <div className="flex justify-between items-start">
                        <span className="text-xs font-bold text-white uppercase">{addr.type}</span>
                        {checkoutAddressId === addr.id && <span className="text-[10px] text-amber-500 font-bold">Selected</span>}
                      </div>
                      <p className="text-xs text-slate-200 font-semibold mt-2">{addr.fullName}</p>
                      <p className="text-xs text-slate-400 mt-1">{addr.addressLine1}, {addr.addressLine2}</p>
                      <p className="text-xs text-slate-400 font-mono mt-1">Pincode: {addr.pincode}</p>
                    </div>
                  ))}
                </div>

                <button 
                  onClick={() => setAddressModalOpen(true)}
                  className="self-start text-xs text-amber-500 font-bold hover:underline"
                >
                  + Add New Address
                </button>
              </div>

              {/* Step 2: Delivery Option */}
              <div className="bg-[#0b0e17] border border-slate-800 rounded-2xl p-6 flex flex-col gap-4">
                <h4 className="font-display font-bold text-sm text-white flex items-center gap-2">
                  <Truck className="w-4 h-4 text-amber-500" /> STEP 2: SELECT DELIVERY METRIC
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {[
                    { id: "Express Delivery (10 min)", desc: "10-Minute Grocery Supermarket & priority hardware components.", fee: "Free over ₹1500" },
                    { id: "Same Day Standard", desc: "For cycles, power tools, heavier items.", fee: "Standard" },
                    { id: "Scheduled Hour Slot", desc: "Select hour timeline for convenience.", fee: "Flexible" }
                  ].map((item) => (
                    <button
                      key={item.id}
                      onClick={() => setCheckoutDeliveryOption(item.id)}
                      className={`p-3.5 rounded-xl border text-left transition-all flex flex-col justify-between min-h-[110px] ${
                        checkoutDeliveryOption === item.id
                          ? "bg-amber-500/10 border-amber-500 text-white font-bold"
                          : "bg-slate-950 border-slate-900 text-slate-400 hover:border-slate-800"
                      }`}
                    >
                      <span className="text-xs font-bold">{item.id}</span>
                      <p className="text-[10px] text-slate-400 font-normal mt-1 leading-normal">{item.desc}</p>
                      <span className="text-[9px] text-amber-500 font-bold mt-2 font-mono uppercase">{item.fee}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Step 3: Payment */}
              <div className="bg-[#0b0e17] border border-slate-800 rounded-2xl p-6 flex flex-col gap-4">
                <h4 className="font-display font-bold text-sm text-white flex items-center gap-2">
                  <CreditCard className="w-4 h-4 text-amber-500" /> STEP 3: SELECT SECURE PAYMENT INTERFACE
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {[
                    "UPI / GPay / PhonePe",
                    "Singh Wallet (10% Cashback)",
                    "Cash on Delivery"
                  ].map((pay) => (
                    <button
                      key={pay}
                      onClick={() => setCheckoutPaymentMethod(pay)}
                      className={`p-3 rounded-xl border text-xs font-bold text-left transition-all ${
                        checkoutPaymentMethod === pay
                          ? "bg-amber-500/10 border-amber-500 text-white"
                          : "bg-slate-950 border-slate-900 text-slate-400 hover:border-slate-800"
                      }`}
                    >
                      {pay}
                    </button>
                  ))}
                </div>
              </div>

            </div>

            {/* Cart summary side panel */}
            <div className="lg:col-span-4 bg-[#0b0e17] border border-slate-800 rounded-2xl p-6 flex flex-col gap-5">
              <h4 className="font-display font-bold text-sm text-white border-b border-slate-900 pb-2">ORDER BILL SUMMARY</h4>
              
              <div className="flex flex-col gap-3 max-h-48 overflow-y-auto pr-1">
                {cart.map(item => (
                  <div key={item.product.id} className="flex justify-between items-start text-xs">
                    <div className="flex flex-col max-w-[70%]">
                      <span className="text-white font-bold truncate">{item.product.name}</span>
                      <span className="text-[10px] text-slate-500 font-medium">Qty: {item.quantity}</span>
                    </div>
                    <span className="font-mono text-amber-500 font-semibold">₹{(item.product.price * item.quantity).toLocaleString()}</span>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-slate-900 flex flex-col gap-2.5 text-xs">
                <div className="flex justify-between text-slate-400">
                  <span>Showroom subtotal</span>
                  <span className="font-mono">₹{subtotal.toLocaleString()}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-green-400">
                    <span>Singh Coupon Discount</span>
                    <span className="font-mono">-₹{discount.toLocaleString()}</span>
                  </div>
                )}
                <div className="flex justify-between text-slate-400">
                  <span>GST/Tax (18% Standard)</span>
                  <span className="font-mono">₹{gstTax.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>Express Delivery Fee</span>
                  <span className="font-mono">{deliveryFee === 0 ? "FREE" : `₹${deliveryFee}`}</span>
                </div>
                <div className="flex justify-between text-white font-bold text-sm pt-2.5 border-t border-slate-900/60">
                  <span>Grand Total</span>
                  <span className="font-mono text-amber-500 font-extrabold text-base">₹{grandTotal.toLocaleString()}</span>
                </div>
              </div>

              {checkoutPaymentMethod === "Singh Wallet (10% Cashback)" && (
                <div className="p-3 bg-slate-950 border border-slate-800 rounded-xl text-xs flex justify-between items-center">
                  <span className="text-slate-400">Wallet Balance:</span>
                  <span className="font-mono text-amber-500 font-bold">₹{userData?.walletBalance.toLocaleString() || "0"}</span>
                </div>
              )}

              <button
                onClick={async () => {
                  setIsPlacingOrder(true);
                  setTimeout(async () => {
                    await placeOrder(checkoutAddressId, checkoutDeliveryOption, checkoutPaymentMethod);
                    setIsPlacingOrder(false);
                    setCurrentView("orders");
                  }, 2000);
                }}
                disabled={isPlacingOrder || cart.length === 0}
                className="w-full py-3.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 font-extrabold text-xs uppercase tracking-wider rounded-xl transition-all shadow-lg"
              >
                {isPlacingOrder ? "Verifying coordinates & routing..." : "CONFIRM SECURE TRANSACTION"}
              </button>
            </div>
          </div>
        )}

        {/* VIEW 8: ORDERS LIVE STATUS TRACKING */}
        {currentView === "orders" && (
          <div className="flex flex-col gap-10 text-left">
            <div className="pb-4 border-b border-slate-900 flex flex-wrap gap-4 justify-between items-center">
              <div>
                <span className="text-[10px] uppercase font-futuristic tracking-wider text-amber-500 block">Personal Cabinet</span>
                <h2 className="text-2xl font-display font-extrabold text-white">YOUR HISTORICAL PURCHASES</h2>
              </div>
              <button 
                onClick={() => {
                  setCurrentView("catalog");
                }}
                className="px-4 py-2 bg-slate-900 border border-slate-800 text-xs text-white font-bold rounded-xl"
              >
                + Place New Order
              </button>
            </div>

            {orders.length === 0 ? (
              <div className="py-20 text-center flex flex-col items-center gap-4 bg-[#090d16] border border-slate-800 p-6 rounded-2xl">
                <Clock className="w-10 h-10 text-amber-500/50 animate-pulse" />
                <p className="text-slate-400 text-xs">No transactions compiled. Start shopping to build your history!</p>
              </div>
            ) : (
              <div className="flex flex-col gap-8">
                {orders.map((order) => {
                  const isActive = order.orderStatus !== "Delivered";
                  return (
                    <div key={order.id} className="bg-slate-950 border border-slate-800 rounded-2xl p-6 flex flex-col gap-6">
                      
                      {/* Order info header */}
                      <div className="flex flex-wrap gap-4 justify-between items-center pb-4 border-b border-slate-900">
                        <div className="flex flex-col">
                          <span className="text-[10px] text-slate-500 uppercase font-bold">Transaction Reference</span>
                          <span className="text-sm font-bold text-white font-mono mt-0.5">{order.id}</span>
                        </div>
                        <div className="flex flex-col">
                          <span className="text-[10px] text-slate-500 uppercase font-bold">Placed on</span>
                          <span className="text-xs text-slate-200 mt-0.5 font-mono">{new Date(order.createdAt).toLocaleDateString()}</span>
                        </div>
                        <div className="flex flex-col">
                          <span className="text-[10px] text-slate-500 uppercase font-bold">Total Bill Paid</span>
                          <span className="text-sm font-bold text-amber-500 font-mono mt-0.5">₹{order.total.toLocaleString()}</span>
                        </div>
                        <div className="flex gap-2">
                          <button 
                            onClick={() => {
                              alert("Invoice compiled! Download will initialize in production.");
                            }}
                            className="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-[10px] text-slate-300 font-bold rounded"
                          >
                            PDF Invoice
                          </button>
                          {isActive && (
                            <button 
                              onClick={() => cancelOrder(order.id)}
                              className="px-3 py-1.5 bg-red-950/20 hover:bg-red-950/40 border border-red-900/40 text-[10px] text-red-400 font-bold rounded"
                            >
                              Cancel Order
                            </button>
                          )}
                        </div>
                      </div>

                      {/* Items row */}
                      <div className="flex flex-col gap-3">
                        <span className="text-[10px] uppercase text-slate-500 font-bold">Items Bundled</span>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          {order.items.map((item) => (
                            <div key={item.product.id} className="flex gap-3 bg-[#0c101a] border border-slate-900 p-3 rounded-xl items-center">
                              <img src={item.product.image} alt={item.product.name} className="w-12 h-12 object-cover rounded-lg border border-slate-800" />
                              <div className="flex-1 min-w-0 text-left">
                                <h5 className="text-xs text-white font-bold truncate">{item.product.name}</h5>
                                <p className="text-[11px] text-slate-400 mt-0.5">₹{item.product.price.toLocaleString()} x {item.quantity}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Order status tracking timeline */}
                      <div className="flex flex-col gap-4">
                        <span className="text-[10px] uppercase text-slate-500 font-bold flex items-center gap-1">
                          <Truck className="w-3.5 h-3.5 text-amber-500" /> LIVE ROUTING TIMELINE
                        </span>
                        
                        <div className="grid grid-cols-2 sm:grid-cols-6 gap-3">
                          {order.timeline.map((t, idx) => {
                            const isDone = t.active;
                            const isCurrent = order.orderStatus === t.status;
                            return (
                              <div 
                                key={t.status}
                                className={`p-2.5 rounded-lg border text-left transition-all ${
                                  isCurrent 
                                    ? "bg-amber-500/15 border-amber-500 text-amber-400 font-bold" 
                                    : isDone 
                                      ? "bg-slate-900/80 border-slate-800 text-slate-200" 
                                      : "bg-slate-950/40 border-slate-950 text-slate-600"
                                }`}
                              >
                                <span className="text-[9px] uppercase tracking-wider block font-bold">0{idx+1}</span>
                                <h6 className="text-xs font-bold mt-1">{t.status}</h6>
                                <span className="text-[9px] text-slate-500 font-mono block mt-0.5">{t.date || "Pending"}</span>
                              </div>
                            );
                          })}
                        </div>
                      </div>

                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* VIEW 9: PREMIUM USER PROFILE */}
        {currentView === "profile" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 text-left">
            {/* Sidebar menu cards */}
            <div className="lg:col-span-4 bg-slate-950 border border-slate-800 rounded-2xl p-6 flex flex-col gap-6">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-gradient-to-r from-amber-500 to-amber-600 rounded-2xl flex items-center justify-center text-slate-950 font-display font-extrabold text-2xl shadow-lg">
                  {userData?.fullName[0] || "S"}
                </div>
                <div>
                  <h3 className="text-base font-bold text-white font-display uppercase tracking-wide">{userData?.fullName || "Singh Patron"}</h3>
                  <span className="px-2.5 py-0.5 bg-amber-500/10 text-amber-400 border border-amber-500/20 text-[9px] font-mono font-bold uppercase rounded-full mt-1.5 inline-block">
                    {userData?.loyaltyTier || "Silver"} Member
                  </span>
                </div>
              </div>

              <div className="h-[1px] bg-slate-900" />

              <div className="flex flex-col gap-2">
                <button 
                  onClick={() => setCurrentView("profile")}
                  className="px-3 py-2 text-xs font-bold text-amber-500 rounded-lg text-left bg-amber-500/10"
                >
                  Personal Information
                </button>
                <button 
                  onClick={() => setCurrentView("orders")}
                  className="px-3 py-2 text-xs font-bold text-slate-400 hover:text-white rounded-lg text-left hover:bg-slate-900"
                >
                  My Transactions
                </button>
                <button 
                  onClick={() => setCurrentView("bookings")}
                  className="px-3 py-2 text-xs font-bold text-slate-400 hover:text-white rounded-lg text-left hover:bg-slate-900"
                >
                  Repair Bookings
                </button>
                <button 
                  onClick={async () => {
                    await logoutUser();
                    setCurrentView("home");
                  }}
                  className="px-3 py-2 text-xs font-bold text-red-400 hover:bg-red-950/20 rounded-lg text-left flex items-center gap-1"
                >
                  <LogOut className="w-4 h-4" /> Sign Out
                </button>
              </div>
            </div>

            {/* Main info panel */}
            <div className="lg:col-span-8 bg-[#0b0e17] border border-slate-800 rounded-2xl p-6 flex flex-col gap-6">
              <h4 className="font-display font-bold text-sm text-white border-b border-slate-900 pb-2">PERSONAL ACCOUNT PROFILE</h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] text-slate-500 uppercase font-bold">Full Name</span>
                  <p className="text-sm font-semibold text-white">{userData?.fullName}</p>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] text-slate-500 uppercase font-bold">Primary Email</span>
                  <p className="text-sm font-semibold text-white">{userData?.email}</p>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] text-slate-500 uppercase font-bold">Mobile Line</span>
                  <p className="text-sm font-semibold text-white">{userData?.phone}</p>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] text-slate-500 uppercase font-bold">Singh Wallet Balance</span>
                  <p className="text-sm font-semibold text-amber-500 font-mono font-bold">₹{userData?.walletBalance.toLocaleString() || "0"}</p>
                </div>
              </div>

              {/* Saved Addresses list */}
              <div className="flex flex-col gap-4 mt-4">
                <div className="flex justify-between items-center border-b border-slate-900 pb-2">
                  <h5 className="text-xs font-bold text-white uppercase tracking-wider">Saved delivery addresses</h5>
                  <button 
                    onClick={() => setAddressModalOpen(true)}
                    className="text-xs text-amber-500 hover:underline"
                  >
                    + Add New
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {addresses.map(addr => (
                    <div key={addr.id} className="p-4 bg-slate-950 border border-slate-900 rounded-xl relative">
                      <div className="flex justify-between items-start">
                        <span className="px-2 py-0.5 bg-slate-900 text-slate-300 border border-slate-800 text-[8px] font-bold uppercase rounded-full">{addr.type}</span>
                        <button 
                          onClick={() => deleteAddress(addr.id)}
                          className="text-[10px] text-red-400 hover:underline"
                        >
                          Delete
                        </button>
                      </div>
                      <p className="text-xs text-slate-200 font-bold mt-2">{addr.fullName}</p>
                      <p className="text-xs text-slate-400 mt-0.5 leading-normal">{addr.addressLine1}</p>
                      {addr.addressLine2 && <p className="text-xs text-slate-400 leading-normal">{addr.addressLine2}</p>}
                      <p className="text-[10px] text-slate-500 mt-2 font-mono">Pincode: {addr.pincode} | Tel: {addr.phone}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

      </main>

      {/* 3. FLOAT CART DRAW PANEL */}
      <AnimatePresence>
        {isCartOpen && (
          <div className="fixed inset-0 z-50 overflow-hidden font-sans">
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsCartOpen(false)} />
            
            <div className="absolute inset-y-0 right-0 max-w-full flex">
              <motion.div
                initial={{ x: "100%" }}
                animate={{ x: 0 }}
                exit={{ x: "100%" }}
                transition={{ type: "tween", duration: 0.3 }}
                className="w-screen max-w-md bg-[#07090f] border-l border-slate-800 shadow-2xl flex flex-col"
              >
                {/* Cart header */}
                <div className="p-5 bg-slate-950 border-b border-slate-900 flex justify-between items-center">
                  <h3 className="font-display font-bold text-sm text-white flex items-center gap-2">
                    <ShoppingCart className="w-5 h-5 text-amber-500" /> SINGH SHOPPING CART
                  </h3>
                  <button 
                    onClick={() => setIsCartOpen(false)}
                    className="text-xs text-slate-400 hover:text-white"
                  >
                    Close Drawer
                  </button>
                </div>

                {/* Cart item list */}
                <div className="flex-1 overflow-y-auto p-5 flex flex-col gap-4 text-left">
                  {cart.length === 0 ? (
                    <div className="py-20 text-center flex flex-col items-center gap-4">
                      <ShoppingBag className="w-10 h-10 text-amber-500/50 animate-bounce" />
                      <p className="text-slate-400 text-xs font-semibold">Your shopping cart is currently empty.</p>
                      <button 
                        onClick={() => {
                          setIsCartOpen(false);
                          setCurrentView("catalog");
                        }}
                        className="px-4 py-2 bg-amber-500 text-slate-950 text-xs font-bold rounded-lg"
                      >
                        Browse Showrooms
                      </button>
                    </div>
                  ) : (
                    cart.map((item) => (
                      <div key={item.product.id} className="flex gap-4 p-3.5 bg-[#0b0e17] border border-slate-900 rounded-xl items-center relative group">
                        <img 
                          src={item.product.image} 
                          alt={item.product.name} 
                          className="w-16 h-16 object-cover rounded-lg border border-slate-800"
                        />
                        <div className="flex-1 min-w-0">
                          <h5 className="text-xs text-white font-bold truncate group-hover:text-amber-500 transition-colors">{item.product.name}</h5>
                          <p className="text-[11px] text-amber-500 font-mono font-bold mt-1">₹{item.product.price.toLocaleString()}</p>
                          
                          {/* Counter controls */}
                          <div className="flex items-center gap-2 mt-2">
                            <button 
                              onClick={() => updateCartQuantity(item.product.id, item.quantity - 1)}
                              className="p-1 bg-slate-900 border border-slate-800 rounded text-slate-300 hover:text-white"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="text-xs text-white font-bold w-4 text-center font-mono">{item.quantity}</span>
                            <button 
                              onClick={() => updateCartQuantity(item.product.id, item.quantity + 1)}
                              className="p-1 bg-slate-900 border border-slate-800 rounded text-slate-300 hover:text-white"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                        </div>

                        <button 
                          onClick={() => removeFromCart(item.product.id)}
                          className="p-1.5 hover:bg-red-950/20 text-slate-500 hover:text-red-400 rounded-lg transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))
                  )}
                </div>

                {/* Promo codes / Coupon wallet */}
                {cart.length > 0 && (
                  <div className="p-5 bg-slate-950 border-t border-slate-900/80 text-left flex flex-col gap-3">
                    <span className="text-[10px] uppercase tracking-wider text-slate-500 font-bold">Apply Coupon Codes</span>
                    <div className="flex gap-2">
                      <input 
                        type="text" 
                        placeholder="e.g. FESTIVE35" 
                        id="promo-input"
                        className="flex-1 bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500 font-mono uppercase"
                      />
                      <button 
                        onClick={() => {
                          const input = document.getElementById("promo-input") as HTMLInputElement;
                          if (input && applyCoupon(input.value)) {
                            input.value = "";
                          } else {
                            alert("Invalid promotion coupon. Use SINGH10, PROHARDWARE, or FESTIVE35");
                          }
                        }}
                        className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs font-bold rounded-lg transition-colors"
                      >
                        Apply
                      </button>
                    </div>
                    {appliedCoupon && (
                      <div className="flex justify-between items-center text-xs text-green-400">
                        <span>✓ Active: <b>{appliedCoupon}</b></span>
                        <button onClick={removeCoupon} className="underline text-[10px] text-slate-500">Remove</button>
                      </div>
                    )}
                  </div>
                )}

                {/* Bill totals */}
                {cart.length > 0 && (
                  <div className="p-5 bg-slate-950 border-t border-slate-900 text-left flex flex-col gap-3">
                    <div className="flex flex-col gap-1.5 text-xs text-slate-400">
                      <div className="flex justify-between">
                        <span>Items Subtotal</span>
                        <span className="font-mono">₹{subtotal.toLocaleString()}</span>
                      </div>
                      {discount > 0 && (
                        <div className="flex justify-between text-green-400">
                          <span>Coupon Discount</span>
                          <span className="font-mono">-₹{discount.toLocaleString()}</span>
                        </div>
                      )}
                      <div className="flex justify-between">
                        <span>GST / Service Tax (18%)</span>
                        <span className="font-mono">₹{gstTax.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between font-bold text-white text-sm pt-2 border-t border-slate-900">
                        <span>Estimated Total</span>
                        <span className="font-mono text-amber-500 text-base">₹{grandTotal.toLocaleString()}</span>
                      </div>
                    </div>

                    <button
                      onClick={() => {
                        setIsCartOpen(false);
                        setCurrentView("checkout");
                      }}
                      className="w-full mt-2 py-3.5 bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 font-extrabold text-xs uppercase tracking-wider rounded-xl hover:brightness-115 transition-all shadow-lg"
                    >
                      Proceed to Checkout Securely
                    </button>
                  </div>
                )}
              </motion.div>
            </div>
          </div>
        )}
      </AnimatePresence>

      {/* 4. ADDRESS ADD DIALOG */}
      <AnimatePresence>
        {addressModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setAddressModalOpen(false)} />
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-md bg-slate-950 border border-slate-800 rounded-2xl p-6 shadow-2xl z-10 text-left flex flex-col gap-4"
            >
              <div className="flex justify-between items-center pb-2 border-b border-slate-900">
                <h4 className="font-display font-bold text-sm text-white">ADD DELIVERY LOCATION ADDRESS</h4>
                <button onClick={() => setAddressModalOpen(false)} className="text-xs text-slate-400 hover:text-white">✕</button>
              </div>

              <form onSubmit={handleAddAddress} className="flex flex-col gap-3">
                <div className="flex gap-2">
                  {["Home", "Work", "Other"].map(type => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setAddrType(type as any)}
                      className={`flex-1 py-1.5 rounded-lg border text-xs font-bold transition-all ${
                        addrType === type 
                          ? "bg-amber-500/25 border-amber-500 text-amber-400" 
                          : "bg-slate-900 border-slate-800 text-slate-400"
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>

                <div className="flex flex-col gap-1">
                  <span className="text-xs text-slate-400">Full Name</span>
                  <input required type="text" value={addrName} onChange={e => setAddrName(e.target.value)} className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-xs text-white focus:outline-none focus:border-amber-500" />
                </div>
                
                <div className="flex flex-col gap-1">
                  <span className="text-xs text-slate-400">Mobile Phone</span>
                  <input required type="text" value={addrPhone} onChange={e => setAddrPhone(e.target.value)} className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-xs text-white focus:outline-none focus:border-amber-500 font-mono" />
                </div>

                <div className="flex flex-col gap-1">
                  <span className="text-xs text-slate-400">Address line 1 (House, Apartment details)</span>
                  <input required type="text" value={addrLine1} onChange={e => setAddrLine1(e.target.value)} className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-xs text-white focus:outline-none focus:border-amber-500" />
                </div>

                <div className="flex flex-col gap-1">
                  <span className="text-xs text-slate-400">Address line 2 (Colony, Sector details)</span>
                  <input type="text" value={addrLine2} onChange={e => setAddrLine2(e.target.value)} className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-xs text-white focus:outline-none focus:border-amber-500" />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="flex flex-col gap-1">
                    <span className="text-xs text-slate-400">Landmark</span>
                    <input type="text" value={addrLandmark} onChange={e => setAddrLandmark(e.target.value)} className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-xs text-white focus:outline-none focus:border-amber-500" />
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="text-xs text-slate-400">6-Digit Pincode</span>
                    <input required type="text" value={addrPin} onChange={e => setAddrPin(e.target.value)} className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-xs text-white focus:outline-none focus:border-amber-500 font-mono" />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 bg-amber-500 text-slate-950 font-bold text-xs rounded-xl mt-2 hover:bg-amber-600"
                >
                  ✓ Save Location Address
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 5. USER AUTH MODAL */}
      <AnimatePresence>
        {authModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setAuthModalOpen(false)} />
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-sm bg-slate-950 border border-slate-800 rounded-2xl p-6 shadow-2xl z-10 text-left flex flex-col gap-4"
            >
              {/* Tab options */}
              <div className="flex border-b border-slate-900">
                <button 
                  onClick={() => setAuthTab("login")}
                  className={`flex-1 pb-2.5 text-xs font-bold uppercase tracking-wider transition-all text-center ${
                    authTab === "login" ? "text-amber-500 border-b-2 border-amber-500" : "text-slate-500"
                  }`}
                >
                  Sign In
                </button>
                <button 
                  onClick={() => setAuthTab("register")}
                  className={`flex-1 pb-2.5 text-xs font-bold uppercase tracking-wider transition-all text-center ${
                    authTab === "register" ? "text-amber-500 border-b-2 border-amber-500" : "text-slate-500"
                  }`}
                >
                  Create Account
                </button>
              </div>

              <form onSubmit={handleAuthSubmit} className="flex flex-col gap-3.5">
                {authTab === "register" && (
                  <>
                    <div className="flex flex-col gap-1">
                      <span className="text-xs text-slate-400">Full Name</span>
                      <input required type="text" value={nameInput} onChange={e => setNameInput(e.target.value)} className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:border-amber-500" />
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="text-xs text-slate-400">Mobile Phone</span>
                      <input required type="text" placeholder="+91 99999 99999" value={phoneInput} onChange={e => setPhoneInput(e.target.value)} className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:border-amber-500 font-mono" />
                    </div>
                  </>
                )}

                <div className="flex flex-col gap-1">
                  <span className="text-xs text-slate-400">Email Address</span>
                  <input required type="email" placeholder="example@gmail.com" value={emailInput} onChange={e => setEmailInput(e.target.value)} className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:border-amber-500 font-mono" />
                </div>

                <div className="flex flex-col gap-1">
                  <span className="text-xs text-slate-400">Password</span>
                  <input required type="password" placeholder="••••••••" value={passInput} onChange={e => setPassInput(e.target.value)} className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:border-amber-500" />
                </div>

                {authError && (
                  <p className="text-xs text-red-400 font-bold">{authError}</p>
                )}

                <button
                  type="submit"
                  className="w-full py-3 bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 font-bold text-xs uppercase tracking-wider rounded-xl hover:brightness-110 mt-2"
                >
                  {authTab === "login" ? "Enter Showroom Dashboard" : "Register & Get ₹2500 Bonus"}
                </button>
              </form>

              <div className="text-center pt-2">
                <span className="text-[10px] text-slate-500">
                  By continuing, you authorize secure synchronization with Singh Fire Cloud servers.
                </span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 6. FLOATING SYSTEM FOOTER */}
      <footer className="bg-slate-950 border-t border-slate-900 py-12 text-slate-400 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8 text-left">
          <div className="flex flex-col gap-3">
            <h4 className="font-display font-bold text-white uppercase tracking-wider text-sm">Singh Cycle & Hardware</h4>
            <p className="text-[11px] leading-relaxed">
              Serving our community since 1994 with pro-grade engineering tools, certified mechanical workshops, and fresh home groceries.
            </p>
            <span className="text-[10px] text-slate-600 font-mono">© 2026 Singh Super Group. All Rights Reserved.</span>
          </div>

          <div className="flex flex-col gap-2">
            <h5 className="font-bold text-slate-200">Our Services</h5>
            <button onClick={() => setCurrentView("custom-bike")} className="text-left hover:text-amber-500 transition-colors text-[11px]">Bicycle Configurator</button>
            <button onClick={() => setCurrentView("calculators")} className="text-left hover:text-amber-500 transition-colors text-[11px]">Pro Construction Estimators</button>
            <button onClick={() => setCurrentView("bookings")} className="text-left hover:text-amber-500 transition-colors text-[11px]">Schedule Repair Booking</button>
          </div>

          <div className="flex flex-col gap-2">
            <h5 className="font-bold text-slate-200">Legal & Transparency</h5>
            <span className="text-[11px]">GSTIN: 07AASCS8933C1ZS</span>
            <span className="text-[11px]">ISO 9001:2015 Structural Safety Certified</span>
            <span className="text-[11px]">FSSAI Registration: 13324999000185</span>
          </div>

          <div className="flex flex-col gap-2">
            <h5 className="font-bold text-slate-200">Customer Support</h5>
            <span className="text-[11px] flex items-center gap-1"><Phone className="w-3.5 h-3.5 text-amber-500" /> +91 11 4982 3210</span>
            <span className="text-[11px]">Address: Main Showroom Road, Connaught Place, New Delhi</span>
          </div>
        </div>
      </footer>

      {/* 7. INTELLIGENT AI FLOATING BOT */}
      <AIChatAssistant />

    </div>
  );
}
