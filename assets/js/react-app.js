/**
 * HAVEN Luxury Real Estate — React.js Application
 * Dynamic Features:
 * 1. Real Estate Agent Chatbot ("Mayuri Valangar — Senior Architectural Advisor")
 * 2. WhatsApp Direct Inquiry & Floating Widget
 * 3. Exclusive Admin Panel (Strictly restricted to valangarmayuri@gmail.com)
 * 4. Dynamic Property CRUD (Add, Edit, Delete with localStorage persistence)
 * 5. Live Client Inquiries & Tour Bookings
 * 6. Responsive Filter Engine, Wishlist & EMI Calculator
 */

const { useState, useEffect, useMemo, useRef } = React;

// Firebase Helper & Constants
const fb = window.havenFirebase;
const HAVEN_WHATSAPP_NUMBER = "919876543210";
const AUTHORIZED_ADMIN_EMAIL = fb ? fb.ADMIN_EMAIL : "valangarmayuri@gmail.com";

// Native SVG Icon Component to avoid DOM mutation conflicts with React reconciliation
function Icon({ name, size = 18, color = "currentColor", style = {}, fill = "none", className = "" }) {
  const icons = {
    "heart": (
      <svg width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={style}>
        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>
      </svg>
    ),
    "message-circle": (
      <svg width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={style}>
        <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>
      </svg>
    ),
    "shield-check": (
      <svg width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={style}>
        <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>
        <path d="m9 12 2 2 4-4"/>
      </svg>
    ),
    "shield": (
      <svg width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={style}>
        <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>
      </svg>
    ),
    "menu": (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={style}>
        <line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/>
      </svg>
    ),
    "x": (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={style}>
        <path d="M18 6 6 18"/><path d="m6 6 12 12"/>
      </svg>
    ),
    "arrow-right": (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={style}>
        <path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>
      </svg>
    ),
    "arrow-up-right": (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={style}>
        <path d="M7 7h10v10"/><path d="M7 17 17 7"/>
      </svg>
    ),
    "sparkles": (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={style}>
        <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/>
      </svg>
    ),
    "search": (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={style}>
        <circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>
      </svg>
    ),
    "map-pin": (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={style}>
        <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>
      </svg>
    ),
    "layout-grid": (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={style}>
        <rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>
      </svg>
    ),
    "rotate-ccw": (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={style}>
        <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>
      </svg>
    ),
    "compass": (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={style}>
        <circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>
      </svg>
    ),
    "send": (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={style}>
        <path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>
      </svg>
    ),
    "lock": (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={style}>
        <rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
      </svg>
    ),
    "key": (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={style}>
        <circle cx="7.5" cy="15.5" r="5.5"/><path d="m21 2-9.6 9.6"/><path d="m15.5 7.5 3 3L22 7l-3-3"/>
      </svg>
    ),
    "log-out": (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={style}>
        <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/>
      </svg>
    ),
    "list": (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={style}>
        <line x1="8" x2="21" y1="6" y2="6"/><line x1="8" x2="21" y1="12" y2="12"/><line x1="8" x2="21" y1="18" y2="18"/><line x1="3" x2="3.01" y1="6" y2="6"/><line x1="3" x2="3.01" y1="12" y2="12"/><line x1="3" x2="3.01" y1="18" y2="18"/>
      </svg>
    ),
    "plus-circle": (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={style}>
        <circle cx="12" cy="12" r="10"/><path d="M8 12h8"/><path d="M12 8v8"/>
      </svg>
    ),
    "plus": (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={style}>
        <path d="M5 12h14"/><path d="M12 5v14"/>
      </svg>
    ),
    "calendar": (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={style}>
        <rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/>
      </svg>
    ),
    "bar-chart-2": (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={style}>
        <line x1="18" x2="18" y1="20" y2="10"/><line x1="12" x2="12" y1="20" y2="4"/><line x1="6" x2="6" y1="20" y2="14"/>
      </svg>
    ),
    "check": (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={style}>
        <polyline points="20 6 9 17 4 12"/>
      </svg>
    ),
    "check-circle": (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={style}>
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>
      </svg>
    ),
    "trash-2": (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={style}>
        <path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/>
      </svg>
    ),
    "alert-triangle": (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={style}>
        <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><line x1="12" x2="12" y1="9" y2="13"/><line x1="12" x2="12.01" y1="17" y2="17"/>
      </svg>
    )
  };

  const iconEl = icons[name] || null;
  if (!iconEl) return null;
  return className ? (
    <span className={className} style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", lineHeight: 0 }}>
      {iconEl}
    </span>
  ) : iconEl;
}

// Initial Demo Inquiries
const INITIAL_INQUIRIES = [
  {
    id: "inq-1",
    clientName: "Rajesh Parekh",
    phone: "+91 98251 22334",
    email: "rajesh.parekh@diamondcorridor.in",
    propertyName: "The Glass Pavilion & Twilight Estate",
    city: "Surat",
    tourType: "In-Person VIP Tour",
    date: "2026-11-30",
    timeSlot: "Twilight / Golden Hour (5 PM)",
    notes: "Interested in private riverfront orientation and smart home inspection.",
    createdAt: "2026-11-26 15:40"
  },
  {
    id: "inq-2",
    clientName: "Dr. Ananya Mehta",
    phone: "+91 99090 44556",
    email: "ananya.mehta@healthtech.com",
    propertyName: "The Sky Atrium Penthouse",
    city: "Mumbai",
    tourType: "In-Person VIP Tour",
    date: "2026-12-02",
    timeSlot: "Morning (10 AM)",
    notes: "Requires private elevator and helipad access confirmation.",
    createdAt: "2026-11-27 10:15"
  }
];

function HavenApp() {
  // --- Core State (Cloud Firestore + Fallback) ---
  const [properties, setProperties] = useState(PROPERTIES_DATA);
  const [cloudEmpty, setCloudEmpty] = useState(false);
  const [inquiries, setInquiries] = useState([]);

  const [wishlist, setWishlist] = useState(() => {
    const saved = localStorage.getItem("haven_wishlist");
    return saved ? JSON.parse(saved) : ["haven-01", "haven-03"];
  });

  // --- Filter State ---
  const [purpose, setPurpose] = useState("all"); // "all", "buy", "rent"
  const [selectedCity, setSelectedCity] = useState("all");
  const [selectedType, setSelectedType] = useState("all");
  const [selectedBeds, setSelectedBeds] = useState("all");
  const [selectedPriceRange, setSelectedPriceRange] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("featured");
  const [viewMode, setViewMode] = useState("grid"); // "grid" or "map"

  // --- Modals State ---
  const [activeProperty, setActiveProperty] = useState(null);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeGalleryIndex, setActiveGalleryIndex] = useState(0);

  // --- Admin Security State (Real Firebase Auth) ---
  const [adminUser, setAdminUser] = useState(null);
  const [adminEmailInput, setAdminEmailInput] = useState("");
  const [adminPassInput, setAdminPassInput] = useState("");
  const [adminAuthError, setAdminAuthError] = useState("");
  const [adminAuthStatus, setAdminAuthStatus] = useState("");
  const [adminBusy, setAdminBusy] = useState(false);
  const [adminActiveTab, setAdminActiveTab] = useState("properties"); // "properties", "add", "inquiries", "analytics"

  // --- Add/Edit Property Form State ---
  const [newProp, setNewProp] = useState({
    name: "",
    tagline: "",
    price: "",
    purpose: "buy",
    type: "Modern Villa",
    city: "Surat",
    locality: "",
    address: "",
    bedrooms: "4",
    bathrooms: "4",
    areaSqFt: "5500",
    yearBuilt: "2025",
    facing: "East",
    parking: "3 Cars",
    furnishing: "Fully Furnished Designer",
    reraId: "PR/GJ/2026/001",
    imageUrl: "assets/images/hero-villa.jpg",
    description: "",
    amenities: "Private Heated Infinity Pool, Smart Creston Home Automation, Italian Marble, Wine Cellar",
    featured: true,
    exclusive: true,
    lifestyle: "Private Retreats"
  });

  // --- Chatbot State ---
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState([
    {
      sender: "agent",
      text: "Namaste! I am Mayuri Valangar, Senior Architectural Advisor at HAVEN. Welcome to our private collection.",
      propertyCard: null
    },
    {
      sender: "agent",
      text: "Are you searching for a luxury villa in Dumas Surat, a cantilever retreat in Ahmedabad, or a sea-facing penthouse in Mumbai?",
      propertyCard: null
    }
  ]);
  const [chatInput, setChatInput] = useState("");

  // --- Toast Notification ---
  const [toast, setToast] = useState({ show: false, message: "" });
  const showToast = (message) => {
    setToast({ show: true, message });
    setTimeout(() => setToast({ show: false, message: "" }), 3500);
  };

  // Secret Admin Access via URL hash (#admin) or Keyboard Shortcut (Ctrl+Shift+A)
  useEffect(() => {
    const checkHash = () => {
      if (window.location.hash === "#admin" || window.location.hash === "#/admin") {
        setIsAdminOpen(true);
      }
    };
    checkHash();
    window.addEventListener("hashchange", checkHash);

    const handleKeyDown = (e) => {
      if ((e.ctrlKey && e.shiftKey && (e.key === 'A' || e.key === 'a')) || (e.altKey && (e.key === 'a' || e.key === 'A'))) {
        e.preventDefault();
        setIsAdminOpen(true);
        showToast("Executive Admin Portal Access");
      }
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("hashchange", checkHash);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);
  // Real Firebase Auth State Listener
  useEffect(() => {
    if (!fb) return;
    const unsub = fb.onAdminAuthChange((user) => {
      setAdminUser(user);
    });
    return () => unsub();
  }, []);

  // Real-time Properties Listener from Cloud Firestore (falls back to sample data until seeded)
  useEffect(() => {
    if (!fb) return;
    const unsub = fb.subscribeProperties(
      (list, isEmpty) => {
        setCloudEmpty(isEmpty);
        if (!isEmpty && list.length > 0) {
          setProperties(list);
        } else {
          setProperties(PROPERTIES_DATA);
        }
      },
      (err) => {
        console.warn("Using fallback sample data:", err && err.message);
        setProperties(PROPERTIES_DATA);
      }
    );
    return () => unsub();
  }, []);

  // Real-time Client Inquiries Listener (Admin Only)
  useEffect(() => {
    if (!fb || !adminUser) {
      setInquiries([]);
      return;
    }
    const unsub = fb.subscribeInquiries(
      (list) => setInquiries(list),
      (err) => showToast(fb.formatFirestoreError(err))
    );
    return () => unsub();
  }, [adminUser]);

  // Persist Wishlist locally per shopper device
  useEffect(() => {
    localStorage.setItem("haven_wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  // Navbar Scroll
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Stats Counter on Scroll
  // (Pure React icons used, zero external DOM mutation)

  // --- Filtered Properties ---
  const filteredProperties = useMemo(() => {
    let result = [...properties];

    if (purpose !== "all") {
      result = result.filter(p => p.purpose === purpose);
    }
    if (selectedCity !== "all") {
      result = result.filter(p => p.city.toLowerCase() === selectedCity.toLowerCase());
    }
    if (selectedType !== "all") {
      result = result.filter(p => p.type.toLowerCase() === selectedType.toLowerCase());
    }
    if (selectedBeds !== "all") {
      const b = parseInt(selectedBeds, 10);
      result = b === 5 ? result.filter(p => p.bedrooms >= 5) : result.filter(p => p.bedrooms === b);
    }
    if (selectedPriceRange === "under-10cr") {
      result = result.filter(p => p.price < 100000000);
    } else if (selectedPriceRange === "10cr-20cr") {
      result = result.filter(p => p.price >= 100000000 && p.price <= 200000000);
    } else if (selectedPriceRange === "above-20cr") {
      result = result.filter(p => p.price > 200000000);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.locality.toLowerCase().includes(q) ||
        p.city.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q) ||
        p.type.toLowerCase().includes(q)
      );
    }

    if (sortBy === "price-asc") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-desc") {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === "area-desc") {
      result.sort((a, b) => b.areaSqFt - a.areaSqFt);
    } else {
      result.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
    }

    return result;
  }, [properties, purpose, selectedCity, selectedType, selectedBeds, selectedPriceRange, searchQuery, sortBy]);

  // Leaflet Map sync
  const mapRef = useRef(null);
  const leafletInstance = useRef(null);
  const markersRef = useRef([]);

  useEffect(() => {
    if (viewMode === "map" && mapRef.current) {
      if (!leafletInstance.current) {
        leafletInstance.current = L.map(mapRef.current).setView([21.6, 72.8], 7);
        L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
          attribution: '&copy; OpenStreetMap & CartoDB',
          maxZoom: 18
        }).addTo(leafletInstance.current);
      }

      // Clear existing markers
      markersRef.current.forEach(m => leafletInstance.current.removeLayer(m));
      markersRef.current = [];

      const bounds = [];
      filteredProperties.forEach(prop => {
        if (!prop.coordinates) return;

        const customIcon = L.divIcon({
          className: 'custom-gold-marker',
          html: `
            <div style="background:#162C27; border:2px solid #B78B5C; color:#FAF9F6; font-family:'Playfair Display',serif; font-size:11px; font-weight:600; padding:4px 8px; border-radius:4px; box-shadow:0 4px 15px rgba(0,0,0,0.4); white-space:nowrap; display:flex; align-items:center; gap:4px;">
              <span style="display:inline-block; width:6px; height:6px; background:#B78B5C; border-radius:50%;"></span>
              ${prop.priceDisplay}
            </div>
          `,
          iconSize: [80, 28],
          iconAnchor: [40, 14]
        });

        const marker = L.marker([prop.coordinates.lat, prop.coordinates.lng], { icon: customIcon })
          .addTo(leafletInstance.current);

        marker.on('click', () => {
          setActiveProperty(prop);
          setActiveGalleryIndex(0);
        });

        markersRef.current.push(marker);
        bounds.push([prop.coordinates.lat, prop.coordinates.lng]);
      });

      if (bounds.length > 0) {
        leafletInstance.current.fitBounds(bounds, { padding: [50, 50], maxZoom: 12 });
      }

      setTimeout(() => {
        leafletInstance.current?.invalidateSize();
      }, 200);
    }
  }, [viewMode, filteredProperties]);

  // Wishlist Toggle
  const toggleWishlist = (id, e) => {
    if (e) e.stopPropagation();
    if (wishlist.includes(id)) {
      setWishlist(wishlist.filter(item => item !== id));
      showToast("Removed from your saved portfolio");
    } else {
      setWishlist([...wishlist, id]);
      const prop = properties.find(p => p.id === id);
      showToast(`Saved "${prop ? prop.name : 'Estate'}" to your portfolio`);
    }
  };

  // WhatsApp Link Helper
  const getWhatsAppLink = (prop = null) => {
    let msg = "Hello Mayuri, I am contacting you through the HAVEN Luxury Portal.";
    if (prop) {
      msg = `Hello Mayuri, I am interested in ${prop.name} located in ${prop.locality}, ${prop.city} (${prop.priceDisplay}). Please share the private architectural dossier and showing availability.`;
    }
    return `https://wa.me/${HAVEN_WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
  };

  // --- Chatbot Processing Logic ---
  const handleChatSubmit = (e) => {
    if (e) e.preventDefault();
    const query = chatInput.trim();
    if (!query) return;

    // Add user message
    const newMessages = [...chatMessages, { sender: "user", text: query, propertyCard: null }];
    setChatMessages(newMessages);
    setChatInput("");

    // Simulate Advisor Reply
    setTimeout(() => {
      const qLower = query.toLowerCase();
      let replyText = "";
      let matchedProp = null;

      if (qLower.includes("surat") || qLower.includes("dumas") || qLower.includes("vesu")) {
        matchedProp = properties.find(p => p.city.toLowerCase() === "surat");
        replyText = "In Surat, our crowning jewel is The Glass Pavilion along Dumas Road—a cantilevered architectural masterpiece with private infinity pool and botanical grove. Here are the details:";
      } else if (qLower.includes("mumbai") || qLower.includes("worli") || qLower.includes("penthouse") || qLower.includes("sea")) {
        matchedProp = properties.find(p => p.city.toLowerCase() === "mumbai");
        replyText = "For Mumbai waterfront living, The Sky Atrium Penthouse in Worli Sea Face offers direct 270-degree Arabian ocean vistas and a private plunge pool:";
      } else if (qLower.includes("ahmedabad") || qLower.includes("sindhu") || qLower.includes("bodakdev")) {
        matchedProp = properties.find(p => p.city.toLowerCase() === "ahmedabad");
        replyText = "In Ahmedabad, Aethelgard Forest Cantilever Residence off SBR is an international award-winner with reflecting pools and pine groves:";
      } else if (qLower.includes("vadodara") || qLower.includes("alkapuri")) {
        matchedProp = properties.find(p => p.city.toLowerCase() === "vadodara");
        replyText = "In Vadodara's prestigious Alkapuri, The Zen Courtyard Villa combines Burma teak with peaceful koi ponds and manicured lawns:";
      } else if (qLower.includes("whatsapp") || qLower.includes("contact") || qLower.includes("call")) {
        replyText = "You can chat with me directly on WhatsApp at +91 98765 43210. I am available 24/7 for discreet client inquiries.";
      } else if (qLower.includes("tour") || qLower.includes("visit") || qLower.includes("showing")) {
        replyText = "I would be honored to host you for a private showing. You can select any estate on the site, click 'View Details' and choose your preferred date and time slot!";
      } else if (qLower.includes("price") || qLower.includes("cost") || qLower.includes("crore")) {
        replyText = "Our curated estates range from ₹3.85 Crore designer lofts up to ₹45.00 Crore heritage havelis. Would you like me to filter properties within a specific budget?";
      } else {
        replyText = "Thank you for inquiring. I can arrange an architectural brochure, calculate custom mortgage schedules, or host a discrete walkthrough. Which city or architectural style speaks to you?";
      }

      setChatMessages(prev => [
        ...prev,
        {
          sender: "agent",
          text: replyText,
          propertyCard: matchedProp
        }
      ]);
    }, 700);
  };

  const handleChipClick = (promptText) => {
    setTimeout(() => {
      // Trigger submission with clicked prompt
      setChatMessages(prev => [...prev, { sender: "user", text: promptText, propertyCard: null }]);
      
      const qLower = promptText.toLowerCase();
      setTimeout(() => {
        let reply = "";
        let matched = null;
        if (qLower.includes("surat")) {
          matched = properties.find(p => p.city === "Surat");
          reply = "The Glass Pavilion on Dumas Road is our flagship Surat residence, conceived in steel and acoustic glass:";
        } else if (qLower.includes("mumbai")) {
          matched = properties.find(p => p.city === "Mumbai");
          reply = "Our premier Mumbai asset is The Sky Atrium Penthouse overlooking Worli Sea Face:";
        } else if (qLower.includes("ahmedabad")) {
          matched = properties.find(p => p.city === "Ahmedabad");
          reply = "Aethelgard Residence in Ahmedabad embodies Scandinavian minimal cantilever architecture:";
        } else if (qLower.includes("tour")) {
          reply = "To schedule a private showing, simply click 'View Details' on any property and fill in your preferred date and time.";
        } else if (qLower.includes("whatsapp")) {
          reply = "Opening WhatsApp connection with Mayuri Valangar...";
          window.open(getWhatsAppLink(), "_blank");
        }
        setChatMessages(prev => [...prev, { sender: "agent", text: reply, propertyCard: matched }]);
      }, 600);
    }, 50);
  };

  // --- Admin Security Handler (Real Google Firebase Auth — strictly valangarmayuri@gmail.com) ---
  const handleAdminLogin = async (e) => {
    e.preventDefault();
    setAdminAuthError("");
    setAdminAuthStatus("");
    if (!fb) {
      setAdminAuthError("Firebase is not connected. Please check your internet connection and refresh.");
      return;
    }

    setAdminBusy(true);
    try {
      await fb.signInAdmin(adminEmailInput, adminPassInput);
      setAdminEmailInput("");
      setAdminPassInput("");
      showToast(`Authenticated as Administrator: ${AUTHORIZED_ADMIN_EMAIL}`);
    } catch (err) {
      setAdminAuthError(fb.formatAuthError(err));
      setAdminPassInput("");
    } finally {
      setAdminBusy(false);
    }
  };

  const handleAdminForgotPassword = async () => {
    setAdminAuthError("");
    setAdminAuthStatus("");
    if (!fb) return;
    const targetEmail = (adminEmailInput || AUTHORIZED_ADMIN_EMAIL).trim().toLowerCase();
    if (targetEmail !== AUTHORIZED_ADMIN_EMAIL) {
      setAdminAuthError(`Password reset is restricted to ${AUTHORIZED_ADMIN_EMAIL}.`);
      return;
    }
    setAdminBusy(true);
    try {
      await fb.sendAdminPasswordReset(targetEmail);
      setAdminAuthStatus(`Password reset link sent to ${targetEmail}. Check your Gmail inbox.`);
    } catch (err) {
      setAdminAuthError(fb.formatAuthError(err));
    } finally {
      setAdminBusy(false);
    }
  };

  const handleAdminLogout = async () => {
    if (fb) await fb.signOutAdmin();
    setAdminUser(null);
    setAdminAuthStatus("");
    setAdminAuthError("");
    showToast("Admin session ended safely.");
  };

  const handleSeedCloudProperties = async () => {
    if (!fb) return;
    setAdminBusy(true);
    try {
      const count = await fb.seedSampleProperties(PROPERTIES_DATA);
      showToast(`Uploaded ${count} sample estates to Cloud Firestore!`);
    } catch (err) {
      showToast(fb.formatFirestoreError(err));
    } finally {
      setAdminBusy(false);
    }
  };

  // --- Admin Property CRUD (Cloud Firestore) ---
  const handleAddPropertySubmit = async (e) => {
    e.preventDefault();
    if (!fb) {
      showToast("Firebase is not connected.");
      return;
    }

    const priceNum = parseFloat(newProp.price);
    if (!priceNum || priceNum <= 0) {
      showToast("Please enter a valid numerical price in INR.");
      return;
    }
    const priceDisplayStr = priceNum >= 10000000 
      ? `₹${(priceNum / 10000000).toFixed(2)} Cr`
      : `₹${(priceNum / 100000).toFixed(2)} Lakh`;

    const created = {
      id: `haven-custom-${Date.now()}`,
      name: newProp.name.trim(),
      tagline: newProp.tagline.trim() || "Bespoke architectural residence",
      featured: newProp.featured,
      exclusive: newProp.exclusive,
      lifestyle: newProp.lifestyle,
      purpose: newProp.purpose,
      type: newProp.type,
      price: priceNum,
      priceDisplay: priceDisplayStr,
      rentPriceDisplay: newProp.purpose === "rent" ? priceDisplayStr + " / mo" : null,
      city: newProp.city,
      locality: newProp.locality.trim(),
      address: newProp.address.trim() || `${newProp.locality.trim()}, ${newProp.city}, ${newProp.city === "Mumbai" ? "Maharashtra" : "Gujarat"}`,
      bedrooms: parseInt(newProp.bedrooms, 10) || 4,
      bathrooms: parseInt(newProp.bathrooms, 10) || 4,
      areaSqFt: parseInt(newProp.areaSqFt, 10) || 4000,
      yearBuilt: parseInt(newProp.yearBuilt, 10) || 2026,
      facing: newProp.facing,
      parking: newProp.parking,
      furnishing: newProp.furnishing,
      reraId: newProp.reraId,
      coordinates: newProp.city === "Surat" ? { lat: 21.1702, lng: 72.8311 } :
                   newProp.city === "Ahmedabad" ? { lat: 23.0225, lng: 72.5714 } :
                   newProp.city === "Mumbai" ? { lat: 19.0760, lng: 72.8777 } :
                   { lat: 22.3072, lng: 73.1812 },
      images: [newProp.imageUrl.trim() || "assets/images/hero-villa.jpg", "assets/images/featured-villa.jpg"],
      description: newProp.description.trim() || "An exceptional private architectural residence added via HAVEN Executive Portal.",
      amenities: newProp.amenities.split(",").map(a => a.trim()).filter(Boolean),
      floorPlan: {
        levels: 2,
        rooms: `${newProp.bedrooms} Bedrooms + Private Living Pavilion`,
        highlights: "Grand cantilevered terraces and natural cross-ventilation"
      },
      nearby: [
        { name: "Executive Club", distance: "2 km", time: "5 mins" },
        { name: "Airport", distance: "8 km", time: "15 mins" }
      ]
    };

    setAdminBusy(true);
    try {
      await fb.saveProperty(created);
      setAdminActiveTab("properties");
      showToast(`Estate "${created.name}" published live to Cloud Firestore!`);

      // Reset Form
      setNewProp({
        name: "",
        tagline: "",
        price: "",
        purpose: "buy",
        type: "Modern Villa",
        city: "Surat",
        locality: "",
        address: "",
        bedrooms: "4",
        bathrooms: "4",
        areaSqFt: "5500",
        yearBuilt: "2026",
        facing: "East",
        parking: "3 Cars",
        furnishing: "Fully Furnished Designer",
        reraId: "PR/GJ/2026/001",
        imageUrl: "assets/images/hero-villa.jpg",
        description: "",
        amenities: "Private Heated Infinity Pool, Smart Creston Home Automation, Italian Marble, Wine Cellar",
        featured: true,
        exclusive: true,
        lifestyle: "Private Retreats"
      });
    } catch (err) {
      showToast(fb.formatFirestoreError(err));
    } finally {
      setAdminBusy(false);
    }
  };

  const handleDeleteProperty = async (id, name) => {
    if (!fb || !window.confirm(`Are you sure you want to permanently remove "${name}" from the live cloud portfolio?`)) return;
    try {
      await fb.deleteProperty(id);
      showToast(`Removed "${name}" from Cloud Firestore.`);
    } catch (err) {
      showToast(fb.formatFirestoreError(err));
    }
  };

  const handleToggleFeatured = async (prop) => {
    if (!fb) return;
    try {
      await fb.updateProperty(prop.id, { featured: !prop.featured });
      showToast("Updated featured status in cloud.");
    } catch (err) {
      showToast(fb.formatFirestoreError(err));
    }
  };

  // Schedule Showing Submission from Details modal (Saved to Cloud Firestore)
  const handleShowingSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;
    const clientName = form.clientName.value.trim();
    const phone = form.clientPhone.value.trim();
    const date = form.tourDate.value;
    const timeSlot = form.timeSlot.value;
    const tourType = form.tourType.value;
    const notes = form.notes.value.trim();

    if (!fb) {
      showToast("Cloud database unavailable. Please try WhatsApp instead.");
      return;
    }

    const newInquiry = {
      clientName,
      phone,
      email: "",
      propertyId: activeProperty?.id || "",
      propertyName: activeProperty?.name || "Private Estate",
      city: activeProperty?.city || "Gujarat",
      tourType,
      date,
      timeSlot,
      notes
    };

    try {
      await fb.addInquiry(newInquiry);
      showToast(`Showing confirmed for ${clientName}! Our advisor will contact you soon.`);
      form.reset();
    } catch (err) {
      showToast(fb.formatFirestoreError(err));
    }
  };

  // --- Calculations for EMI ---
  const [calcLoan, setCalcLoan] = useState(100000000);
  const [calcRate, setCalcRate] = useState(8.5);
  const [calcYears, setCalcYears] = useState(20);

  useEffect(() => {
    if (activeProperty) {
      setCalcLoan(Math.round(activeProperty.price * 0.8));
    }
  }, [activeProperty]);

  const calculatedEMI = useMemo(() => {
    const P = calcLoan;
    const r = calcRate / (12 * 100);
    const n = calcYears * 12;
    if (P <= 0 || r <= 0 || n <= 0) return 0;
    const emi = (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    return isNaN(emi) ? 0 : Math.round(emi);
  }, [calcLoan, calcRate, calcYears]);

  // Total Portfolio Value Calculation for Admin
  const totalPortfolioValueCr = useMemo(() => {
    const total = properties.reduce((acc, p) => acc + (p.price || 0), 0);
    return (total / 10000000).toFixed(2);
  }, [properties]);

  return (
    <div>
      {/* ====================================================================
          1. NAVBAR
          ==================================================================== */}
      <nav className={`haven-navbar ${scrolled ? 'scrolled' : ''}`} id="navbar">
        <div className="container nav-container">
          <a href="#hero" className="brand-logo">
            <div className="brand-monogram">H</div>
            <div className="brand-text">
              <span className="brand-name">HAVEN</span>
              <span className="brand-tag">Architectural Estates</span>
            </div>
          </a>

          <ul className="nav-menu">
            <li><a href="#hero" className="nav-link active">Home</a></li>
            <li><a href="#explore" className="nav-link" onClick={() => setPurpose("buy")}>Buy</a></li>
            <li><a href="#explore" className="nav-link" onClick={() => setPurpose("rent")}>Rent</a></li>
            <li><a href="#featured" className="nav-link">Projects</a></li>
            <li><a href="#lifestyles" className="nav-link">Explore</a></li>
            <li><a href="#editorial" className="nav-link">About</a></li>
          </ul>

          <div className="nav-actions">
            {/* Direct WhatsApp Button in Navbar */}
            <a 
              href={getWhatsAppLink()} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="btn-whatsapp-card"
              title="Chat with Mayuri Valangar on WhatsApp"
            >
              <Icon name="message-circle" style={{  width: 15, height: 15  }} />
              <span>WhatsApp</span>
            </a>

            {/* Wishlist Button */}
            <button className="wishlist-btn-nav" onClick={() => setIsWishlistOpen(true)} title="View Saved Portfolio">
              <Icon name="heart" style={{  width: 18, height: 18  }} />
              <span className="wishlist-badge-count">{wishlist.length}</span>
            </button>

            {/* Customer Contact / Explore Button (Admin is hidden from normal customers) */}
            <a 
              href="#explore" 
              className="btn-nav-auth"
              style={{ textDecoration: "none" }}
            >
              <span>Explore Estates</span>
            </a>

            {/* Mobile Hamburger */}
            <button className="hamburger-btn" onClick={() => setIsMobileMenuOpen(true)}>
              <Icon name="menu" style={{  width: 24, height: 24  }} />
            </button>
          </div>
        </div>
      </nav>

      {/* ====================================================================
          2. MOBILE MENU DRAWER
          ==================================================================== */}
      <div className={`mobile-drawer-overlay ${isMobileMenuOpen ? 'active' : ''}`} onClick={() => setIsMobileMenuOpen(false)}></div>
      <aside className={`mobile-drawer ${isMobileMenuOpen ? 'active' : ''}`}>
        <div>
          <div className="mobile-drawer-header">
            <div className="brand-logo">
              <div className="brand-monogram">H</div>
              <div className="brand-text">
                <span className="brand-name">HAVEN</span>
                <span className="brand-tag">Estates</span>
              </div>
            </div>
            <button onClick={() => setIsMobileMenuOpen(false)} style={{ color: "var(--haven-white)", padding: "0.5rem" }}>
              <Icon name="x" style={{  width: 24, height: 24  }} />
            </button>
          </div>

          <ul className="mobile-nav-links">
            <li><a href="#hero" onClick={() => setIsMobileMenuOpen(false)}>Home</a></li>
            <li><a href="#explore" onClick={() => { setPurpose("buy"); setIsMobileMenuOpen(false); }}>Buy Properties</a></li>
            <li><a href="#explore" onClick={() => { setPurpose("rent"); setIsMobileMenuOpen(false); }}>Lease / Rent</a></li>
            <li><a href="#featured" onClick={() => setIsMobileMenuOpen(false)}>Featured Estates</a></li>
            <li><a href="#lifestyles" onClick={() => setIsMobileMenuOpen(false)}>Lifestyles</a></li>
            <li><a href="#editorial" onClick={() => setIsMobileMenuOpen(false)}>About HAVEN</a></li>
          </ul>
        </div>

        <div>
          <a 
            href={getWhatsAppLink()} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="btn-primary" 
            style={{ width: "100%", justifyContent: "center", marginBottom: "0.8rem", background: "#25D366", color: "#fff", border: "none" }}
          >
            <Icon name="message-circle" style={{  width: 16, height: 16  }} />
            <span>Chat on WhatsApp</span>
          </a>
          <a 
            href="#explore"
            className="btn-dark" 
            style={{ width: "100%", justifyContent: "center", textDecoration: "none" }}
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <span>Explore Collection</span>
          </a>
        </div>
      </aside>

      {/* ====================================================================
          3. HERO SECTION
          ==================================================================== */}
      <header className="hero-section" id="hero">
        <div className="hero-background-wrapper">
          <img src="assets/images/hero-villa.jpg" alt="HAVEN Luxury Glass Pavilion" className="hero-background-img" />
          <div className="hero-overlay-gradient"></div>
        </div>

        <div className="container hero-content">
          <div className="hero-subbadge">
            <span className="dot"></span>
            <span>Architectural Real Estate • Surat • Ahmedabad • Mumbai • Vadodara</span>
          </div>

          <h1 className="hero-title">
            Find a place where life <em>feels different.</em>
          </h1>

          <p className="hero-subtitle">
            Discover thoughtfully designed homes, extraordinary spaces and places worth calling your own.
          </p>

          <div className="hero-cta-group">
            <a href="#explore" className="btn-primary">
              <span>Explore Properties</span>
              <Icon name="arrow-right" style={{  width: 18, height: 18  }} />
            </a>
            <a href="#featured" className="btn-secondary">
              <Icon name="sparkles" style={{  width: 18, height: 18  }} />
              <span>Discover Our Collection</span>
            </a>
          </div>

          {/* Interactive Hero Search Bar */}
          <div className="hero-search-container">
            <div className="search-toggle-tabs">
              <button className={`search-toggle-btn ${purpose === 'buy' ? 'active' : ''}`} onClick={() => setPurpose("buy")}>Buy</button>
              <button className={`search-toggle-btn ${purpose === 'rent' ? 'active' : ''}`} onClick={() => setPurpose("rent")}>Rent</button>
              <button className={`search-toggle-btn ${purpose === 'all' ? 'active' : ''}`} onClick={() => setPurpose("all")}>All</button>
            </div>

            <form className="search-grid" onSubmit={(e) => { e.preventDefault(); document.getElementById("explore")?.scrollIntoView({ behavior: "smooth" }); }}>
              <div className="search-field">
                <label>Location</label>
                <select value={selectedCity} onChange={(e) => setSelectedCity(e.target.value)}>
                  <option value="all">All Locations</option>
                  <option value="Surat">Surat, Gujarat</option>
                  <option value="Ahmedabad">Ahmedabad, Gujarat</option>
                  <option value="Mumbai">Mumbai, Maharashtra</option>
                  <option value="Vadodara">Vadodara, Gujarat</option>
                </select>
              </div>

              <div className="search-field">
                <label>Property Type</label>
                <select value={selectedType} onChange={(e) => setSelectedType(e.target.value)}>
                  <option value="all">All Architectures</option>
                  <option value="Modern Villa">Modern Villa</option>
                  <option value="Penthouse">Sky Penthouse</option>
                  <option value="Heritage Haveli">Heritage Haveli</option>
                  <option value="Architectural Studio">Architectural Studio</option>
                </select>
              </div>

              <div className="search-field">
                <label>Price Range</label>
                <select value={selectedPriceRange} onChange={(e) => setSelectedPriceRange(e.target.value)}>
                  <option value="all">Any Budget</option>
                  <option value="under-10cr">Under ₹10 Crore</option>
                  <option value="10cr-20cr">₹10 Cr – ₹20 Crore</option>
                  <option value="above-20cr">₹20 Crore +</option>
                </select>
              </div>

              <div className="search-field">
                <label>Bedrooms</label>
                <select value={selectedBeds} onChange={(e) => setSelectedBeds(e.target.value)}>
                  <option value="all">Any Bedrooms</option>
                  <option value="3">3 BHK</option>
                  <option value="4">4 BHK</option>
                  <option value="5">5+ BHK</option>
                </select>
              </div>

              <div className="search-btn-col">
                <button type="submit" className="btn-primary" style={{ width: "100%", height: "100%", minHeight: 52 }}>
                  <Icon name="search" style={{  width: 18, height: 18  }} />
                  <span>Search</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </header>

      {/* ====================================================================
          4. STATISTICS SECTION
          ==================================================================== */}
      <section className="stats-section" id="stats">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-item">
              <div className="stat-number">2,400+</div>
              <div className="stat-label">Properties Curated</div>
              <p className="stat-desc">Exclusive architectural portfolios</p>
            </div>
            <div className="stat-item">
              <div className="stat-number">120+</div>
              <div className="stat-label">Prime Locations</div>
              <p className="stat-desc">Across Gujarat & Western India</p>
            </div>
            <div className="stat-item">
              <div className="stat-number">850+</div>
              <div className="stat-label">Happy Clients</div>
              <p className="stat-desc">Discerning homeowners & investors</p>
            </div>
            <div className="stat-item">
              <div className="stat-number">98%</div>
              <div className="stat-label">Satisfaction Index</div>
              <p className="stat-desc">Unmatched advisory & privacy</p>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          5. FEATURED PROPERTIES
          ==================================================================== */}
      <section className="section-padding" id="featured">
        <div className="container">
          <div className="section-header">
            <div className="section-title-wrap">
              <span className="badge-tag">Curated Portfolio</span>
              <h2 className="section-title">Featured Private Estates</h2>
              <p className="section-subtitle">
                Handpicked architectural masterpieces embodying purity of form, exceptional light, and rare craftsmanship.
              </p>
            </div>
            <a href="#explore" className="btn-dark">
              <span>See All Properties</span>
              <Icon name="arrow-up-right" style={{  width: 18, height: 18  }} />
            </a>
          </div>

          <div className="properties-grid">
            {properties.filter(p => p.featured).slice(0, 6).map(prop => (
              <div className="property-card" key={prop.id}>
                <div className="property-img-box">
                  <img src={prop.images[0]} alt={prop.name} className="property-img" loading="lazy" />
                  <div className="property-img-overlay"></div>
                  
                  <div className="property-badges-top">
                    {prop.exclusive && <span className="haven-badge haven-badge-gold">Exclusive</span>}
                    <span className="haven-badge">{prop.type}</span>
                  </div>

                  <button 
                    className={`property-wishlist-btn ${wishlist.includes(prop.id) ? 'active' : ''}`}
                    onClick={(e) => toggleWishlist(prop.id, e)}
                    title="Save to Wishlist"
                  >
                    <Icon name="heart" fill={wishlist.includes(prop.id) ? 'currentColor' : 'none'} style={{ width: 18, height: 18 }} />
                  </button>

                  <div className="property-price-tag">
                    {prop.purpose === 'rent' && prop.rentPriceDisplay ? prop.rentPriceDisplay : prop.priceDisplay}
                  </div>
                </div>

                <div className="property-content">
                  <div className="property-type-city">
                    <span>{prop.city}, {prop.city === "Mumbai" ? "Maharashtra" : "Gujarat"}</span>
                    <span>{prop.purpose === 'rent' ? 'For Lease' : 'For Sale'}</span>
                  </div>

                  <h3 className="property-title">{prop.name}</h3>
                  
                  <div className="property-location">
                    <Icon name="map-pin" style={{  width: 14, height: 14, color: "var(--haven-gold)"  }} />
                    <span>{prop.locality}, {prop.city}</span>
                  </div>

                  <div className="property-specs">
                    <div className="spec-item">
                      <span className="spec-value">{prop.bedrooms}</span>
                      <span>Beds</span>
                    </div>
                    <div className="spec-item">
                      <span className="spec-value">{prop.bathrooms}</span>
                      <span>Baths</span>
                    </div>
                    <div className="spec-item">
                      <span className="spec-value">{prop.areaSqFt.toLocaleString('en-IN')}</span>
                      <span>Sq.Ft</span>
                    </div>
                  </div>

                  <div className="property-card-footer">
                    <button className="btn-card-details" onClick={() => { setActiveProperty(prop); setActiveGalleryIndex(0); }}>
                      <span>View Details</span>
                      <Icon name="arrow-right" style={{  width: 16, height: 16  }} />
                    </button>
                    
                    <a 
                      href={getWhatsAppLink(prop)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-whatsapp-card"
                    >
                      <Icon name="message-circle" style={{  width: 14, height: 14  }} />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ====================================================================
          6. EXPLORE BY LIFESTYLE
          ==================================================================== */}
      <section className="section-padding lifestyle-section" id="lifestyles">
        <div className="container">
          <div className="section-header" style={{ textAlign: "center", justifyContent: "center", marginBottom: "4rem" }}>
            <div style={{ maxWidth: 700 }}>
              <span className="badge-tag">Curated Living</span>
              <h2 className="section-title">Explore by Lifestyle</h2>
              <p className="section-subtitle">
                Whether you crave high-altitude urban vantage points or serene natural sanctuaries, find homes shaped for your way of being.
              </p>
            </div>
          </div>

          <div className="lifestyle-grid">
            {LIFESTYLE_DATA.map(item => (
              <div 
                className="lifestyle-card" 
                key={item.id}
                onClick={() => {
                  setSelectedType(item.filterType === "Investment" ? "all" : item.filterType);
                  document.getElementById("explore")?.scrollIntoView({ behavior: "smooth" });
                  showToast(`Filtered by ${item.title}`);
                }}
              >
                <img src={item.image} alt={item.title} className="lifestyle-card-img" loading="lazy" />
                <div className="lifestyle-card-overlay"></div>
                <div className="lifestyle-card-content">
                  <div className="lifestyle-count">{item.count}</div>
                  <h3 className="lifestyle-card-title">{item.title}</h3>
                  <p className="lifestyle-card-desc">{item.description}</p>
                  <div className="lifestyle-card-link">
                    <span>Explore Collection</span>
                    <Icon name="arrow-right" style={{  width: 14, height: 14  }} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ====================================================================
          7. EXPLORE CATALOGUE SECTION (DYNAMIC FILTERING & MAP)
          ==================================================================== */}
      <section className="explore-catalog-section" id="explore">
        <div className="container">
          <div className="section-header">
            <div className="section-title-wrap">
              <span className="badge-tag">Interactive Catalogue</span>
              <h2 className="section-title">Discover All HAVEN Residences</h2>
              <p className="section-subtitle">
                Filter our exclusive collection across Surat, Ahmedabad, Mumbai, and Vadodara with real-time controls.
              </p>
            </div>
          </div>

          {/* Filter Panel */}
          <div className="catalog-filter-panel">
            <div className="filter-top-row">
              <div className="catalog-search-wrap">
                <Icon name="search" className="search-icon" style={{  width: 18, height: 18  }} />
                <input 
                  type="text" 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by city, area, address (e.g. Dumas, Worli, Bodakdev)..." 
                />
              </div>

              <div className="filter-view-modes">
                <button className={`view-mode-btn ${viewMode === 'grid' ? 'active' : ''}`} onClick={() => setViewMode("grid")}>
                  <Icon name="layout-grid" style={{  width: 16, height: 16  }} />
                  <span>Grid View</span>
                </button>
                <button className={`view-mode-btn ${viewMode === 'map' ? 'active' : ''}`} onClick={() => setViewMode("map")}>
                  <Icon name="map-pin" style={{  width: 16, height: 16  }} />
                  <span>Interactive Map</span>
                </button>
              </div>
            </div>

            <div className="filter-controls-grid">
              <div className="filter-select-group">
                <label>Listing Type</label>
                <select value={purpose} onChange={(e) => setPurpose(e.target.value)}>
                  <option value="all">All (Buy & Rent)</option>
                  <option value="buy">For Sale (Buy)</option>
                  <option value="rent">Private Lease (Rent)</option>
                </select>
              </div>

              <div className="filter-select-group">
                <label>City / Region</label>
                <select value={selectedCity} onChange={(e) => setSelectedCity(e.target.value)}>
                  <option value="all">All Cities</option>
                  <option value="Surat">Surat</option>
                  <option value="Ahmedabad">Ahmedabad</option>
                  <option value="Mumbai">Mumbai</option>
                  <option value="Vadodara">Vadodara</option>
                </select>
              </div>

              <div className="filter-select-group">
                <label>Architecture Style</label>
                <select value={selectedType} onChange={(e) => setSelectedType(e.target.value)}>
                  <option value="all">All Architectural Types</option>
                  <option value="Modern Villa">Modern Villa</option>
                  <option value="Penthouse">Sky Penthouse</option>
                  <option value="Heritage Haveli">Heritage Haveli</option>
                  <option value="Architectural Studio">Architectural Studio</option>
                </select>
              </div>

              <div className="filter-select-group">
                <label>Bedrooms</label>
                <select value={selectedBeds} onChange={(e) => setSelectedBeds(e.target.value)}>
                  <option value="all">Any Bedroom Count</option>
                  <option value="2">2 BHK</option>
                  <option value="3">3 BHK</option>
                  <option value="4">4 BHK</option>
                  <option value="5">5+ BHK</option>
                </select>
              </div>

              <div className="filter-select-group">
                <label>Sort By</label>
                <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                  <option value="featured">Featured First</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="area-desc">Area: Largest First</option>
                </select>
              </div>

              <button 
                className="btn-reset-filters"
                onClick={() => {
                  setPurpose("all");
                  setSelectedCity("all");
                  setSelectedType("all");
                  setSelectedBeds("all");
                  setSelectedPriceRange("all");
                  setSearchQuery("");
                  setSortBy("featured");
                  showToast("Filters reset");
                }}
              >
                <Icon name="rotate-ccw" style={{  width: 14, height: 14  }} />
                <span>Reset Filters</span>
              </button>
            </div>
          </div>

          <div className="catalog-status-bar">
            <div>Showing <strong>{filteredProperties.length}</strong> architectural residences</div>
          </div>

          {/* Interactive Map View */}
          <div className={`catalog-map-container ${viewMode === 'map' ? 'active' : ''}`} style={{ display: viewMode === 'map' ? 'block' : 'none' }}>
            <div id="propertiesMap" ref={mapRef} style={{ width: "100%", height: "100%" }}></div>
          </div>

          {/* Properties Grid */}
          {viewMode === 'grid' && (
            filteredProperties.length > 0 ? (
              <div className="properties-grid">
                {filteredProperties.map(prop => (
                  <div className="property-card" key={prop.id}>
                    <div className="property-img-box">
                      <img src={prop.images[0]} alt={prop.name} className="property-img" loading="lazy" />
                      <div className="property-img-overlay"></div>
                      
                      <div className="property-badges-top">
                        {prop.exclusive && <span className="haven-badge haven-badge-gold">Exclusive</span>}
                        <span className="haven-badge">{prop.type}</span>
                      </div>

                      <button 
                        className={`property-wishlist-btn ${wishlist.includes(prop.id) ? 'active' : ''}`}
                        onClick={(e) => toggleWishlist(prop.id, e)}
                        title="Save to Wishlist"
                      >
                        <Icon name="heart" fill={wishlist.includes(prop.id) ? 'currentColor' : 'none'} style={{ width: 18, height: 18 }} />
                      </button>

                      <div className="property-price-tag">
                        {prop.purpose === 'rent' && prop.rentPriceDisplay ? prop.rentPriceDisplay : prop.priceDisplay}
                      </div>
                    </div>

                    <div className="property-content">
                      <div className="property-type-city">
                        <span>{prop.city}, {prop.city === "Mumbai" ? "Maharashtra" : "Gujarat"}</span>
                        <span>{prop.purpose === 'rent' ? 'For Lease' : 'For Sale'}</span>
                      </div>

                      <h3 className="property-title">{prop.name}</h3>
                      
                      <div className="property-location">
                        <Icon name="map-pin" style={{  width: 14, height: 14, color: "var(--haven-gold)"  }} />
                        <span>{prop.locality}, {prop.city}</span>
                      </div>

                      <div className="property-specs">
                        <div className="spec-item">
                          <span className="spec-value">{prop.bedrooms}</span>
                          <span>Beds</span>
                        </div>
                        <div className="spec-item">
                          <span className="spec-value">{prop.bathrooms}</span>
                          <span>Baths</span>
                        </div>
                        <div className="spec-item">
                          <span className="spec-value">{prop.areaSqFt.toLocaleString('en-IN')}</span>
                          <span>Sq.Ft</span>
                        </div>
                      </div>

                      <div className="property-card-footer">
                        <button className="btn-card-details" onClick={() => { setActiveProperty(prop); setActiveGalleryIndex(0); }}>
                          <span>View Details</span>
                          <Icon name="arrow-right" style={{  width: 16, height: 16  }} />
                        </button>
                        
                        <a 
                          href={getWhatsAppLink(prop)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-whatsapp-card"
                        >
                          <Icon name="message-circle" style={{  width: 14, height: 14  }} />
                          <span>WhatsApp</span>
                        </a>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="catalog-empty-state active">
                <Icon name="compass" />
                <h3 style={{ fontSize: "1.6rem", color: "var(--haven-green-deep)", marginBottom: "0.5rem" }}>
                  No Estates Match Your Specific Criteria
                </h3>
                <p style={{ color: "var(--haven-text-muted)", maxWidth: 480, margin: "0 auto 1.5rem auto" }}>
                  Try adjusting your price range, bedroom criteria, or city selection to view other exclusive architectural estates.
                </p>
                <button 
                  className="btn-primary" 
                  onClick={() => {
                    setPurpose("all");
                    setSelectedCity("all");
                    setSelectedType("all");
                    setSelectedBeds("all");
                    setSearchQuery("");
                  }}
                >
                  <span>View All Estates</span>
                </button>
              </div>
            )
          )}
        </div>
      </section>

      {/* ====================================================================
          8. EDITORIAL & PHILOSOPHY
          ==================================================================== */}
      <section className="editorial-section" id="editorial">
        <div className="container editorial-grid">
          <div className="editorial-img-box">
            <img src="assets/images/featured-villa.jpg" alt="Aethelgard Modernist Cantilever Architecture" className="editorial-main-img" />
            <div className="editorial-floating-badge">
              <div className="editorial-badge-year">2026</div>
              <div style={{ fontSize: "0.75rem", letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--haven-gold)", fontWeight: 600 }}>
                Architectural Excellence
              </div>
              <p className="editorial-badge-text">
                Winner of Western India's Most Visionary Residential Curation Award.
              </p>
            </div>
          </div>

          <div className="editorial-text-wrap">
            <span className="badge-tag">The HAVEN Philosophy</span>
            <h2 style={{ fontSize: "clamp(2.2rem, 3.8vw, 3.2rem)", margin: "0.6rem 0 1.5rem 0", lineHeight: 1.2 }}>
              Where architecture meets poetry in living space.
            </h2>
            <p style={{ color: "var(--haven-text-muted)", fontSize: "1.05rem", lineHeight: 1.7, marginBottom: "1.5rem" }}>
              At HAVEN, we reject standard templates. We believe a home is not merely an asset or a sequence of rooms—it is a sculpture in which your life unfolds. Every property in our portfolio is vetted for its architectural integrity, intentional light, tactile materials, and environmental harmony.
            </p>
            <p style={{ color: "var(--haven-text-muted)", fontSize: "0.95rem", lineHeight: 1.7, marginBottom: "2rem" }}>
              From cantilevered glass pavilions along Surat’s riverfront to legacy sea-facing penthouses in Mumbai and botanical havelis in Ahmedabad, we advise India's most discerning families with absolute discretion.
            </p>
            
            <div style={{ display: "flex", gap: "2rem", borderTop: "1px solid var(--haven-border-subtle)", paddingTop: "1.5rem" }}>
              <div>
                <div style={{ fontFamily: "var(--font-serif)", fontSize: "1.8rem", color: "var(--haven-green-deep)", fontWeight: 600 }}>₹{totalPortfolioValueCr} Cr</div>
                <div style={{ fontSize: "0.75rem", color: "var(--haven-text-muted)", textTransform: "uppercase", letterSpacing: "0.08em" }}>Active Portfolio</div>
              </div>
              <div style={{ width: 1, background: "var(--haven-border-subtle)" }}></div>
              <div>
                <div style={{ fontFamily: "var(--font-serif)", fontSize: "1.8rem", color: "var(--haven-green-deep)", fontWeight: 600 }}>100%</div>
                <div style={{ fontSize: "0.75rem", color: "var(--haven-text-muted)", textTransform: "uppercase", letterSpacing: "0.08em" }}>Discreet & Confidential</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          9. FOOTER
          ==================================================================== */}
      <footer className="haven-footer">
        <div className="container">
          <div className="footer-top">
            <div>
              <div className="brand-logo">
                <div className="brand-monogram">H</div>
                <div className="brand-text">
                  <span className="brand-name">HAVEN</span>
                  <span className="brand-tag">Architectural Estates</span>
                </div>
              </div>
              <p className="footer-brand-desc">
                Crafting connections between extraordinary architecture and discerning custodians across Western India and beyond.
              </p>
              <div style={{ display: "flex", gap: "0.8rem" }}>
                <a href={getWhatsAppLink()} target="_blank" rel="noopener noreferrer" className="wishlist-btn-nav" style={{ color: "#25D366" }}>
                  <Icon name="message-circle" style={{  width: 16, height: 16  }} />
                </a>
              </div>
            </div>

            <div className="footer-col">
              <h5>Gujarat Locations</h5>
              <ul className="footer-links">
                <li><a href="#explore" onClick={() => setSelectedCity("Surat")}>Dumas Road, Surat</a></li>
                <li><a href="#explore" onClick={() => setSelectedCity("Surat")}>Vesu VIP Corridor, Surat</a></li>
                <li><a href="#explore" onClick={() => setSelectedCity("Ahmedabad")}>Sindhu Bhavan, Ahmedabad</a></li>
                <li><a href="#explore" onClick={() => setSelectedCity("Ahmedabad")}>Bodakdev, Ahmedabad</a></li>
                <li><a href="#explore" onClick={() => setSelectedCity("Vadodara")}>Alkapuri Royal Enclave</a></li>
              </ul>
            </div>

            <div className="footer-col">
              <h5>Mumbai & Coastal</h5>
              <ul className="footer-links">
                <li><a href="#explore" onClick={() => setSelectedCity("Mumbai")}>Worli Sea Face</a></li>
                <li><a href="#explore" onClick={() => setSelectedCity("Mumbai")}>Pali Hill, Bandra West</a></li>
                <li><a href="#explore" onClick={() => setSelectedCity("Mumbai")}>Malabar Hill Estates</a></li>
                <li><a href="#explore" onClick={() => setSelectedCity("Mumbai")}>Juhu Waterfront</a></li>
              </ul>
            </div>

            <div className="footer-col">
              <h5>Curations & Advisory</h5>
              <ul className="footer-links">
                <li><a href="#lifestyles">Urban Sky Penthouses</a></li>
                <li><a href="#lifestyles">Cantilevered Glass Villas</a></li>
                <li><a href="#lifestyles">Private Botanical Retreats</a></li>
                <li><a href="#editorial">Architectural Philosophy</a></li>
                <li><a href="#editorial">RERA Disclosures</a></li>
              </ul>
            </div>

            <div className="footer-col">
              <h5>Direct WhatsApp Desk</h5>
              <p className="footer-newsletter-text">
                Connect directly with Senior Advisor Mayuri Valangar for private off-market estates.
              </p>
              <a 
                href={getWhatsAppLink()} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="btn-primary" 
                style={{ width: "100%", justifyContent: "center", background: "#25D366", color: "#fff", border: "none" }}
              >
                <Icon name="message-circle" style={{  width: 16, height: 16  }} />
                <span>Open WhatsApp Chat</span>
              </a>
            </div>
          </div>

          <div className="footer-bottom">
            <div>
              © 2026 HAVEN Luxury Real Estate Private Ltd. All Rights Reserved. RERA Registered Advisory.
            </div>
            <div style={{ display: "flex", gap: "1.5rem" }}>
              <span style={{ color: "var(--haven-text-light-muted)" }}>RERA Registered Advisory</span>
              <span style={{ color: "var(--haven-text-light-muted)" }}>Strict Discretion Policy</span>
            </div>
          </div>
        </div>
      </footer>

      {/* ====================================================================
          10. REAL ESTATE AGENT CHATBOT ("Mayuri Valangar")
          ==================================================================== */}
      <button 
        className="chatbot-trigger-btn"
        onClick={() => setIsChatOpen(!isChatOpen)}
        title="Chat with Real Estate Advisor Mayuri Valangar"
      >
        <div className="chatbot-avatar-pulse">
          <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=120&q=80" alt="Mayuri Valangar" />
          <span className="chatbot-online-dot"></span>
        </div>
        <div style={{ textAlign: "left" }}>
          <div style={{ fontSize: "0.82rem", fontWeight: 600, color: "var(--haven-white)", lineHeight: 1.1 }}>Mayuri Valangar</div>
          <div style={{ fontSize: "0.68rem", color: "var(--haven-gold)" }}>HAVEN Estate Advisor</div>
        </div>
      </button>

      <div className={`chatbot-window ${isChatOpen ? 'open' : ''}`}>
        <div className="chatbot-header">
          <div className="chatbot-header-agent">
            <div className="chatbot-avatar-pulse" style={{ width: 38, height: 38 }}>
              <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=120&q=80" alt="Mayuri Valangar" />
              <span className="chatbot-online-dot"></span>
            </div>
            <div>
              <h4 style={{ fontSize: "0.95rem", color: "var(--haven-white)", margin: 0 }}>Mayuri Valangar</h4>
              <div style={{ fontSize: "0.7rem", color: "var(--haven-gold-light)" }}>Senior Real Estate Advisor • Online</div>
            </div>
          </div>
          <div style={{ display: "flex", gap: "0.4rem" }}>
            <a 
              href={getWhatsAppLink()} 
              target="_blank" 
              rel="noopener noreferrer" 
              title="Escalate to WhatsApp" 
              style={{ color: "#25D366", padding: 4 }}
            >
              <Icon name="message-circle" style={{  width: 18, height: 18  }} />
            </a>
            <button onClick={() => setIsChatOpen(false)} style={{ color: "var(--haven-white)" }}>
              <Icon name="x" style={{  width: 20, height: 20  }} />
            </button>
          </div>
        </div>

        <div className="chatbot-messages-container">
          {chatMessages.map((msg, idx) => (
            <div key={idx} className={msg.sender === 'agent' ? 'chat-bubble-agent' : 'chat-bubble-user'}>
              {msg.text}

              {/* In-Chat Property Recommendation Card */}
              {msg.propertyCard && (
                <div className="chat-property-preview">
                  <img src={msg.propertyCard.images[0]} alt={msg.propertyCard.name} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: "0.75rem", fontWeight: 700, color: "var(--haven-green-deep)" }} className="truncate">
                      {msg.propertyCard.name}
                    </div>
                    <div style={{ fontSize: "0.72rem", color: "var(--haven-gold)", fontWeight: 600 }}>
                      {msg.propertyCard.priceDisplay} • {msg.propertyCard.city}
                    </div>
                  </div>
                  <button 
                    onClick={() => { setActiveProperty(msg.propertyCard); setActiveGalleryIndex(0); }}
                    style={{ fontSize: "0.7rem", background: "var(--haven-green-deep)", color: "#fff", padding: "4px 8px", borderRadius: 4, whiteSpace: "nowrap" }}
                  >
                    View
                  </button>
                </div>
              )}
            </div>
          ))}

          {/* Quick suggestions chips */}
          <div className="chat-quick-suggestions">
            <span className="chat-chip" onClick={() => handleChipClick("Show me villas in Surat")}>Villas in Surat</span>
            <span className="chat-chip" onClick={() => handleChipClick("Penthouses in Mumbai")}>Mumbai Penthouses</span>
            <span className="chat-chip" onClick={() => handleChipClick("Ahmedabad Estates")}>Ahmedabad Estates</span>
            <span className="chat-chip" onClick={() => handleChipClick("Schedule a private tour")}>Book a Tour</span>
            <span className="chat-chip" onClick={() => handleChipClick("Chat with Mayuri on WhatsApp")}>WhatsApp Desk</span>
          </div>
        </div>

        <form className="chatbot-input-bar" onSubmit={handleChatSubmit}>
          <input 
            type="text" 
            value={chatInput}
            onChange={(e) => setChatInput(e.target.value)}
            placeholder="Ask Mayuri about properties, prices, tours..." 
          />
          <button type="submit" className="chatbot-send-btn">
            <Icon name="send" style={{  width: 16, height: 16  }} />
          </button>
        </form>
      </div>

      {/* ====================================================================
          11. WHATSAPP FLOATING BUTTON (BOTTOM LEFT)
          ==================================================================== */}
      <a 
        href={getWhatsAppLink()} 
        target="_blank" 
        rel="noopener noreferrer" 
        className="whatsapp-float-btn"
        title="Chat with Mayuri Valangar on WhatsApp"
      >
        <span className="whatsapp-pulse-ring"></span>
        <Icon name="message-circle" style={{  width: 30, height: 30  }} />
        <span className="whatsapp-tooltip">Chat with HAVEN Advisor on WhatsApp</span>
      </a>

      {/* ====================================================================
          12. EXCLUSIVE ADMIN PANEL (STRICTLY valangarmayuri@gmail.com)
          ==================================================================== */}
      <div className={`modal-overlay ${isAdminOpen ? 'active' : ''}`}>
        <div className="admin-modal-card">
          <div className="admin-header-bar">
            <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
              <div className="brand-monogram">H</div>
              <div>
                <h3 style={{ fontSize: "1.3rem", color: "var(--haven-white)", margin: 0 }}>HAVEN Executive Governance Portal</h3>
                <div className="admin-security-tag" style={{ marginTop: 3 }}>
                  <Icon name="shield" style={{  width: 12, height: 12  }} />
                  <span>Restricted Access: {AUTHORIZED_ADMIN_EMAIL}</span>
                </div>
              </div>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: "0.8rem" }}>
              {adminUser && (
                <button className="admin-btn-action admin-btn-delete" onClick={handleAdminLogout}>
                  <Icon name="log-out" style={{  width: 14, height: 14  }} />
                  <span>Log Out</span>
                </button>
              )}
              <button 
                onClick={() => setIsAdminOpen(false)}
                style={{ color: "var(--haven-white)", width: 36, height: 36, display: "flex", alignItems: "center", justifyContent: "center" }}
              >
                <Icon name="x" style={{  width: 22, height: 22  }} />
              </button>
            </div>
          </div>

          {/* Gatekeeper Check: IF NOT LOGGED IN AS valangarmayuri@gmail.com */}
          {!adminUser ? (
            <div className="admin-gatekeeper-view">
              <div className="admin-lock-shield">
                <Icon name="lock" style={{  width: 36, height: 36  }} />
              </div>
              <h2 style={{ fontSize: "1.8rem", color: "var(--haven-green-deep)", marginBottom: "0.4rem" }}>
                Executive Authentication
              </h2>
              <p style={{ color: "var(--haven-text-muted)", fontSize: "0.88rem", marginBottom: "1.5rem" }}>
                Protected by Google Firebase Auth. Strictly restricted to administrator <strong>{AUTHORIZED_ADMIN_EMAIL}</strong>.
              </p>

              <form onSubmit={handleAdminLogin} style={{ display: "flex", flexDirection: "column", gap: "1rem", textAlign: "left" }}>
                <div className="search-field" style={{ border: "1px solid var(--haven-border-subtle)", background: "var(--haven-ivory)" }}>
                  <label style={{ color: "var(--haven-green-deep)" }}>Admin Email Address</label>
                  <input 
                    type="email" 
                    value={adminEmailInput}
                    onChange={(e) => setAdminEmailInput(e.target.value)}
                    placeholder="valangarmayuri@gmail.com" 
                    required 
                    style={{ color: "var(--haven-text-main)" }}
                  />
                </div>

                <div className="search-field" style={{ border: "1px solid var(--haven-border-subtle)", background: "var(--haven-ivory)" }}>
                  <label style={{ color: "var(--haven-green-deep)" }}>Password</label>
                  <input 
                    type="password" 
                    value={adminPassInput}
                    onChange={(e) => setAdminPassInput(e.target.value)}
                    placeholder="••••••••••••" 
                    required 
                    style={{ color: "var(--haven-text-main)" }}
                  />
                </div>

                {adminAuthError && (
                  <div className="admin-alert-denied">
                    <Icon name="alert-triangle" style={{  width: 18, height: 18, flexShrink: 0  }} />
                    <div>{adminAuthError}</div>
                  </div>
                )}

                {adminAuthStatus && (
                  <div style={{ background: "#E8F8F5", color: "#0E6251", border: "1px solid #A3E4D7", borderRadius: 6, padding: "0.75rem 1rem", fontSize: "0.84rem" }}>
                    {adminAuthStatus}
                  </div>
                )}

                <button type="submit" disabled={adminBusy} className="btn-dark" style={{ width: "100%", justifyContent: "center", marginTop: "0.5rem" }}>
                  <Icon name="key" style={{  width: 16, height: 16  }} />
                  <span>{adminBusy ? "Verifying..." : "Authenticate Administrator"}</span>
                </button>

                <button
                  type="button"
                  onClick={handleAdminForgotPassword}
                  disabled={adminBusy}
                  style={{ background: "none", border: "none", color: "var(--haven-gold)", fontSize: "0.8rem", fontWeight: 600, cursor: "pointer", textDecoration: "underline", marginTop: "0.2rem" }}
                >
                  Forgot Password? Send Reset Link
                </button>
              </form>
            </div>
          ) : (
            /* Authenticated Admin Dashboard */
            <div>
              {/* Tabs */}
              <div className="admin-tabs-nav">
                <button 
                  className={`admin-tab-btn ${adminActiveTab === 'properties' ? 'active' : ''}`}
                  onClick={() => setAdminActiveTab("properties")}
                >
                  <Icon name="list" style={{  width: 16, height: 16  }} />
                  <span>All Properties ({properties.length})</span>
                </button>

                <button 
                  className={`admin-tab-btn ${adminActiveTab === 'add' ? 'active' : ''}`}
                  onClick={() => setAdminActiveTab("add")}
                >
                  <Icon name="plus-circle" style={{  width: 16, height: 16  }} />
                  <span>Add New Estate</span>
                </button>

                <button 
                  className={`admin-tab-btn ${adminActiveTab === 'inquiries' ? 'active' : ''}`}
                  onClick={() => setAdminActiveTab("inquiries")}
                >
                  <Icon name="calendar" style={{  width: 16, height: 16  }} />
                  <span>Client Showing Leads ({inquiries.length})</span>
                </button>

                <button 
                  className={`admin-tab-btn ${adminActiveTab === 'analytics' ? 'active' : ''}`}
                  onClick={() => setAdminActiveTab("analytics")}
                >
                  <Icon name="bar-chart-2" style={{  width: 16, height: 16  }} />
                  <span>Portfolio Analytics</span>
                </button>
              </div>

              <div className="admin-dashboard-content">
                {/* Metric Summary Cards */}
                <div className="admin-stats-summary">
                  <div className="admin-stat-box">
                    <span style={{ fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--haven-text-muted)" }}>Total Portfolio Value</span>
                    <div className="admin-stat-val">₹{totalPortfolioValueCr} Cr</div>
                    <span style={{ fontSize: "0.75rem", color: "#27AE60" }}>Active High-Yield Assets</span>
                  </div>

                  <div className="admin-stat-box">
                    <span style={{ fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--haven-text-muted)" }}>Active Listings</span>
                    <div className="admin-stat-val">{properties.length}</div>
                    <span style={{ fontSize: "0.75rem", color: "var(--haven-gold)" }}>Surat, Ahmd, Mum, Vad</span>
                  </div>

                  <div className="admin-stat-box">
                    <span style={{ fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--haven-text-muted)" }}>Client Inquiries</span>
                    <div className="admin-stat-val">{inquiries.length}</div>
                    <span style={{ fontSize: "0.75rem", color: "#2980B9" }}>Showing Requests Logged</span>
                  </div>

                  <div className="admin-stat-box">
                    <span style={{ fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--haven-text-muted)" }}>Admin Identity</span>
                    <div style={{ fontSize: "0.95rem", fontWeight: 700, color: "var(--haven-green-deep)", marginTop: 6 }} className="truncate">
                      Mayuri Valangar
                    </div>
                    <span style={{ fontSize: "0.72rem", color: "var(--haven-gold)" }}>{AUTHORIZED_ADMIN_EMAIL}</span>
                  </div>
                </div>

                {/* TAB 1: PROPERTIES MANAGEMENT TABLE */}
                {adminActiveTab === 'properties' && (
                  <div>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.2rem" }}>
                      <h4 style={{ fontSize: "1.2rem", color: "var(--haven-green-deep)" }}>Active Estate Portfolios</h4>
                      <div style={{ display: "flex", gap: "0.6rem", flexWrap: "wrap" }}>
                        {cloudEmpty && (
                          <button className="btn-dark" onClick={handleSeedCloudProperties} disabled={adminBusy} style={{ padding: "0.6rem 1.1rem" }}>
                            <span>{adminBusy ? "Uploading..." : "Upload 12 Sample Estates"}</span>
                          </button>
                        )}
                        <button className="btn-primary" onClick={() => setAdminActiveTab("add")} style={{ padding: "0.6rem 1.2rem" }}>
                          <Icon name="plus" style={{  width: 14, height: 14  }} />
                          <span>Add New Estate</span>
                        </button>
                      </div>
                    </div>

                    <div className="admin-table-wrap">
                      <table className="admin-table">
                        <thead>
                          <tr>
                            <th>Preview</th>
                            <th>Estate Name & Locality</th>
                            <th>City</th>
                            <th>Price (INR)</th>
                            <th>Beds / Sq.Ft</th>
                            <th>Type</th>
                            <th>Featured</th>
                            <th>Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {properties.map(p => (
                            <tr key={p.id}>
                              <td>
                                <img src={(p.images && p.images[0]) || "assets/images/hero-villa.jpg"} alt={p.name} className="admin-thumb" />
                              </td>
                              <td>
                                <strong style={{ color: "var(--haven-green-deep)" }}>{p.name}</strong>
                                <div style={{ fontSize: "0.75rem", color: "var(--haven-text-muted)" }}>{p.locality}</div>
                              </td>
                              <td>{p.city}</td>
                              <td style={{ fontFamily: "var(--font-serif)", fontWeight: 600, color: "var(--haven-gold)" }}>
                                {p.priceDisplay}
                              </td>
                              <td>{p.bedrooms} BHK / {p.areaSqFt} sq.ft</td>
                              <td>
                                <span className="haven-badge" style={{ fontSize: "0.68rem" }}>{p.type}</span>
                              </td>
                              <td>
                                <button 
                                  onClick={() => handleToggleFeatured(p)}
                                  style={{ background: p.featured ? "var(--haven-gold)" : "var(--haven-beige)", color: "#000", padding: "3px 8px", borderRadius: 4, fontSize: "0.72rem", fontWeight: 600 }}
                                >
                                  {p.featured ? "Featured ★" : "Standard"}
                                </button>
                              </td>
                              <td>
                                <button 
                                  className="admin-btn-action admin-btn-edit"
                                  onClick={() => { setActiveProperty(p); setActiveGalleryIndex(0); }}
                                >
                                  View
                                </button>
                                <button 
                                  className="admin-btn-action admin-btn-delete"
                                  onClick={() => handleDeleteProperty(p.id, p.name)}
                                >
                                  Delete
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {/* TAB 2: ADD NEW PROPERTY FORM */}
                {adminActiveTab === 'add' && (
                  <div style={{ maxWidth: 840, margin: "0 auto" }}>
                    <h3 style={{ fontSize: "1.4rem", color: "var(--haven-green-deep)", marginBottom: "0.5rem" }}>
                      Curate & Publish a New Luxury Estate
                    </h3>
                    <p style={{ color: "var(--haven-text-muted)", fontSize: "0.88rem", marginBottom: "1.5rem" }}>
                      Fill in the architectural specifications to instantly publish this estate to the public HAVEN catalog.
                    </p>

                    <form onSubmit={handleAddPropertySubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                      <div style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr", gap: "1rem" }}>
                        <div className="search-field" style={{ border: "1px solid var(--haven-border-subtle)", background: "var(--haven-ivory)" }}>
                          <label style={{ color: "var(--haven-green-deep)" }}>Estate Name *</label>
                          <input 
                            type="text" 
                            required 
                            value={newProp.name}
                            onChange={(e) => setNewProp({ ...newProp, name: e.target.value })}
                            placeholder="e.g. The Riverfront Glass Residence" 
                            style={{ color: "var(--haven-text-main)" }}
                          />
                        </div>

                        <div className="search-field" style={{ border: "1px solid var(--haven-border-subtle)", background: "var(--haven-ivory)" }}>
                          <label style={{ color: "var(--haven-green-deep)" }}>Price in INR (Numerical) *</label>
                          <input 
                            type="number" 
                            required 
                            value={newProp.price}
                            onChange={(e) => setNewProp({ ...newProp, price: e.target.value })}
                            placeholder="e.g. 125000000 (for ₹12.50 Cr)" 
                            style={{ color: "var(--haven-text-main)" }}
                          />
                        </div>
                      </div>

                      <div className="search-field" style={{ border: "1px solid var(--haven-border-subtle)", background: "var(--haven-ivory)" }}>
                        <label style={{ color: "var(--haven-green-deep)" }}>Architectural Tagline</label>
                        <input 
                          type="text" 
                          value={newProp.tagline}
                          onChange={(e) => setNewProp({ ...newProp, tagline: e.target.value })}
                          placeholder="e.g. Cantilevered concrete pavilion framing the river horizon" 
                          style={{ color: "var(--haven-text-main)" }}
                        />
                      </div>

                      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1rem" }}>
                        <div className="search-field" style={{ border: "1px solid var(--haven-border-subtle)", background: "var(--haven-ivory)" }}>
                          <label style={{ color: "var(--haven-green-deep)" }}>City *</label>
                          <select 
                            value={newProp.city} 
                            onChange={(e) => setNewProp({ ...newProp, city: e.target.value })}
                            style={{ color: "var(--haven-text-main)" }}
                          >
                            <option value="Surat">Surat, Gujarat</option>
                            <option value="Ahmedabad">Ahmedabad, Gujarat</option>
                            <option value="Mumbai">Mumbai, Maharashtra</option>
                            <option value="Vadodara">Vadodara, Gujarat</option>
                          </select>
                        </div>

                        <div className="search-field" style={{ border: "1px solid var(--haven-border-subtle)", background: "var(--haven-ivory)" }}>
                          <label style={{ color: "var(--haven-green-deep)" }}>Locality / Area *</label>
                          <input 
                            type="text" 
                            required 
                            value={newProp.locality}
                            onChange={(e) => setNewProp({ ...newProp, locality: e.target.value })}
                            placeholder="e.g. Dumas Road, Vesu, Worli..." 
                            style={{ color: "var(--haven-text-main)" }}
                          />
                        </div>

                        <div className="search-field" style={{ border: "1px solid var(--haven-border-subtle)", background: "var(--haven-ivory)" }}>
                          <label style={{ color: "var(--haven-green-deep)" }}>Architecture Type</label>
                          <select 
                            value={newProp.type} 
                            onChange={(e) => setNewProp({ ...newProp, type: e.target.value })}
                            style={{ color: "var(--haven-text-main)" }}
                          >
                            <option value="Modern Villa">Modern Villa</option>
                            <option value="Penthouse">Sky Penthouse</option>
                            <option value="Heritage Haveli">Heritage Haveli</option>
                            <option value="Architectural Studio">Architectural Studio</option>
                          </select>
                        </div>
                      </div>

                      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1rem" }}>
                        <div className="search-field" style={{ border: "1px solid var(--haven-border-subtle)", background: "var(--haven-ivory)" }}>
                          <label style={{ color: "var(--haven-green-deep)" }}>Bedrooms</label>
                          <input 
                            type="number" 
                            value={newProp.bedrooms}
                            onChange={(e) => setNewProp({ ...newProp, bedrooms: e.target.value })}
                            style={{ color: "var(--haven-text-main)" }}
                          />
                        </div>

                        <div className="search-field" style={{ border: "1px solid var(--haven-border-subtle)", background: "var(--haven-ivory)" }}>
                          <label style={{ color: "var(--haven-green-deep)" }}>Bathrooms</label>
                          <input 
                            type="number" 
                            value={newProp.bathrooms}
                            onChange={(e) => setNewProp({ ...newProp, bathrooms: e.target.value })}
                            style={{ color: "var(--haven-text-main)" }}
                          />
                        </div>

                        <div className="search-field" style={{ border: "1px solid var(--haven-border-subtle)", background: "var(--haven-ivory)" }}>
                          <label style={{ color: "var(--haven-green-deep)" }}>Area (Sq.Ft)</label>
                          <input 
                            type="number" 
                            value={newProp.areaSqFt}
                            onChange={(e) => setNewProp({ ...newProp, areaSqFt: e.target.value })}
                            style={{ color: "var(--haven-text-main)" }}
                          />
                        </div>
                      </div>

                      <div className="search-field" style={{ border: "1px solid var(--haven-border-subtle)", background: "var(--haven-ivory)" }}>
                        <label style={{ color: "var(--haven-green-deep)" }}>Property Image URL (Local or Web)</label>
                        <input 
                          type="text" 
                          value={newProp.imageUrl}
                          onChange={(e) => setNewProp({ ...newProp, imageUrl: e.target.value })}
                          placeholder="e.g. assets/images/hero-villa.jpg or https://..." 
                          style={{ color: "var(--haven-text-main)" }}
                        />
                      </div>

                      <div className="search-field" style={{ border: "1px solid var(--haven-border-subtle)", background: "var(--haven-ivory)" }}>
                        <label style={{ color: "var(--haven-green-deep)" }}>Amenities (Comma separated)</label>
                        <input 
                          type="text" 
                          value={newProp.amenities}
                          onChange={(e) => setNewProp({ ...newProp, amenities: e.target.value })}
                          style={{ color: "var(--haven-text-main)" }}
                        />
                      </div>

                      <div className="search-field" style={{ border: "1px solid var(--haven-border-subtle)", background: "var(--haven-ivory)" }}>
                        <label style={{ color: "var(--haven-green-deep)" }}>Architectural Description</label>
                        <textarea 
                          rows="3"
                          value={newProp.description}
                          onChange={(e) => setNewProp({ ...newProp, description: e.target.value })}
                          placeholder="Describe the architectural design, light, materials, and unique luxury features..."
                          style={{ background: "transparent", border: "none", outline: "none", color: "var(--haven-text-main)" }}
                        ></textarea>
                      </div>

                      <button type="submit" className="btn-primary" style={{ padding: "1rem", justifyContent: "center" }}>
                        <Icon name="check" style={{  width: 18, height: 18  }} />
                        <span>Publish Estate to Live HAVEN Portfolio</span>
                      </button>
                    </form>
                  </div>
                )}

                {/* TAB 3: CLIENT SHOWING INQUIRIES & LEADS */}
                {adminActiveTab === 'inquiries' && (
                  <div>
                    <h4 style={{ fontSize: "1.2rem", color: "var(--haven-green-deep)", marginBottom: "1rem" }}>
                      Private Showing Bookings & Client Requests
                    </h4>

                    <div className="admin-table-wrap">
                      <table className="admin-table">
                        <thead>
                          <tr>
                            <th>Client Name</th>
                            <th>Phone (WhatsApp)</th>
                            <th>Property Interested</th>
                            <th>Preferred Date & Slot</th>
                            <th>Tour Format</th>
                            <th>Special Notes</th>
                            <th>Action</th>
                          </tr>
                        </thead>
                        <tbody>
                          {inquiries.map(inq => (
                            <tr key={inq.id}>
                              <td>
                                <strong>{inq.clientName}</strong>
                                <div style={{ fontSize: "0.75rem", color: "var(--haven-text-muted)" }}>{inq.email}</div>
                              </td>
                              <td style={{ fontWeight: 600 }}>{inq.phone}</td>
                              <td style={{ color: "var(--haven-green-deep)", fontWeight: 600 }}>{inq.propertyName}</td>
                              <td>
                                <div>{inq.date}</div>
                                <span style={{ fontSize: "0.75rem", color: "var(--haven-gold)" }}>{inq.timeSlot}</span>
                              </td>
                              <td>
                                <span className="lead-status-pill">{inq.tourType}</span>
                              </td>
                              <td style={{ fontSize: "0.82rem", maxWidth: 200 }}>{inq.notes || "None"}</td>
                              <td>
                                <a 
                                  href={`https://wa.me/${String(inq.phone || "").replace(/[^0-9]/g, "")}?text=${encodeURIComponent(`Hello ${inq.clientName}, this is Mayuri Valangar from HAVEN Luxury Real Estate regarding your private tour request for ${inq.propertyName}.`)}`}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="btn-whatsapp-card"
                                >
                                  <Icon name="message-circle" style={{  width: 12, height: 12  }} />
                                  <span>WhatsApp</span>
                                </a>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {/* TAB 4: ANALYTICS OVERVIEW */}
                {adminActiveTab === 'analytics' && (
                  <div>
                    <h4 style={{ fontSize: "1.2rem", color: "var(--haven-green-deep)", marginBottom: "1rem" }}>
                      Territory Performance & High-Net-Worth Portfolios
                    </h4>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2rem" }}>
                      <div style={{ background: "var(--haven-ivory)", padding: "1.8rem", borderRadius: "var(--radius-md)", border: "1px solid var(--haven-border-subtle)" }}>
                        <h5 style={{ fontSize: "1.1rem", marginBottom: "1rem" }}>Distribution by Territory</h5>
                        <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                          <li style={{ display: "flex", justifyContent: "space-between" }}>
                            <span>Surat (Dumas & Vesu VIP)</span>
                            <strong>{properties.filter(p => p.city === 'Surat').length} Estates</strong>
                          </li>
                          <li style={{ display: "flex", justifyContent: "space-between" }}>
                            <span>Ahmedabad (SBR & Bodakdev)</span>
                            <strong>{properties.filter(p => p.city === 'Ahmedabad').length} Estates</strong>
                          </li>
                          <li style={{ display: "flex", justifyContent: "space-between" }}>
                            <span>Mumbai (Worli Sea Face & Pali Hill)</span>
                            <strong>{properties.filter(p => p.city === 'Mumbai').length} Estates</strong>
                          </li>
                          <li style={{ display: "flex", justifyContent: "space-between" }}>
                            <span>Vadodara (Alkapuri & Bhayli)</span>
                            <strong>{properties.filter(p => p.city === 'Vadodara').length} Estates</strong>
                          </li>
                        </ul>
                      </div>

                      <div style={{ background: "var(--haven-ivory)", padding: "1.8rem", borderRadius: "var(--radius-md)", border: "1px solid var(--haven-border-subtle)" }}>
                        <h5 style={{ fontSize: "1.1rem", marginBottom: "1rem" }}>Compliance & Governance</h5>
                        <p style={{ fontSize: "0.85rem", color: "var(--haven-text-muted)", lineHeight: 1.7 }}>
                          All properties listed under HAVEN undergo comprehensive architectural vetting, clear title deeds verification, and Gujarat / Maharashtra RERA registration compliance under administrator oversight.
                        </p>
                        <div style={{ marginTop: "1rem", fontSize: "0.8rem", color: "var(--haven-gold)", fontWeight: 600 }}>
                          Administrator: Mayuri Valangar ({AUTHORIZED_ADMIN_EMAIL})
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ====================================================================
          13. PROPERTY DETAILS MODAL WITH EMI & TOUR FORM
          ==================================================================== */}
      <div className={`modal-overlay ${activeProperty ? 'active' : ''}`}>
        {activeProperty && (
          <div className="detail-modal-card">
            <button className="detail-modal-close-btn" onClick={() => setActiveProperty(null)}>
              <Icon name="x" style={{  width: 22, height: 22  }} />
            </button>

            {/* Gallery Viewer */}
            <div className="detail-gallery-wrap">
              <img src={activeProperty.images[activeGalleryIndex] || activeProperty.images[0]} alt={activeProperty.name} className="detail-gallery-main-img" />
              <div className="detail-gallery-thumbs">
                {activeProperty.images.map((img, idx) => (
                  <div 
                    key={idx} 
                    className={`detail-gallery-thumb ${activeGalleryIndex === idx ? 'active' : ''}`}
                    onClick={() => setActiveGalleryIndex(idx)}
                  >
                    <img src={img} alt={`Thumb ${idx + 1}`} />
                  </div>
                ))}
              </div>
            </div>

            <div className="detail-body">
              {/* Main Info */}
              <div className="detail-main-info">
                <div className="detail-header-info">
                  <span className="haven-badge haven-badge-gold" style={{ marginBottom: "0.6rem" }}>
                    {activeProperty.type} • {activeProperty.lifestyle}
                  </span>
                  <h1 className="detail-title-lg">{activeProperty.name}</h1>
                  <div className="detail-address">
                    <Icon name="map-pin" style={{  width: 16, height: 16, color: "var(--haven-gold)"  }} />
                    <span>{activeProperty.address}</span>
                  </div>
                  <div className="detail-price-lg">
                    {activeProperty.purpose === 'rent' && activeProperty.rentPriceDisplay ? activeProperty.rentPriceDisplay : activeProperty.priceDisplay}
                  </div>
                  <p style={{ fontSize: "1.05rem", color: "var(--haven-text-muted)", fontStyle: "italic", lineHeight: 1.5 }}>
                    "{activeProperty.tagline}"
                  </p>
                </div>

                {/* Specs Bar */}
                <div className="detail-specs-bar">
                  <div className="detail-spec-unit">
                    <h6>{activeProperty.bedrooms} BHK</h6>
                    <span>Bedrooms</span>
                  </div>
                  <div className="detail-spec-unit">
                    <h6>{activeProperty.bathrooms}</h6>
                    <span>Bathrooms</span>
                  </div>
                  <div className="detail-spec-unit">
                    <h6>{activeProperty.areaSqFt.toLocaleString('en-IN')}</h6>
                    <span>Sq.Ft Area</span>
                  </div>
                  <div className="detail-spec-unit">
                    <h6>{activeProperty.yearBuilt}</h6>
                    <span>Year Built</span>
                  </div>
                </div>

                {/* Overview */}
                <div style={{ marginBottom: "2.5rem" }}>
                  <h3 style={{ fontSize: "1.4rem", marginBottom: "0.8rem" }}>Architectural Overview</h3>
                  <p style={{ color: "var(--haven-text-muted)", lineHeight: 1.8, fontSize: "0.98rem" }}>
                    {activeProperty.description}
                  </p>
                </div>

                {/* Specs Table */}
                <div style={{ marginBottom: "2.5rem" }}>
                  <h3 style={{ fontSize: "1.4rem", marginBottom: "1rem" }}>Property Specifications</h3>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "1rem", background: "var(--haven-ivory)", padding: "1.25rem", borderRadius: "var(--radius-md)", border: "1px solid var(--haven-border-subtle)", fontSize: "0.88rem" }}>
                    <div><strong style={{ color: "var(--haven-green-deep)" }}>Facing:</strong> {activeProperty.facing}</div>
                    <div><strong style={{ color: "var(--haven-green-deep)" }}>Parking:</strong> {activeProperty.parking}</div>
                    <div><strong style={{ color: "var(--haven-green-deep)" }}>Furnishing:</strong> {activeProperty.furnishing}</div>
                    <div><strong style={{ color: "var(--haven-green-deep)" }}>RERA ID:</strong> {activeProperty.reraId}</div>
                  </div>
                </div>

                {/* Amenities */}
                <div style={{ marginBottom: "2.5rem" }}>
                  <h3 style={{ fontSize: "1.4rem", marginBottom: "1rem" }}>Estate Amenities</h3>
                  <div className="detail-amenities-grid">
                    {activeProperty.amenities.map((amenity, idx) => (
                      <div className="amenity-chip" key={idx}>
                        <Icon name="check" style={{  width: 16, height: 16  }} />
                        <span>{amenity}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Interactive EMI Calculator */}
                <div className="calculator-box">
                  <h3 style={{ fontSize: "1.35rem", color: "var(--haven-green-deep)", marginBottom: "0.3rem" }}>
                    Mortgage & EMI Estimator
                  </h3>
                  <p style={{ fontSize: "0.82rem", color: "var(--haven-text-muted)", marginBottom: "1.2rem" }}>
                    Calculate estimated monthly payments in Indian Rupees (INR)
                  </p>

                  <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1rem" }}>
                    <div className="filter-select-group">
                      <label>Loan Amount (₹)</label>
                      <input 
                        type="number" 
                        value={calcLoan} 
                        onChange={(e) => setCalcLoan(parseFloat(e.target.value) || 0)}
                        step="500000" 
                        style={{ padding: "0.6rem", border: "1px solid var(--haven-border-subtle)", borderRadius: 4, fontWeight: 600 }}
                      />
                    </div>
                    <div className="filter-select-group">
                      <label>Interest Rate (% p.a.)</label>
                      <input 
                        type="number" 
                        value={calcRate} 
                        onChange={(e) => setCalcRate(parseFloat(e.target.value) || 0)}
                        step="0.1" 
                        style={{ padding: "0.6rem", border: "1px solid var(--haven-border-subtle)", borderRadius: 4, fontWeight: 600 }}
                      />
                    </div>
                    <div className="filter-select-group">
                      <label>Tenure (Years)</label>
                      <input 
                        type="number" 
                        value={calcYears} 
                        onChange={(e) => setCalcYears(parseFloat(e.target.value) || 0)}
                        min="1" 
                        max="30" 
                        style={{ padding: "0.6rem", border: "1px solid var(--haven-border-subtle)", borderRadius: 4, fontWeight: 600 }}
                      />
                    </div>
                  </div>

                  <div className="calc-result">
                    <div style={{ fontSize: "0.8rem", textTransform: "uppercase", letterSpacing: "0.1em", opacity: 0.85 }}>
                      Estimated Monthly EMI
                    </div>
                    <div className="calc-result-number">
                      ₹{calculatedEMI.toLocaleString('en-IN')} / month
                    </div>
                    <div style={{ fontSize: "0.75rem", opacity: 0.7, marginTop: "0.2rem" }}>
                      Calculated on standard monthly compounding formula
                    </div>
                  </div>
                </div>
              </div>

              {/* Sidebar Booking Card */}
              <div>
                <div className="detail-sidebar-card">
                  <div className="sidebar-agent-info">
                    <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80" alt="Mayuri Valangar" className="sidebar-agent-avatar" />
                    <div>
                      <h5 style={{ color: "var(--haven-white)", fontSize: "1.1rem", marginBottom: "0.2rem" }}>Mayuri Valangar</h5>
                      <div style={{ fontSize: "0.75rem", color: "var(--haven-gold)", letterSpacing: "0.08em", textTransform: "uppercase" }}>
                        Chief Architectural Advisor
                      </div>
                      <div style={{ fontSize: "0.78rem", color: "var(--haven-text-light-muted)", marginTop: "0.2rem" }}>
                        Direct Desk: +91 98765 43210
                      </div>
                    </div>
                  </div>

                  <h4 style={{ fontSize: "1.25rem", color: "var(--haven-white)", marginBottom: "0.5rem" }}>
                    Schedule a Private Showing
                  </h4>
                  <p style={{ fontSize: "0.8rem", color: "var(--haven-text-light-muted)", marginBottom: "1.2rem" }}>
                    Discrete, NDA-protected walkthrough with complete architectural blueprints.
                  </p>

                  <form className="sidebar-form" onSubmit={handleShowingSubmit}>
                    <div>
                      <input type="text" name="clientName" placeholder="Your Full Name" required />
                    </div>
                    <div>
                      <input type="tel" name="clientPhone" placeholder="Phone Number (+91...)" required />
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.5rem" }}>
                      <input type="date" name="tourDate" required style={{ colorScheme: "dark" }} />
                      <select name="timeSlot">
                        <option value="Morning (10 AM)">Morning (10 AM)</option>
                        <option value="Afternoon (2 PM)">Afternoon (2 PM)</option>
                        <option value="Twilight / Golden Hour (5 PM)">Twilight (5 PM)</option>
                      </select>
                    </div>
                    <div>
                      <select name="tourType">
                        <option value="In-Person VIP Tour">In-Person VIP Tour</option>
                        <option value="Virtual 3D Stream">Architect-Guided 3D Stream</option>
                      </select>
                    </div>
                    <div>
                      <textarea name="notes" rows="2" placeholder="Special requirements or questions..."></textarea>
                    </div>
                    <button type="submit" className="btn-primary" style={{ width: "100%", justifyContent: "center" }}>
                      <Icon name="calendar" style={{  width: 16, height: 16  }} />
                      <span>Confirm Showing Request</span>
                    </button>
                  </form>

                  {/* WhatsApp Direct Contact Button inside Modal */}
                  <a 
                    href={getWhatsAppLink(activeProperty)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-whatsapp-card"
                    style={{ width: "100%", justifyContent: "center", marginTop: "1rem", padding: "0.8rem" }}
                  >
                    <Icon name="message-circle" style={{  width: 16, height: 16  }} />
                    <span>Inquire via WhatsApp Directly</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ====================================================================
          14. WISHLIST SLIDE-OVER DRAWER
          ==================================================================== */}
      <div className={`mobile-drawer-overlay ${isWishlistOpen ? 'active' : ''}`} onClick={() => setIsWishlistOpen(false)}></div>
      <aside className={`wishlist-drawer ${isWishlistOpen ? 'active' : ''}`}>
        <div className="wishlist-header">
          <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
            <Icon name="heart" style={{  width: 20, height: 20, color: "var(--haven-gold)"  }} />
            <h4 style={{ color: "var(--haven-white)", fontSize: "1.2rem", margin: 0 }}>Your Saved Portfolio ({wishlist.length})</h4>
          </div>
          <button onClick={() => setIsWishlistOpen(false)} style={{ color: "var(--haven-white)" }}>
            <Icon name="x" style={{  width: 22, height: 22  }} />
          </button>
        </div>

        <div className="wishlist-items-container">
          {wishlist.length === 0 ? (
            <div style={{ textAlign: "center", padding: "4rem 1rem", color: "var(--haven-text-muted)" }}>
              <Icon name="heart" style={{  width: 44, height: 44, margin: "0 auto 1rem auto", color: "var(--haven-gold)"  }} />
              <h5 style={{ color: "var(--haven-green-deep)", fontSize: "1.2rem", marginBottom: "0.4rem" }}>No Saved Residences</h5>
              <p style={{ fontSize: "0.85rem" }}>Click the heart icon on any estate card to curate your private portfolio.</p>
            </div>
          ) : (
            properties.filter(p => wishlist.includes(p.id)).map(prop => (
              <div className="wishlist-item-card" key={prop.id}>
                <img src={prop.images[0]} alt={prop.name} className="wishlist-item-thumb" />
                <div className="wishlist-item-body">
                  <div className="wishlist-item-price">{prop.priceDisplay}</div>
                  <h4 className="wishlist-item-title">{prop.name}</h4>
                  <div style={{ fontSize: "0.75rem", color: "var(--haven-text-muted)" }}>{prop.locality}, {prop.city}</div>
                  <div style={{ display: "flex", gap: "0.8rem", marginTop: "0.4rem" }}>
                    <button 
                      onClick={() => { setActiveProperty(prop); setActiveGalleryIndex(0); setIsWishlistOpen(false); }}
                      style={{ fontSize: "0.75rem", color: "var(--haven-green-deep)", fontWeight: 600 }}
                    >
                      View
                    </button>
                    <button 
                      className="wishlist-remove-btn" 
                      onClick={() => toggleWishlist(prop.id)}
                    >
                      <Icon name="trash-2" style={{  width: 12, height: 12  }} />
                      <span>Remove</span>
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <div style={{ padding: "1.5rem", background: "var(--haven-beige-light)", borderTop: "1px solid var(--haven-border-subtle)" }}>
          <a 
            href={getWhatsAppLink()} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="btn-dark" 
            style={{ width: "100%", justifyContent: "center" }}
          >
            <Icon name="message-circle" style={{  width: 16, height: 16  }} />
            <span>Inquire About Saved Portfolio</span>
          </a>
        </div>
      </aside>

      {/* ====================================================================
          15. TOAST NOTIFICATION
          ==================================================================== */}
      <div className={`haven-toast ${toast.show ? 'show' : ''}`} id="havenToast">
        <Icon name="check-circle" style={{  color: "var(--haven-gold)", width: 20, height: 20  }} />
        <span>{toast.message}</span>
      </div>
    </div>
  );
}

// Mount the React Application
const rootElement = document.getElementById("root");
if (rootElement) {
  const root = ReactDOM.createRoot(rootElement);
  root.render(<HavenApp />);
}
