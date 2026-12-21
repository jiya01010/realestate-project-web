/**
 * HAVEN Luxury Real Estate - Property Database
 * Curated luxury properties across Surat, Ahmedabad, Mumbai, Vadodara & Coastal Havens
 */

const PROPERTIES_DATA = [
  {
    id: "haven-01",
    name: "The Glass Pavilion & Twilight Estate",
    tagline: "Cantilevered glass architectural masterpiece with private infinity pool and botanical grove",
    featured: true,
    exclusive: true,
    lifestyle: "Private Retreats",
    purpose: "buy", // "buy" or "rent"
    type: "Modern Villa",
    price: 145000000, // ₹14.50 Cr
    priceDisplay: "₹14.50 Cr",
    rentPriceDisplay: null,
    city: "Surat",
    locality: "Dumas Road",
    address: "Plot 14, Riverfront Sanctuary, Dumas Road, Surat, Gujarat 395007",
    bedrooms: 5,
    bathrooms: 6,
    areaSqFt: 8400,
    yearBuilt: 2024,
    facing: "South-West (Sunset View)",
    parking: "4 Covered Bays",
    furnishing: "Bespoke Italian Furnished",
    reraId: "PR/GJ/SURAT/SURAT-CITY/RAA09821/2024",
    coordinates: { lat: 21.1345, lng: 72.7126 },
    images: [
      "assets/images/hero-villa.jpg",
      "assets/images/featured-villa.jpg",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1600&q=80"
    ],
    description: "Conceived by visionary architects, The Glass Pavilion stands as a testament to modern minimalism and tranquil living. Encased in floor-to-ceiling acoustic glass, the estate floats over an illuminated infinity swimming pool and manicured Zen foliage. With double-height living spaces, imported Italian Calacatta marble, and custom climate controls, this home redefines bespoke coastal luxury in Surat.",
    amenities: [
      "Private Heated Infinity Pool",
      "Smart Biometric & Creston Home Automation",
      "Private Elevator to Master Suite",
      "Sub-Zero & Wolf Gourmet Kitchen",
      "Acoustically Tuned Screening Room",
      "Bespoke Wine Cellar (500 Bottles)",
      "Solar Pergola & EV High-Speed Chargers",
      "24/7 Monitored Concierge & Security"
    ],
    floorPlan: {
      levels: 3,
      rooms: "5 En-Suite Bedrooms + Powder Room + Maid Quarters + 2 Lounges",
      highlights: "Open cantilever mezzanine, panoramic pool-facing deck, skylit master bath"
    },
    nearby: [
      { name: "Surat International Airport", distance: "6.2 km", time: "12 mins" },
      { name: "Dumas Beach Promenade", distance: "1.8 km", time: "4 mins" },
      { name: "VR Surat Mall", distance: "5.5 km", time: "10 mins" },
      { name: "Surat Tennis & Country Club", distance: "3.4 km", time: "7 mins" }
    ]
  },
  {
    id: "haven-02",
    name: "Aethelgard Forest Cantilever Residence",
    tagline: "Dramatic structural cantilever framed by towering pine trees and illuminated reflection ponds",
    featured: true,
    exclusive: true,
    lifestyle: "Minimal Homes",
    purpose: "buy",
    type: "Modern Villa",
    price: 182500000, // ₹18.25 Cr
    priceDisplay: "₹18.25 Cr",
    rentPriceDisplay: null,
    city: "Ahmedabad",
    locality: "Sindhu Bhavan Road",
    address: "Aethelgard Enclave, Off SBR, Bodakdev Extension, Ahmedabad, Gujarat 380054",
    bedrooms: 6,
    bathrooms: 7,
    areaSqFt: 11200,
    yearBuilt: 2025,
    facing: "North-East (Vaastu Compliant)",
    parking: "6 Cars (Basement Garage)",
    furnishing: "Ultra-Luxury Designer",
    reraId: "PR/GJ/AHMEDABAD/AHMEDABAD-CITY/RAA11042/2025",
    coordinates: { lat: 23.0396, lng: 72.5029 },
    images: [
      "assets/images/featured-villa.jpg",
      "assets/images/hero-villa.jpg",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1600&q=80"
    ],
    description: "Aethelgard is an architectural triumph inspired by Scandinavian modernism and Japanese courtyard principles. Characterized by expansive open slabs that seem to defy gravity above a tranquil reflecting pool, every room enjoys undisturbed views of private pine tree groves and sculpted water bodies. Built for the most discerning connoisseur of space, light, and materiality.",
    amenities: [
      "Cantilevered Observation Lounge",
      "Sunken Outdoor Firepit & Water Body",
      "Lap Pool with Hydrotherapy Jets",
      "Private Fitness & Pilates Studio",
      "Zen Meditation Rock Garden",
      "Dornbracht Spa Showers & Japanese Soaking Tubs",
      "Separate Staff Accommodation & Butler Pantry",
      "Gated High-Security Perimeter"
    ],
    floorPlan: {
      levels: 2,
      rooms: "6 En-Suite Suites + Study + Library + Formal Banquet Hall",
      highlights: "Dual master suites, frameless corner glass, expansive courtyard"
    },
    nearby: [
      { name: "Sindhu Bhavan High Street", distance: "1.2 km", time: "3 mins" },
      { name: "Sardar Vallabhbhai Patel Airport", distance: "17.5 km", time: "30 mins" },
      { name: "SG Highway Financial District", distance: "2.8 km", time: "6 mins" },
      { name: "Zydus Hospital", distance: "4.1 km", time: "8 mins" }
    ]
  },
  {
    id: "haven-03",
    name: "The Sky Atrium Penthouse",
    tagline: "Triplex sky palace overlooking the Arabian Sea with private rooftop helipad and plunge pool",
    featured: true,
    exclusive: true,
    lifestyle: "Urban Living",
    purpose: "buy",
    type: "Penthouse",
    price: 385000000, // ₹38.50 Cr
    priceDisplay: "₹38.50 Cr",
    rentPriceDisplay: "₹9.50 Lakh / mo",
    city: "Mumbai",
    locality: "Worli Sea Face",
    address: "Tower Luminare, 42nd - 44th Floors, Worli Sea Face, Mumbai 400018",
    bedrooms: 5,
    bathrooms: 6,
    areaSqFt: 9800,
    yearBuilt: 2024,
    facing: "West (Direct Sea Facing)",
    parking: "5 Valet Slots",
    furnishing: "Poliform & B&B Italia Curated",
    reraId: "P51900028714",
    coordinates: { lat: 19.0178, lng: 72.8155 },
    images: [
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1600&q=80"
    ],
    description: "Perched 42 floors above the Worli Sea Face, this crown triplex commands 270-degree unbroken views of the Bandra-Worli Sea Link and the Arabian horizon. Featuring a 24-foot double-height gallery, bespoke private elevator, rooftop heated infinity plunge pool, and museum-grade art wall illumination.",
    amenities: [
      "Private High-Speed Elevator with Penthouse Key",
      "Rooftop Infinity Plunge Pool & Sky Deck",
      "270° Ocean & Sea Link Panoramic Vistas",
      "Private Cigar Lounge & Temperature-Controlled Humidor",
      "Private Spa Suite with Steam & Sauna",
      "Butler Pantry & Commercial Grade Catering Station",
      "Concierge Yacht Charter Service Privileges",
      "Integrated Bang & Olufsen Acoustic System"
    ],
    floorPlan: {
      levels: 3,
      rooms: "5 Sky Suites + Grand Salon + Executive Office + Sky Terrace",
      highlights: "Direct ocean-facing wrap terrace, glass staircase, observation lounge"
    },
    nearby: [
      { name: "Bandra-Worli Sea Link", distance: "1.5 km", time: "4 mins" },
      { name: "BKC Financial Hub", distance: "11 km", time: "20 mins" },
      { name: "The St. Regis Mumbai", distance: "3.2 km", time: "8 mins" },
      { name: "Chhatrapati Shivaji Maharaj Airport", distance: "16 km", time: "28 mins" }
    ]
  },
  {
    id: "haven-04",
    name: "The Zen Courtyard Villa",
    tagline: "Serene heritage-infused contemporary haven wrapped around ancient banyan trees and water courtyards",
    featured: true,
    exclusive: false,
    lifestyle: "Minimal Homes",
    purpose: "buy",
    type: "Modern Villa",
    price: 78000000, // ₹7.80 Cr
    priceDisplay: "₹7.80 Cr",
    rentPriceDisplay: "₹2.75 Lakh / mo",
    city: "Vadodara",
    locality: "Alkapuri",
    address: "18 Royal Palms Enclave, RC Dutt Road, Alkapuri, Vadodara, Gujarat 390007",
    bedrooms: 4,
    bathrooms: 5,
    areaSqFt: 6200,
    yearBuilt: 2023,
    facing: "East (Morning Sun)",
    parking: "3 Covered Spots",
    furnishing: "Semi-Furnished Premium Teak",
    reraId: "PR/GJ/VADODARA/VADODARA/RAA06124/2023",
    coordinates: { lat: 22.3107, lng: 73.1706 },
    images: [
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1600&q=80"
    ],
    description: "Nestled in the most prestigious avenue of Vadodara, The Zen Courtyard harmoniously weaves exposed board-marked concrete with warm Burma teak and native stone. Centered around a tranquil water courtyard with koi ponds, the residence offers exceptional quietude while remaining moments away from the city's finest cultural landmarks.",
    amenities: [
      "Central Water Courtyard with Koi Pond",
      "Burma Teak Architectural Millwork",
      "Private Swimming Pool & Sunken Deck",
      "Lutron Intelligent Lighting System",
      "Solar Water Heating & Rainwater Harvesting",
      "Independent Service Quarters",
      "Lush Landscaped Lawns by Master Horticulturalists",
      "Security Guard Post with CCTV Net"
    ],
    floorPlan: {
      levels: 2,
      rooms: "4 Master Bedrooms + Courtyard Study + Family Den",
      highlights: "All rooms wrap around central water atrium for cross-ventilation"
    },
    nearby: [
      { name: "Vadodara Railway Station", distance: "2.1 km", time: "5 mins" },
      { name: "Vadodara Airport", distance: "6.8 km", time: "15 mins" },
      { name: "Sayaji Baug & Museum", distance: "2.5 km", time: "6 mins" },
      { name: "Inorbit Mall Vadodara", distance: "2.9 km", time: "7 mins" }
    ]
  },
  {
    id: "haven-05",
    name: "The Monolith Riverside Villa",
    tagline: "Bold brutalist geometry meets lavish waterfront openness in the coveted Vesu corridor",
    featured: false,
    exclusive: true,
    lifestyle: "Private Retreats",
    purpose: "buy",
    type: "Modern Villa",
    price: 92000000, // ₹9.20 Cr
    priceDisplay: "₹9.20 Cr",
    rentPriceDisplay: null,
    city: "Surat",
    locality: "Vesu VIP Road",
    address: "Bespoke Row 3, Vesu Canal Walk, Surat, Gujarat 395007",
    bedrooms: 5,
    bathrooms: 5,
    areaSqFt: 7100,
    yearBuilt: 2024,
    facing: "North",
    parking: "4 Cars",
    furnishing: "Fully Furnished Designer",
    reraId: "PR/GJ/SURAT/SURAT-CITY/RAA10243/2024",
    coordinates: { lat: 21.1488, lng: 72.7766 },
    images: [
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1600&q=80"
    ],
    description: "The Monolith is defined by sculpted fluted stone fins, glass bridges, and cascading water features. Located in high-end Vesu, this villa balances ultra-modern aesthetics with absolute domestic comfort. The ground level flows effortlessly into an alfresco barbecue deck and infinity plunge pool.",
    amenities: [
      "Sculpted Architectural Stone Façade",
      "Private Swimming Pool & Jacuzzi",
      "Home Theatre with 4K Laser Projection",
      "Italian Kitchen with Island Breakfast Counter",
      "Motorized Louvered Pergola",
      "Electric Car Charging Hub"
    ],
    floorPlan: {
      levels: 3,
      rooms: "5 Bedrooms + AV Lounge + Terrace Barbecue Lounge",
      highlights: "Glass bridge connecting private bedroom wing with guest lounge"
    },
    nearby: [
      { name: "Surat Diamond Bourse", distance: "9.5 km", time: "18 mins" },
      { name: "VR Mall Surat", distance: "3.2 km", time: "6 mins" },
      { name: "Lancers Army School", distance: "1.8 km", time: "4 mins" }
    ]
  },
  {
    id: "haven-06",
    name: "The Orobianco Sky Villa",
    tagline: "Ultra-luxury double-height duplex mansion floating high above Ahmedabad's premier district",
    featured: true,
    exclusive: true,
    lifestyle: "Urban Living",
    purpose: "buy",
    type: "Penthouse",
    price: 125000000, // ₹12.50 Cr
    priceDisplay: "₹12.50 Cr",
    rentPriceDisplay: "₹4.20 Lakh / mo",
    city: "Ahmedabad",
    locality: "Ambli-Bopal Road",
    address: "Orobianco Sky Residences, 19th & 20th Floors, Ambli Road, Ahmedabad, Gujarat 380058",
    bedrooms: 4,
    bathrooms: 5,
    areaSqFt: 6800,
    yearBuilt: 2024,
    facing: "East-Facing Sunrise Deck",
    parking: "4 Reserved Basement Slots",
    furnishing: "Armani Casa Furnishings",
    reraId: "PR/GJ/AHMEDABAD/AHMEDABAD-CITY/RAA09915/2024",
    coordinates: { lat: 23.0305, lng: 72.4832 },
    images: [
      "https://images.unsplash.com/photo-1567496898669-ee935f5f647a?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?auto=format&fit=crop&w=1600&q=80"
    ],
    description: "Rising above the serene tree line of Ambli, The Orobianco duplex sky villa features 22-foot high double-glazed windows framing sunset views across western Ahmedabad. Finished in pristine white Statuario marble, brushed bronze fixtures, and an expansive botanical terrace with temperature-controlled plunge pool.",
    amenities: [
      "Double-Height Glass Living Pavilion",
      "Private Sky Terrace with Plunge Pool",
      "Dedicated High-Speed Private Lift",
      "Integrated Smart Home Climate & Mood Lighting",
      "Temperature Controlled Wine Wall",
      "Clubhouse Access with Tennis Court & Olympic Pool"
    ],
    floorPlan: {
      levels: 2,
      rooms: "4 En-Suite Suites + Mezzanine Library + Sky Lounge",
      highlights: "Double-height living room with grand floating marble staircase"
    },
    nearby: [
      { name: "Taj Skyline Ahmedabad", distance: "2.3 km", time: "5 mins" },
      { name: "SG Highway", distance: "3.5 km", time: "7 mins" },
      { name: "Ahmedabad One Mall", distance: "6.2 km", time: "14 mins" }
    ]
  },
  {
    id: "haven-07",
    name: "The Belvedere Marine Penthouse",
    tagline: "Panoramic Arabian oceanfront sanctuary on Pali Hill with private terrace garden",
    featured: false,
    exclusive: true,
    lifestyle: "Urban Living",
    purpose: "rent",
    type: "Penthouse",
    price: 240000000,
    priceDisplay: "₹24.00 Cr",
    rentPriceDisplay: "₹7.50 Lakh / mo",
    city: "Mumbai",
    locality: "Bandra West",
    address: "Belvedere Manor, Nargis Dutt Road, Pali Hill, Bandra West, Mumbai 400050",
    bedrooms: 4,
    bathrooms: 4,
    areaSqFt: 5400,
    yearBuilt: 2023,
    facing: "West (Ocean Facing)",
    parking: "3 Reserved Covered Bays",
    furnishing: "Designer Curated Furnished",
    reraId: "P51800017420",
    coordinates: { lat: 19.0626, lng: 72.8272 },
    images: [
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1600&q=80"
    ],
    description: "Located along Mumbai's most prestigious hillside ridge, The Belvedere offers serene tree-canopy tranquility paired with immediate ocean panoramas. Available for selective long-term lease or acquisition, this penthouse represents discreet understated luxury.",
    amenities: [
      "Expansive Wrap-Around Sea View Terrace",
      "Private Plunge Pool & Outdoor Shower",
      "Solid Smoked Oak Hardwood Flooring",
      "Miele Integrated Kitchen Suite",
      "24/7 White-Glove Security & Valet"
    ],
    floorPlan: {
      levels: 1,
      rooms: "4 En-Suite Suites + Study + Terrace Lounge",
      highlights: "Seamless indoor-outdoor sliding glass panels opening to Arabian Sea breeze"
    },
    nearby: [
      { name: "Bandra Bandstand", distance: "1.2 km", time: "4 mins" },
      { name: "Bandra Kurla Complex (BKC)", distance: "8.5 km", time: "18 mins" },
      { name: "Carter Road Promenade", distance: "0.8 km", time: "2 mins" }
    ]
  },
  {
    id: "haven-08",
    name: "Sylvan Sanctuary Manor",
    tagline: "Eco-luxe modern pavilion set amidst lush 2-acre private fruit orchards and green corridors",
    featured: false,
    exclusive: false,
    lifestyle: "Private Retreats",
    purpose: "buy",
    type: "Modern Villa",
    price: 59000000, // ₹5.90 Cr
    priceDisplay: "₹5.90 Cr",
    rentPriceDisplay: "₹1.90 Lakh / mo",
    city: "Vadodara",
    locality: "Vasna-Bhayli",
    address: "Sylvan Enclave, Green Belt Corridor, Vasna-Bhayli Road, Vadodara, Gujarat 391410",
    bedrooms: 4,
    bathrooms: 5,
    areaSqFt: 5800,
    yearBuilt: 2024,
    facing: "North-East",
    parking: "4 Cars",
    furnishing: "Semi-Furnished Contemporary",
    reraId: "PR/GJ/VADODARA/VADODARA/RAA08543/2024",
    coordinates: { lat: 22.2891, lng: 73.1255 },
    images: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1600&q=80"
    ],
    description: "Sylvan Sanctuary Manor re-envisions agrarian country estates into an ultra-modern eco-luxury residence. Featuring rammed earth accent walls, extensive solar pergolas, a 25-meter natural bio-swimming pool, and private organic gardens.",
    amenities: [
      "Natural Bio-Filtration Swimming Pool",
      "Zero-Carbon Solar Grid & Battery Storage",
      "Organic Kitchen Garden & Fruit Orchard",
      "Double Glazed Argon-Filled Thermal Windows",
      "Perimeter Security Laser Fence"
    ],
    floorPlan: {
      levels: 2,
      rooms: "4 Bedrooms + Greenhouse Lounge + Yoga Shala",
      highlights: "Glass pavilion dining room projecting into organic orchard"
    },
    nearby: [
      { name: "Bhayli High Street", distance: "1.5 km", time: "4 mins" },
      { name: "Navrachana International School", distance: "3.2 km", time: "7 mins" },
      { name: "Vadodara Airport", distance: "14 km", time: "25 mins" }
    ]
  },
  {
    id: "haven-09",
    name: "The Solarium Loft",
    tagline: "Industrial-chic architectural loft with double-height windows and canal views",
    featured: false,
    exclusive: false,
    lifestyle: "Investment Spaces",
    purpose: "rent",
    type: "Architectural Studio",
    price: 38500000, // ₹3.85 Cr
    priceDisplay: "₹3.85 Cr",
    rentPriceDisplay: "₹1.45 Lakh / mo",
    city: "Surat",
    locality: "Piplod",
    address: "The Loft Arches, Canal Road, Piplod, Surat, Gujarat 395007",
    bedrooms: 2,
    bathrooms: 2,
    areaSqFt: 2900,
    yearBuilt: 2024,
    facing: "North-West",
    parking: "2 Basement Slots",
    furnishing: "Fully Furnished Scandinavian",
    reraId: "PR/GJ/SURAT/SURAT-CITY/RAA07119/2024",
    coordinates: { lat: 21.1612, lng: 72.7754 },
    images: [
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1600&q=80"
    ],
    description: "A rare design loft offering expansive 18-foot ceilings, exposed steel trusses, polished terrazzo flooring, and bespoke modular partitions. Ideal for creative leaders, innovators, or high-yielding rental portfolios in Surat's bustling lifestyle corridor.",
    amenities: [
      "18ft Double Height Ceilings",
      "Custom Blackened Steel Spiral Staircase",
      "Polished Microcement & Terrazzo Flooring",
      "Smart Access Keypad & Video Intercom",
      "High-Yield Rental Track Record"
    ],
    floorPlan: {
      levels: 2,
      rooms: "2 Bedrooms + Mezzanine Creative Studio + Open Kitchen",
      highlights: "Open mezzanine overlooking grand sunlit salon"
    },
    nearby: [
      { name: "Rahul Raj Mall", distance: "1.1 km", time: "3 mins" },
      { name: "Surat Airport", distance: "7.5 km", time: "14 mins" },
      { name: "SVNIT Campus", distance: "2.4 km", time: "5 mins" }
    ]
  },
  {
    id: "haven-10",
    name: "Elysian Terrace Garden Estate",
    tagline: "Verdant stepped terraces blending modern concrete lines with cascading hanging gardens",
    featured: true,
    exclusive: false,
    lifestyle: "Private Retreats",
    purpose: "buy",
    type: "Modern Villa",
    price: 112000000, // ₹11.20 Cr
    priceDisplay: "₹11.20 Cr",
    rentPriceDisplay: "₹3.80 Lakh / mo",
    city: "Ahmedabad",
    locality: "Bodakdev",
    address: "Elysian Enclave, Judges Bungalow Road, Bodakdev, Ahmedabad, Gujarat 380054",
    bedrooms: 5,
    bathrooms: 6,
    areaSqFt: 7900,
    yearBuilt: 2024,
    facing: "East",
    parking: "4 Reserved Spots",
    furnishing: "Ultra-Luxury Bespoke",
    reraId: "PR/GJ/AHMEDABAD/AHMEDABAD-CITY/RAA09418/2024",
    coordinates: { lat: 23.0412, lng: 72.5186 },
    images: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1600&q=80"
    ],
    description: "Conceived as a living mountain of stepped terraces, Elysian blends crisp geometric concrete with flowering wisteria, jasmine creepers, and infinity water mirrors. Located in upscale Bodakdev, it offers unrivaled seclusion with world-class connectivity.",
    amenities: [
      "Stepped Rooftop Botanical Garden",
      "Glass-Enclosed Heated Lap Pool",
      "Wine Tasting Room & Cigar Cellar",
      "Double Height Library with Custom Teak Ladders",
      "Automated Solar Shading Blinds"
    ],
    floorPlan: {
      levels: 3,
      rooms: "5 Suites + Private Screening Room + Zen Courtyard",
      highlights: "Stepped garden access from each bedroom level"
    },
    nearby: [
      { name: "SG Highway", distance: "1.0 km", time: "2 mins" },
      { name: "Ahmedabad Golf Club", distance: "4.5 km", time: "10 mins" },
      { name: "Acropolis Mall", distance: "1.8 km", time: "4 mins" }
    ]
  },
  {
    id: "haven-11",
    name: "The Art Deco Heritage Haveli",
    tagline: "Rare colonial Art Deco sea-facing mansion restored to contemporary museum standards",
    featured: true,
    exclusive: true,
    lifestyle: "Investment Spaces",
    purpose: "buy",
    type: "Heritage Haveli",
    price: 450000000, // ₹45.00 Cr
    priceDisplay: "₹45.00 Cr",
    rentPriceDisplay: null,
    city: "Mumbai",
    locality: "Malabar Hill",
    address: "Walkeshwar Road, Malabar Hill, Mumbai 400006",
    bedrooms: 6,
    bathrooms: 8,
    areaSqFt: 12500,
    yearBuilt: 2022,
    facing: "South-West (Arabian Sea)",
    parking: "8 Cars Private Courtyard",
    furnishing: "Curated Antique & Modern Classic",
    reraId: "P51900014022",
    coordinates: { lat: 18.9548, lng: 72.8028 },
    images: [
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1600&q=80"
    ],
    description: "An extraordinary legacy acquisition situated on Mumbai's iconic Malabar Hill promontory. Featuring soaring 16-foot ceilings, period Belgian stained glass, geometric terrazzo floors, and a sweeping terrace that looks directly into Queen's Necklace and the open sea.",
    amenities: [
      "Heritage Art Deco Architecture & Moldings",
      "Private Guarded Gatehouse & Circular Driveway",
      "Historic Carriage House converted to Guest Villa",
      "Infinity Sea-Facing Reflection Pool",
      "Commercial Grade Industrial Kitchen"
    ],
    floorPlan: {
      levels: 3,
      rooms: "6 Staterooms + Ballroom + Library + Staff Wing",
      highlights: "Grand marble staircase with original bronze balustrades"
    },
    nearby: [
      { name: "Hanging Gardens", distance: "0.6 km", time: "2 mins" },
      { name: "Marine Drive", distance: "2.8 km", time: "7 mins" },
      { name: "Breach Candy Hospital", distance: "2.1 km", time: "5 mins" }
    ]
  },
  {
    id: "haven-12",
    name: "Vasuprada Sky Sanctuary",
    tagline: "Minimalist glass tower residence overlooking the Sabarmati Riverfront promenade",
    featured: false,
    exclusive: true,
    lifestyle: "Urban Living",
    purpose: "rent",
    type: "Penthouse",
    price: 85000000,
    priceDisplay: "₹8.50 Cr",
    rentPriceDisplay: "₹3.20 Lakh / mo",
    city: "Ahmedabad",
    locality: "Ashram Road",
    address: "Vasuprada Riverfront Tower, 24th Floor, Ashram Road, Ahmedabad 380009",
    bedrooms: 3,
    bathrooms: 4,
    areaSqFt: 4600,
    yearBuilt: 2024,
    facing: "East (Sabarmati Riverfront)",
    parking: "3 Covered Spots",
    furnishing: "Fully Furnished Minimalist",
    reraId: "PR/GJ/AHMEDABAD/AHMEDABAD-CITY/RAA08112/2024",
    coordinates: { lat: 23.0338, lng: 72.5714 },
    images: [
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1567496898669-ee935f5f647a?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1600&q=80"
    ],
    description: "Framing the Sabarmati riverfront with uninterrupted floor-to-ceiling glass, this sky sanctuary brings the tranquility of moving water into daily urban life. Features acoustic triple glazing, radiant underfloor heating, and Italian porcelain tiles.",
    amenities: [
      "Unobstructed Sabarmati River Views",
      "Acoustic Triple Glazed Facade",
      "Motorized Sliding Shading Screens",
      "Private Sky Terrace Lounge",
      "Valet Parking & 24/7 Security"
    ],
    floorPlan: {
      levels: 1,
      rooms: "3 Luxury Bedrooms + Study + Riverfront Balcony",
      highlights: "Continuous 60ft river-facing glass front"
    },
    nearby: [
      { name: "Sabarmati Riverfront Park", distance: "0.2 km", time: "1 min" },
      { name: "Ellis Bridge", distance: "1.4 km", time: "3 mins" },
      { name: "Ahmedabad Railway Station", distance: "4.5 km", time: "12 mins" }
    ]
  }
];

// Lifestyle Category Data
const LIFESTYLE_DATA = [
  {
    id: "urban-living",
    title: "Urban Living",
    tagline: "Skyline Penthouses & Lofts",
    count: "48 Residences",
    description: "High-altitude architectural sanctuaries perched above India's vibrant cultural and financial capitals.",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",
    filterType: "Penthouse"
  },
  {
    id: "private-retreats",
    title: "Private Retreats",
    tagline: "Botanical & Coastal Mansions",
    count: "34 Estates",
    description: "Secluded botanical compounds and coastal havens designed for timeless serenity and restoration.",
    image: "assets/images/hero-villa.jpg",
    filterType: "Modern Villa"
  },
  {
    id: "minimal-homes",
    title: "Minimal Homes",
    tagline: "Glass Pavilions & Zen Courts",
    count: "29 Spaces",
    description: "Radical clarity, cantilevered slabs, pure concrete lines, and light-filled Zen courtyards.",
    image: "assets/images/featured-villa.jpg",
    filterType: "Modern Villa"
  },
  {
    id: "investment-spaces",
    title: "Investment Spaces",
    tagline: "Prime Capital Assets",
    count: "52 Portfolios",
    description: "Trophy assets, heritage havelis, and bespoke commercial studios with exceptional appreciation.",
    image: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80",
    filterType: "Investment"
  }
];

// Architectural Journal / News Data
const JOURNAL_DATA = [
  {
    id: "j-1",
    title: "The Art of the Cantilever: Engineering Silence in Concrete",
    category: "Architecture",
    date: "November 2026",
    readTime: "5 min read",
    image: "assets/images/featured-villa.jpg",
    summary: "How modern architects in Gujarat and Maharashtra are pushing structural boundaries to eliminate pillars and frame nature."
  },
  {
    id: "j-2",
    title: "Lighting the Twilight: Architectural Illumination & Water",
    category: "Design",
    date: "October 2026",
    readTime: "4 min read",
    image: "assets/images/hero-villa.jpg",
    summary: "Reflections in infinity pools and warm luminescence: crafting night-time atmospheres in modern coastal villas."
  },
  {
    id: "j-3",
    title: "The Revival of Malabar & Dumas: Coastal Heritage in Modern Luxury",
    category: "Market Report",
    date: "October 2026",
    readTime: "7 min read",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80",
    summary: "Why India's ultra-high-net-worth individuals are flocking to bespoke architect-designed private estates."
  }
];
