"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { auth, db } from "@/lib/firebase";
import { 
  onAuthStateChanged, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut,
  User as FirebaseUser
} from "firebase/auth";
import { 
  doc, 
  getDoc, 
  setDoc, 
  collection, 
  addDoc, 
  getDocs, 
  query, 
  where 
} from "firebase/firestore";
import { Product, INITIAL_PRODUCTS } from "@/lib/catalog";

export interface CartItem {
  product: Product;
  quantity: number;
  selectedSize?: string;
  selectedColor?: string;
}

export interface Address {
  id: string;
  type: "Home" | "Work" | "Other";
  fullName: string;
  phone: string;
  pincode: string;
  addressLine1: string;
  addressLine2?: string;
  landmark?: string;
  city: string;
  state: string;
  isDefault: boolean;
  gpsCoords?: { lat: number; lng: number };
}

export interface Order {
  id: string;
  items: CartItem[];
  subtotal: number;
  discount: number;
  tax: number;
  deliveryCharge: number;
  total: number;
  address: Address;
  deliveryOption: string;
  deliverySlot?: string;
  paymentMethod: string;
  paymentStatus: "Pending" | "Paid";
  orderStatus: "Order Placed" | "Confirmed" | "Packed" | "Shipped" | "Out for Delivery" | "Delivered";
  createdAt: string;
  timeline: Array<{ status: string; date: string; active: boolean }>;
}

export interface ServiceBooking {
  id: string;
  type: "Bicycle Service" | "Repair" | "Hardware Installation";
  subType: string; // e.g., "Full Overhaul", "Plumbing Installation"
  date: string;
  timeSlot: string;
  notes?: string;
  status: "Booked" | "Assigned" | "In Progress" | "Completed";
}

export interface CustomBike {
  frameColor: string;
  wheelSize: string;
  gearSystem: string;
  suspension: string;
  accessories: string[];
  totalPrice: number;
}

interface StoreContextType {
  products: Product[];
  cart: CartItem[];
  addToCart: (product: Product, qty?: number, size?: string, color?: string) => void;
  removeFromCart: (productId: string) => void;
  updateCartQuantity: (productId: string, qty: number) => void;
  clearCart: () => void;
  appliedCoupon: string | null;
  applyCoupon: (code: string) => boolean;
  removeCoupon: () => void;
  pincode: string;
  isPincodeVerified: boolean;
  verifyPincode: (pin: string) => boolean;
  deliverySlot: string;
  setDeliverySlot: (slot: string) => void;
  
  // Auth
  user: FirebaseUser | null;
  userData: {
    fullName: string;
    phone: string;
    email: string;
    walletBalance: number;
    rewardPoints: number;
    loyaltyTier: "Bronze" | "Silver" | "Gold" | "Platinum";
  } | null;
  loginUser: (email: string, pass: string) => Promise<void>;
  registerUser: (email: string, pass: string, fullName: string, phone: string) => Promise<void>;
  logoutUser: () => Promise<void>;
  
  // Profile & Addresses
  addresses: Address[];
  addAddress: (address: Omit<Address, "id">) => void;
  deleteAddress: (id: string) => void;
  setDefaultAddress: (id: string) => void;
  
  // Orders
  orders: Order[];
  placeOrder: (addressId: string, deliveryOption: string, paymentMethod: string) => Promise<Order>;
  reorder: (order: Order) => void;
  cancelOrder: (orderId: string) => void;
  advanceOrderStatusSimulate: (orderId: string) => void;
  
  // Service Bookings
  serviceBookings: ServiceBooking[];
  bookService: (booking: Omit<ServiceBooking, "id" | "status">) => void;
  
  // Custom Bicycle Builder
  customBike: CustomBike;
  updateCustomBike: (config: Partial<CustomBike>) => void;
  
  // Notifications
  notifications: Array<{ id: string; title: string; desc: string; time: string; read: boolean }>;
  addNotification: (title: string, desc: string) => void;
  markNotificationsAsRead: () => void;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [pincode, setPincode] = useState<string>("110001");
  const [isPincodeVerified, setIsPincodeVerified] = useState<boolean>(true);
  const [deliverySlot, setDeliverySlot] = useState<string>("Within 10 Minutes");
  
  // Auth & Profile
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [userData, setUserData] = useState<StoreContextType["userData"]>(null);
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [serviceBookings, setServiceBookings] = useState<ServiceBooking[]>([]);
  
  // Custom Bike State
  const [customBike, setCustomBike] = useState<CustomBike>({
    frameColor: "#111827", // Cyber Black
    wheelSize: "29T",
    gearSystem: "9-Speed Shimano Altus",
    suspension: "Front Hydraulic Air Lockout",
    accessories: ["Combo LED Lights", "Heavy Chain Lock"],
    totalPrice: 42000,
  });

  // Notifications
  const [notifications, setNotifications] = useState<StoreContextType["notifications"]>([
    { id: "1", title: "Welcome to Singh Cycle & Hardware!", desc: "Enjoy up to 35% discount on our launch festival offers and 10-minute instant delivery.", time: "Just now", read: false }
  ]);

  // Load state from local storage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem("singh_cart");
    const savedAddresses = localStorage.getItem("singh_addresses");
    const savedPincode = localStorage.getItem("singh_pincode");

    // Defer state updates to avoid synchronous cascade renders warning in Next.js
    setTimeout(() => {
      if (savedCart) setCart(JSON.parse(savedCart));
      
      if (savedAddresses) {
        setAddresses(JSON.parse(savedAddresses));
      } else {
        const defaultAddr: Address = {
          id: "addr-1",
          type: "Home",
          fullName: "Jaspreet Singh",
          phone: "+91 98765 43210",
          pincode: "110001",
          addressLine1: "B-42, Premium Cyber Enclave",
          addressLine2: "Phase II, Connaught Place",
          landmark: "Near Central Grand Metro Gate 2",
          city: "New Delhi",
          state: "Delhi",
          isDefault: true,
          gpsCoords: { lat: 28.6304, lng: 77.2177 }
        };
        setAddresses([defaultAddr]);
        localStorage.setItem("singh_addresses", JSON.stringify([defaultAddr]));
      }

      if (savedPincode) {
        setPincode(savedPincode);
        setIsPincodeVerified(true);
      }
    }, 0);
  }, []);

  // Sync cart with local storage
  useEffect(() => {
    localStorage.setItem("singh_cart", JSON.stringify(cart));
  }, [cart]);

  // Sync Auth
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      setUser(firebaseUser);
      if (firebaseUser) {
        // Fetch or create user document in Firestore
        const userDocRef = doc(db, "users", firebaseUser.uid);
        const userSnap = await getDoc(userDocRef);
        
        if (userSnap.exists()) {
          setUserData(userSnap.data() as any);
        } else {
          // Initialize new premium user values
          const initialData = {
            fullName: firebaseUser.displayName || "Singh Patron",
            phone: firebaseUser.phoneNumber || "+91 99999 12345",
            email: firebaseUser.email || "",
            walletBalance: 2500, // Gift balance
            rewardPoints: 350,
            loyaltyTier: "Silver" as const
          };
          await setDoc(userDocRef, initialData);
          setUserData(initialData);
        }
        
        // Fetch User's Orders from Firestore if any
        try {
          const ordersCol = collection(db, "users", firebaseUser.uid, "orders");
          const querySnap = await getDocs(ordersCol);
          const userOrders: Order[] = [];
          querySnap.forEach((doc) => {
            userOrders.push(doc.data() as Order);
          });
          if (userOrders.length > 0) {
            setOrders(userOrders.sort((a,b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()));
          }
        } catch (e) {
          console.error("Error fetching orders:", e);
        }
      } else {
        setUserData(null);
        // Fallback demo orders for guest mode
        const demoOrders = localStorage.getItem("singh_orders");
        if (demoOrders) {
          setOrders(JSON.parse(demoOrders));
        }
      }
    });
    return () => unsubscribe();
  }, []);

  // Trigger simulated status transitions for tracking orders
  useEffect(() => {
    const activeOrder = orders.find(o => o.orderStatus !== "Delivered");
    if (activeOrder) {
      const timer = setTimeout(() => {
        advanceOrderStatusSimulate(activeOrder.id);
      }, 15000); // Advance status every 15s for visual presentation
      return () => clearTimeout(timer);
    }
  }, [orders]);

  const addNotification = (title: string, desc: string) => {
    const newNotif = {
      id: Date.now().toString(),
      title,
      desc,
      time: "Just now",
      read: false
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  const markNotificationsAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  // Cart operations
  const addToCart = (product: Product, qty = 1, size?: string, color?: string) => {
    setCart((prev) => {
      const existingIdx = prev.findIndex(
        (item) => item.product.id === product.id && item.selectedSize === size && item.selectedColor === color
      );
      if (existingIdx > -1) {
        const updated = [...prev];
        updated[existingIdx].quantity += qty;
        return updated;
      }
      return [...prev, { product, quantity: qty, selectedSize: size, selectedColor: color }];
    });
    addNotification("Cart Updated", `${product.name} added to your premium shopping cart.`);
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const updateCartQuantity = (productId: string, qty: number) => {
    if (qty <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.product.id === productId ? { ...item, quantity: qty } : item))
    );
  };

  const clearCart = () => setCart([]);

  const applyCoupon = (code: string) => {
    const codes = ["SINGH10", "PROHARDWARE", "FESTIVE35"];
    if (codes.includes(code.toUpperCase())) {
      setAppliedCoupon(code.toUpperCase());
      addNotification("Coupon Applied", `Congratulations! Coupon ${code.toUpperCase()} successfully applied.`);
      return true;
    }
    return false;
  };

  const removeCoupon = () => setAppliedCoupon(null);

  const verifyPincode = (pin: string) => {
    const validPins = ["110001", "110002", "141001", "141008", "400001", "560001"];
    setPincode(pin);
    const isOk = validPins.includes(pin) || pin.length === 6; // Deliver to all standard 6 digit pincodes
    setIsPincodeVerified(isOk);
    if (isOk) {
      localStorage.setItem("singh_pincode", pin);
    }
    return isOk;
  };

  // Auth Functions
  const loginUser = async (email: string, pass: string) => {
    await signInWithEmailAndPassword(auth, email, pass);
    addNotification("Login Successful", `Welcome back! Seamless synchronized profile is loaded.`);
  };

  const registerUser = async (email: string, pass: string, fullName: string, phone: string) => {
    const cred = await createUserWithEmailAndPassword(auth, email, pass);
    const docRef = doc(db, "users", cred.user.uid);
    const newUserData = {
      fullName,
      phone,
      email,
      walletBalance: 2500, // Signup Reward Bonus
      rewardPoints: 350,
      loyaltyTier: "Silver" as const
    };
    await setDoc(docRef, newUserData);
    setUserData(newUserData);
    addNotification("Welcome Bonus!", "₹2500 Singh Cashback Bonus credited to your new wallet!");
  };

  const logoutUser = async () => {
    await signOut(auth);
    setOrders([]);
    addNotification("Logged Out", "You have successfully signed out of Singh Cycle & Hardware.");
  };

  // Addresses
  const addAddress = (addr: Omit<Address, "id">) => {
    const newAddr: Address = {
      ...addr,
      id: "addr-" + Date.now(),
      gpsCoords: addr.gpsCoords || { lat: 28.6304 + (Math.random() - 0.5) * 0.01, lng: 77.2177 + (Math.random() - 0.5) * 0.01 }
    };
    
    setAddresses(prev => {
      let updated = [...prev];
      if (newAddr.isDefault) {
        updated = updated.map(a => ({ ...a, isDefault: false }));
      }
      updated.push(newAddr);
      localStorage.setItem("singh_addresses", JSON.stringify(updated));
      return updated;
    });
    addNotification("Address Saved", `${newAddr.type} address added successfully.`);
  };

  const deleteAddress = (id: string) => {
    setAddresses(prev => {
      const updated = prev.filter(a => a.id !== id);
      localStorage.setItem("singh_addresses", JSON.stringify(updated));
      return updated;
    });
  };

  const setDefaultAddress = (id: string) => {
    setAddresses(prev => {
      const updated = prev.map(a => ({ ...a, isDefault: a.id === id }));
      localStorage.setItem("singh_addresses", JSON.stringify(updated));
      return updated;
    });
  };

  // Orders
  const placeOrder = async (addressId: string, deliveryOption: string, paymentMethod: string) => {
    const selectAddress = addresses.find(a => a.id === addressId) || addresses[0];
    const subtotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
    
    // Calculations
    let discount = 0;
    if (appliedCoupon === "SINGH10") discount = subtotal * 0.1;
    else if (appliedCoupon === "PROHARDWARE") discount = subtotal * 0.15;
    else if (appliedCoupon === "FESTIVE35") discount = subtotal * 0.35;
    
    const tax = subtotal * 0.18; // 18% GST standard
    const deliveryCharge = subtotal > 1500 ? 0 : 150;
    const total = subtotal - discount + tax + deliveryCharge;

    const orderId = "SCH-" + Math.floor(100000 + Math.random() * 900000);
    const nowStr = new Date().toISOString();

    const newOrder: Order = {
      id: orderId,
      items: [...cart],
      subtotal,
      discount,
      tax,
      deliveryCharge,
      total,
      address: selectAddress,
      deliveryOption,
      deliverySlot: deliverySlot,
      paymentMethod,
      paymentStatus: paymentMethod === "Cash on Delivery" ? "Pending" : "Paid",
      orderStatus: "Order Placed",
      createdAt: nowStr,
      timeline: [
        { status: "Order Placed", date: nowStr, active: true },
        { status: "Confirmed", date: "", active: false },
        { status: "Packed", date: "", active: false },
        { status: "Shipped", date: "", active: false },
        { status: "Out for Delivery", date: "", active: false },
        { status: "Delivered", date: "", active: false },
      ]
    };

    // If logged in, persist order to Firestore
    if (user) {
      try {
        const orderRef = doc(db, "users", user.uid, "orders", orderId);
        await setDoc(orderRef, newOrder);
        
        // Also award reward points (1 reward point per ₹100 spent)
        const earnedPoints = Math.floor(total / 100);
        const userRef = doc(db, "users", user.uid);
        const nextPoints = (userData?.rewardPoints || 0) + earnedPoints;
        const nextBalance = paymentMethod === "Singh Wallet" ? (userData?.walletBalance || 0) - total : (userData?.walletBalance || 0);
        
        let loyaltyTier: "Bronze" | "Silver" | "Gold" | "Platinum" = "Silver";
        if (nextPoints > 2000) loyaltyTier = "Platinum";
        else if (nextPoints > 1000) loyaltyTier = "Gold";
        else if (nextPoints > 500) loyaltyTier = "Silver";
        else loyaltyTier = "Bronze";

        const updatedData = {
          ...userData,
          walletBalance: nextBalance >= 0 ? nextBalance : 0,
          rewardPoints: nextPoints,
          loyaltyTier
        };
        await setDoc(userRef, updatedData);
        setUserData(updatedData as any);
      } catch (e) {
        console.error("Firestore order persistence error:", e);
      }
    } else {
      // Local Guest Orders
      const currentOrders = JSON.parse(localStorage.getItem("singh_orders") || "[]");
      const updatedOrders = [newOrder, ...currentOrders];
      localStorage.setItem("singh_orders", JSON.stringify(updatedOrders));
    }

    setOrders(prev => [newOrder, ...prev]);
    clearCart();
    setAppliedCoupon(null);
    addNotification("Order Confirmed!", `Your order ${orderId} has been successfully placed.`);
    
    return newOrder;
  };

  const reorder = (order: Order) => {
    order.items.forEach(item => {
      addToCart(item.product, item.quantity, item.selectedSize, item.selectedColor);
    });
    addNotification("Items Added", "Previous order items have been repopulated to your cart.");
  };

  const cancelOrder = async (orderId: string) => {
    setOrders(prev => {
      const updated = prev.map(o => {
        if (o.id === orderId) {
          const cancelledOrder = { 
            ...o, 
            orderStatus: "Delivered" as const, // For simpler simulation state
            timeline: o.timeline.map(t => t.status === "Order Placed" ? { ...t, date: "Cancelled" } : t)
          };
          return cancelledOrder;
        }
        return o;
      });
      localStorage.setItem("singh_orders", JSON.stringify(updated));
      return updated;
    });
    addNotification("Order Cancelled", `Order ${orderId} has been successfully cancelled.`);
  };

  async function advanceOrderStatusSimulate(orderId: string) {
    setOrders(prev => {
      const nextOrders = prev.map(o => {
        if (o.id === orderId) {
          const statusCycle: Order["orderStatus"][] = [
            "Order Placed", 
            "Confirmed", 
            "Packed", 
            "Shipped", 
            "Out for Delivery", 
            "Delivered"
          ];
          const currentIdx = statusCycle.indexOf(o.orderStatus);
          if (currentIdx < statusCycle.length - 1) {
            const nextStatus = statusCycle[currentIdx + 1];
            const updatedTimeline = o.timeline.map((t, idx) => {
              if (t.status === nextStatus || idx <= currentIdx + 1) {
                return { ...t, active: true, date: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) };
              }
              return t;
            });
            
            // Trigger alerts
            addNotification("Order Update", `Your order ${orderId} status changed to: ${nextStatus}`);

            const updatedOrder: Order = {
              ...o,
              orderStatus: nextStatus,
              timeline: updatedTimeline
            };

            // Sync to firestore if logged in
            if (user) {
              const orderRef = doc(db, "users", user.uid, "orders", orderId);
              setDoc(orderRef, updatedOrder).catch(console.error);
            }

            return updatedOrder;
          }
        }
        return o;
      });
      return nextOrders;
    });
  }

  // Service Bookings
  const bookService = (booking: Omit<ServiceBooking, "id" | "status">) => {
    const newBooking: ServiceBooking = {
      ...booking,
      id: "SRV-" + Math.floor(100000 + Math.random() * 900000),
      status: "Booked"
    };
    setServiceBookings(prev => {
      const updated = [...prev, newBooking];
      localStorage.setItem("singh_bookings", JSON.stringify(updated));
      return updated;
    });
    addNotification("Service Booked", `Your ${booking.type} has been scheduled for ${booking.date}.`);
  };

  // Custom bike
  const updateCustomBike = (config: Partial<CustomBike>) => {
    setCustomBike(prev => {
      const updated = { ...prev, ...config };
      let base = 35000;
      if (updated.gearSystem.includes("21-Speed")) base += 8000;
      if (updated.gearSystem.includes("9-Speed")) base += 6000;
      if (updated.suspension.includes("Dual")) base += 7000;
      if (updated.wheelSize.includes("29")) base += 3000;
      updated.accessories.forEach(() => { base += 1200; });
      updated.totalPrice = base;
      return updated;
    });
  };

  return (
    <StoreContext.Provider
      value={{
        products,
        cart,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        appliedCoupon,
        applyCoupon,
        removeCoupon,
        pincode,
        isPincodeVerified,
        verifyPincode,
        deliverySlot,
        setDeliverySlot,
        
        user,
        userData,
        loginUser,
        registerUser,
        logoutUser,
        
        addresses,
        addAddress,
        deleteAddress,
        setDefaultAddress,
        
        orders,
        placeOrder,
        reorder,
        cancelOrder,
        advanceOrderStatusSimulate,
        
        serviceBookings,
        bookService,
        
        customBike,
        updateCustomBike,
        
        notifications,
        addNotification,
        markNotificationsAsRead
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const context = useContext(StoreContext);
  if (context === undefined) {
    throw new Error("useStore must be used within a StoreProvider");
  }
  return context;
}
