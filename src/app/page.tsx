'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import CheckoutButton from './components/CheckoutButton';

// Mock dataset for authentic Maharashtra adventures
interface Adventure {
  id: string;
  title: string;
  category: string;
  location: string;
  duration: string;
  price: number;
  rating: string;
  reviewsCount: number;
  difficulty: 'Easy' | 'Moderate' | 'Hard';
  image: string;
  tag: string;
  region: string;
  description: string;
  itinerary: string[];
  inclusions: string[];
}

const ADVENTURES: Adventure[] = [
  {
    id: "kalsubai",
    title: "Kalsubai Sunrise Peak Trek",
    category: "Trekking",
    location: "Bari Village • Igatpuri",
    duration: "1 Day (Overnight)",
    price: 1200,
    rating: "4.9",
    reviewsCount: 342,
    difficulty: "Moderate",
    image: "https://images.unsplash.com/photo-1626621422737-f043f2097a22?w=600",
    tag: "Highest Peak",
    region: "Western Ghats",
    description: "Conquer the highest peak of Maharashtra (1,646 meters) under a blanket of stars and witness a breathtaking golden sunrise over the Sahyadris.",
    itinerary: [
      "10:00 PM - Depart from Mumbai/Pune in a private AC travel bus.",
      "03:00 AM - Reach Bari village (base), brief safety instructions, and start the trek.",
      "06:00 AM - Reach the summit, enjoy the panoramic sunrise, and take photos.",
      "07:30 AM - Start descending back to the base village.",
      "10:00 AM - Breakfast at Bari village and begin the return journey."
    ],
    inclusions: ["AC Transport", "Local Guide & Porter", "Breakfast & Tea", "First Aid Support", "Forest Entry Fees"]
  },
  {
    id: "harishchandragad",
    title: "Harishchandragad Fort & Kokankada Camping",
    category: "Camping",
    location: "Malshej Ghat Region",
    duration: "2 Days • 1 Night",
    price: 1800,
    rating: "4.8",
    reviewsCount: 218,
    difficulty: "Hard",
    image: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=600",
    tag: "Epic Sunsets",
    region: "Malshej Ghat",
    description: "Trek to the historic 6th-century hill fort and camp on the edge of Kokankada—a semi-circular cliff that offers a vertical drop of 1,800 feet.",
    itinerary: [
      "Day 1, 08:00 AM - Depart from Pune/Mumbai towards Khireshwar.",
      "Day 1, 01:00 PM - Reach base village, have lunch, and begin the trek via Pachnai route.",
      "Day 1, 05:30 PM - Reach the top, pitch tents at Kokankada, and watch the sunset.",
      "Day 1, 08:30 PM - Bonfire, dinner, and stargazing session.",
      "Day 2, 06:00 AM - Visit Taramati peak, explore Kedareshwar cave.",
      "Day 2, 10:00 AM - Breakfast, pack tents, and descend to the base."
    ],
    inclusions: ["Dome Tents (Twin Sharing)", "Sleeping Bags & Mats", "Lunch, Dinner & Breakfast", "Expert Trek Leaders", "Bonfire Setup"]
  },
  {
    id: "kolad",
    title: "Kundalika River White Water Rafting",
    category: "Water Sports",
    location: "Kolad • Raigad",
    duration: "1 Day (3 Hours Rafting)",
    price: 1400,
    rating: "4.7",
    reviewsCount: 512,
    difficulty: "Moderate",
    image: "https://images.unsplash.com/photo-1530866495561-507c9faab2ed?w=600",
    tag: "Adrenaline Rush",
    region: "Konkan Coast",
    description: "Experience the thrill of rafting on the fast-flowing rapids of the Kundalika River, the only river in Maharashtra offering active white water rafting.",
    itinerary: [
      "07:30 AM - Arrive at the rafting start point in Kolad.",
      "08:00 AM - Detailed briefing by international-grade instructors and gear distribution.",
      "08:30 AM - Launch the rafts; tackle 10+ Grade II and Grade III rapids.",
      "11:30 AM - End rafting, change into dry clothes, and head to the campsite.",
      "12:30 PM - Traditional Maharashtrian buffet lunch."
    ],
    inclusions: ["Rafting Gear (Helmet, Lifejacket, Paddle)", "IRF Certified Guide", "Rafting Run (12km)", "Buffet Lunch", "Showers & Changing Rooms"]
  },
  {
    id: "devkund",
    title: "Devkund Secret Waterfall Trek",
    category: "Trekking",
    location: "Bhira • Patnus",
    duration: "1 Day",
    price: 999,
    rating: "4.9",
    reviewsCount: 415,
    difficulty: "Easy",
    image: "https://images.unsplash.com/photo-1432406186174-2b24f4860367?w=600",
    tag: "Monsoon Special",
    region: "Koyna Valley",
    description: "Trek through a dense forest trail to find the hidden, crystal-clear pool of Devkund, where three mountain streams plunge into a mesmerizing 150-foot waterfall.",
    itinerary: [
      "06:00 AM - Depart from Pune/Mumbai in shared travelers.",
      "09:00 AM - Reach Patnus village, enjoy a local breakfast.",
      "09:30 AM - Start the forest trek along the Bhira dam backwaters.",
      "11:30 AM - Arrive at the Devkund pool; swim and relax under supervision.",
      "01:30 PM - Return trek to the base village.",
      "03:30 PM - Late lunch and depart back."
    ],
    inclusions: ["Round-trip Transport", "Local Village Entry Fees", "Breakfast & Lunch", "Certified Wilderness Guide"]
  },
  {
    id: "bhandardara",
    title: "Bhandardara Lakeside Fireflies Camping",
    category: "Camping",
    location: "Ahmednagar District",
    duration: "2 Days • 1 Night",
    price: 1500,
    rating: "4.6",
    reviewsCount: 189,
    difficulty: "Easy",
    image: "https://images.unsplash.com/photo-1510312305653-8ed496efae75?w=600",
    tag: "Seasonal Magic",
    region: "Western Ghats",
    description: "Camp under the stars on the edge of Arthur Lake and witness millions of glowing fireflies illuminating the lakeside trees in a natural light show.",
    itinerary: [
      "Day 1, 04:00 PM - Check-in at the lakeside camp, welcome tea and snacks.",
      "Day 1, 05:30 PM - Leisure time, watch the sunset over the lake, or go boating.",
      "Day 1, 07:30 PM - Guided night walk into the forest to witness the fireflies.",
      "Day 1, 09:30 PM - BBQ session followed by dinner and acoustic music.",
      "Day 2, 07:30 AM - Sunrise view, breakfast, and optional kayaking.",
      "Day 2, 10:00 AM - Check-out and departure."
    ],
    inclusions: ["Premium Lake-facing Tents", "Unlimited Dinner (Veg/Non-veg)", "BBQ (Limited)", "Forest Stroll Guide", "Boating & Kayaking"]
  },
  {
    id: "vasota",
    title: "Vasota Jungle Fort Trek & Boat Ride",
    category: "Trekking",
    location: "Bamnoli • Koyna Wildlife",
    duration: "1 Day",
    price: 1350,
    rating: "4.8",
    reviewsCount: 156,
    difficulty: "Moderate",
    image: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=600",
    tag: "Deep Forest",
    region: "Koyna Valley",
    description: "An adventurous trek to a wild fort located deep inside the Koyna Wildlife Sanctuary, accessible only via a scenic 1.5-hour motorboat ride across the Shivsagar lake.",
    itinerary: [
      "07:00 AM - Gather at Bamnoli jetty, boarding of motorboats.",
      "08:30 AM - Reach the forest checkpoint at the base of Vasota.",
      "09:00 AM - Start trekking through the dense jungle (home to leopards and bears).",
      "11:30 AM - Arrive at Vasota Fort summit, explore Babu Kada cliff.",
      "01:00 PM - Start descend back to the lakeside.",
      "03:00 PM - Boat ride back to Bamnoli; hot lunch."
    ],
    inclusions: ["Boat Ferry Charges", "Wildlife Sanctuary Permits", "Forest Guide fees", "Breakfast & Lunch", "Lifejacket for Boat Ride"]
  },
  {
    id: "pawna",
    title: "Pawna Lake Glamping & Barbecue",
    category: "Camping",
    location: "Lonavala Region",
    duration: "2 Days • 1 Night",
    price: 2200,
    rating: "4.7",
    reviewsCount: 612,
    difficulty: "Easy",
    image: "https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?w=600",
    tag: "Luxury Camp",
    region: "Western Ghats",
    description: "Unwind in luxury dome glamping tents right on the banks of Pawna Lake, complete with live music, a private bonfire, and unlimited starters.",
    itinerary: [
      "Day 1, 04:00 PM - Arrive, get allotted to your luxury glamping tent.",
      "Day 1, 05:00 PM - High tea, pakodas, and indoor/outdoor games (cricket, badminton).",
      "Day 1, 07:30 PM - Live music performance by the lake.",
      "Day 1, 08:30 PM - Unlimited BBQ starters served at the table.",
      "Day 1, 10:00 PM - Dinner buffet, followed by stargazing.",
      "Day 2, 08:30 AM - Breakfast, take a dip in the lake, check-out by 11:00 AM."
    ],
    inclusions: ["Luxury Glamping Tent", "Live Music Band", "Unlimited BBQ Starters", "Dinner & Breakfast", "Kayaking & Paddle boating"]
  },
  {
    id: "rajmachi",
    title: "Rajmachi Fort Night Trek & Homestay",
    category: "Trekking",
    location: "Lonavala • Karjat",
    duration: "2 Days • 1 Night",
    price: 1100,
    rating: "4.5",
    reviewsCount: 144,
    difficulty: "Moderate",
    image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=600",
    tag: "Twin Forts",
    region: "Western Ghats",
    description: "Explore the twin fortresses of Shrivardhan and Manaranjan on a thrilling night trek, with an authentic village homestay and local Maharashtrian meals.",
    itinerary: [
      "Day 1, 05:00 PM - Meet at Lonavala Railway Station, transfer to Udhewadi village by 4x4.",
      "Day 1, 07:00 PM - Reach the village homestay, settle in, and have dinner.",
      "Day 1, 08:30 PM - Start the night trek to Shrivardhan fort.",
      "Day 1, 11:00 PM - Return to the homestay for sleep.",
      "Day 2, 06:30 AM - Explore Manaranjan fort and the ancient temples.",
      "Day 2, 09:00 AM - Traditional breakfast, travel back to Lonavala."
    ],
    inclusions: ["4x4 Offroad Transport", "Village Homestay", "Local Dinner & Breakfast", "Experienced Guide", "Historic Fort Tour"]
  },
  {
    id: "malvan",
    title: "Scuba Diving & Water Sports in Malvan",
    category: "Water Sports",
    location: "Malvan • Sindhudurg",
    duration: "2 Days • 1 Night",
    price: 2800,
    rating: "4.9",
    reviewsCount: 283,
    difficulty: "Easy",
    image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=600",
    tag: "Coral Reefs",
    region: "Konkan Coast",
    description: "Dive into the clear waters of Malvan near Sindhudurg Fort to explore vibrant coral reefs and exotic marine life, followed by a suite of thrilling watersports.",
    itinerary: [
      "Day 1, 07:00 AM - Head to the Malvan jetty, board boat to the diving site.",
      "Day 1, 08:30 AM - Scuba training session with PADI instructors.",
      "Day 1, 09:30 AM - 20-minute guided underwater scuba dive with video.",
      "Day 1, 01:00 PM - Authentic Malvani seafood lunch at the beach.",
      "Day 1, 03:00 PM - Watersports: Jet Ski, Banana Ride, Bumper Ride, Parasailing.",
      "Day 2, 09:00 AM - Guided tour of the historic Sindhudurg Sea Fort, check-out."
    ],
    inclusions: ["PADI Instructor & Diving Gear", "Underwater Video & Photos", "5 Watersports Rides", "Malvani Lunch", "Sindhudurg Fort Entry"]
  }
];

const LOCAL_GUIDES = [
  {
    name: "Sanjay Kadam",
    role: "Lead Trekking Guide",
    experience: "12+ Years",
    rating: "4.95",
    trips: "450+",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200",
    bio: "Wilderness First Aid certified. Has summited Kalsubai more than 200 times and knows every hidden trail of Harishchandragad.",
    languages: ["Marathi", "Hindi", "English"]
  },
  {
    name: "Ananya Deshmukh",
    role: "Scuba Instructor & Marine Biologist",
    experience: "6 Years",
    rating: "4.92",
    trips: "180+",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200",
    bio: "PADI certified instructor. Specializes in marine life education and underwater safety around the Sindhudurg coastal belt.",
    languages: ["English", "Hindi", "Marathi"]
  },
  {
    name: "Rahul Shinde",
    role: "Rafting Captain",
    experience: "8 Years",
    rating: "4.88",
    trips: "320+",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200",
    bio: "International Rafting Federation (IRF) Grade-3 captain. Expert in swift water rescue operations on the Kundalika river.",
    languages: ["Marathi", "Hindi"]
  }
];

const REGIONS = [
  {
    name: "Western Ghats",
    description: "Lush valleys, soaring peaks, and mist-covered ancient forts.",
    count: 4,
    image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=300"
  },
  {
    name: "Konkan Coast",
    description: "Golden beaches, historic sea forts, and pristine water adventures.",
    count: 2,
    image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=300"
  },
  {
    name: "Malshej Ghat",
    description: "Cascading waterfalls, deep gorges, and dramatic cliff faces.",
    count: 1,
    image: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=300"
  },
  {
    name: "Koyna Valley",
    description: "Dense evergreen forests, wildlife sanctuaries, and scenic backwaters.",
    count: 2,
    image: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=300"
  }
];

const FAQS = [
  {
    question: "Is trekking in the Sahyadris safe during the heavy monsoons?",
    answer: "Yes, but only with certified guides. Our guides monitor weather warnings in real-time, carry safety ropes, and are trained in Wilderness First Aid. We also recommend using our AI Safety Scan before your trek to ensure you have packed all essential monsoon gear (such as a rain jacket and proper hiking shoes)."
  },
  {
    question: "How does the AI Safety Scan work?",
    answer: "Our AI Safety Scan uses a custom-trained YOLOv8 computer vision model. You simply take a photo of your packed gear laid out on the floor, upload it, and the model scans it in real-time to detect essential items like trekking backpacks, water bottles, and hiking boots. If anything is missing, it suggests rentals which you can book instantly."
  },
  {
    question: "Do I need prior swimming experience for Kundalika River rafting?",
    answer: "No, prior swimming experience is not required. Every participant is fitted with a high-buoyancy lifejacket and helmet, and each raft is steered by an experienced, IRF-certified river guide who conducts a comprehensive safety briefing before launching."
  },
  {
    question: "Can I cancel or reschedule my adventure booking?",
    answer: "We offer a 100% refund for cancellations made up to 48 hours before the trip starts. For cancellations within 48 hours, you can reschedule your trip to any future date within 6 months at no extra cost."
  }
];

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedDifficulty, setSelectedDifficulty] = useState('All');
  const [selectedRegion, setSelectedRegion] = useState('All');
  
  // Interactive UI states
  const [quickViewTrip, setQuickViewTrip] = useState<Adventure | null>(null);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  // Filtered adventures logic
  const filteredAdventures = useMemo(() => {
    return ADVENTURES.filter(trip => {
      const matchesSearch = 
        trip.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        trip.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
        trip.region.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesCategory = selectedCategory === 'All' || trip.category === selectedCategory;
      const matchesDifficulty = selectedDifficulty === 'All' || trip.difficulty === selectedDifficulty;
      const matchesRegion = selectedRegion === 'All' || trip.region === selectedRegion;

      return matchesSearch && matchesCategory && matchesDifficulty && matchesRegion;
    });
  }, [searchQuery, selectedCategory, selectedDifficulty, selectedRegion]);

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 antialiased selection:bg-orange-500 selection:text-white">
      
      {/* Premium Glassmorphic Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-slate-100 sticky top-0 z-40 px-6 py-4 transition-all duration-300">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-orange-500 flex items-center justify-center text-white font-black text-xl shadow-md group-hover:scale-105 transition-transform">
              M
            </div>
            <span className="text-2xl font-black tracking-tight text-slate-900">
              Maha<span className="text-orange-500 bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent">Adventure</span>
            </span>
          </Link>
          <nav className="hidden md:flex items-center gap-8 text-sm font-bold text-slate-600">
            <a href="#trips" className="hover:text-blue-600 transition-colors">Explore Trips</a>
            <a href="#regions" className="hover:text-blue-600 transition-colors">Regions</a>
            <a href="#guides" className="hover:text-blue-600 transition-colors">Local Guides</a>
            <a href="#faqs" className="hover:text-blue-600 transition-colors">Safety FAQ</a>
            <Link href="/gear-check" className="bg-orange-500 hover:bg-orange-600 text-white px-5 py-2.5 rounded-xl shadow-md hover:shadow-lg hover:translate-y-[-1px] transition-all flex items-center gap-2">
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/>
              </svg>
              AI Safety Scan
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-slate-950 text-white relative overflow-hidden py-32 px-6">
        <div 
          className="absolute inset-0 opacity-30 bg-cover bg-center mix-blend-overlay scale-105 transform motion-safe:animate-[pulse_8s_ease-in-out_infinite]" 
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200')" }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/70 to-transparent"></div>
        
        <div className="max-w-5xl mx-auto text-center relative z-10 space-y-8">
          <span className="inline-flex items-center gap-1.5 bg-orange-500/10 text-orange-400 text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full border border-orange-500/20 backdrop-blur-sm">
            <span className="w-2 h-2 rounded-full bg-orange-500 animate-ping"></span>
            Sahyadri Exploration Portal
          </span>
          <h1 className="text-5xl md:text-7xl font-black tracking-tight leading-tight">
            Escape the City.<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-amber-300 to-yellow-400">
              Explore Maharashtra.
            </span>
          </h1>
          <p className="text-lg md:text-xl text-slate-300 max-w-3xl mx-auto font-medium leading-relaxed">
            Book verified treks, lakeside camping setups, and thrilling water sports managed directly by certified local guides. Fully integrated with AI safety gear checks.
          </p>
          
          {/* Search & Filter Bar */}
          <div className="bg-white/10 backdrop-blur-md p-3 rounded-2xl border border-white/10 max-w-3xl mx-auto flex flex-col md:flex-row gap-2 shadow-2xl">
            <div className="flex-1 flex items-center gap-2 bg-white rounded-xl px-4 py-3">
              <svg className="w-5 h-5 text-slate-400 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
              </svg>
              <input 
                type="text" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search treks, rafting, camping (e.g. Kalsubai)..." 
                className="w-full text-slate-900 font-semibold focus:outline-none placeholder:text-slate-400 text-sm"
              />
            </div>
            <a href="#trips" className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-8 py-3.5 rounded-xl transition-all shadow-md flex items-center justify-center gap-2 text-sm shrink-0 hover:shadow-lg">
              Explore Now
            </a>
          </div>

          {/* Quick Trust Badges */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto pt-8 text-xs text-slate-400 font-bold tracking-wide uppercase">
            <div className="flex items-center justify-center gap-2 bg-white/5 py-2.5 px-4 rounded-xl border border-white/5">
              🛡️ Verified Operators
            </div>
            <div className="flex items-center justify-center gap-2 bg-white/5 py-2.5 px-4 rounded-xl border border-white/5">
              🩺 Safety First Certified
            </div>
            <div className="flex items-center justify-center gap-2 bg-white/5 py-2.5 px-4 rounded-xl border border-white/5">
              🤖 AI Gear Audited
            </div>
            <div className="flex items-center justify-center gap-2 bg-white/5 py-2.5 px-4 rounded-xl border border-white/5">
              💳 Secure Checkout
            </div>
          </div>
        </div>
      </section>

      {/* Interactive AI Gear Scanner Callout */}
      <section className="max-w-7xl mx-auto -mt-10 mb-20 px-6 relative z-20">
        <div className="bg-gradient-to-r from-blue-900 via-indigo-950 to-slate-950 text-white rounded-3xl p-8 md:p-12 shadow-2xl border border-blue-800/20 relative overflow-hidden flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="absolute -right-20 -bottom-20 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl"></div>
          <div className="absolute -left-20 -top-20 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
          
          <div className="space-y-4 max-w-2xl relative z-10">
            <span className="inline-flex items-center gap-1.5 bg-blue-500/20 text-blue-300 text-xs font-bold uppercase tracking-wider px-3 py-1.5 rounded-lg border border-blue-500/30">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-ping"></span>
              Ecosystem Innovation
            </span>
            <h2 className="text-3xl font-black tracking-tight md:text-4xl">
              Unsure if you have the right gear packed?
            </h2>
            <p className="text-slate-300 font-medium text-sm md:text-base leading-relaxed">
              Our custom computer vision scanner evaluates your equipment layout in real-time. Lay your gear out, snap a photo, and verify your safety readiness before heading into the wild Sahyadris.
            </p>
            <div className="flex flex-wrap items-center gap-6 pt-2 text-xs font-bold text-slate-300">
              <span className="flex items-center gap-2">✓ YOLOv8 Image Inference</span>
              <span className="flex items-center gap-2">✓ Missing Item Identification</span>
              <span className="flex items-center gap-2">✓ Dynamic Rental Marketplace</span>
            </div>
          </div>

          <div className="w-full lg:w-auto relative z-10 shrink-0 flex flex-col sm:flex-row gap-4">
            <Link href="/gear-check" className="w-full sm:w-auto text-center inline-block bg-orange-500 hover:bg-orange-600 text-white text-sm font-black px-8 py-4 rounded-xl transition-all shadow-lg hover:translate-y-[-2px] hover:shadow-orange-500/20">
              Launch AI Gear Scanner →
            </Link>
          </div>
        </div>
      </section>

      {/* Main Exploration Section */}
      <section id="trips" className="max-w-7xl mx-auto py-12 px-6 scroll-mt-20">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
          <div>
            <h2 className="text-4xl font-black text-slate-900 tracking-tight">Trending Gateways</h2>
            <p className="text-slate-500 text-sm mt-1">Handpicked itineraries led by certified local guides with real-time slot availability.</p>
          </div>
          <div className="text-sm font-bold text-slate-500 bg-slate-100 py-2 px-4 rounded-lg">
            Showing <span className="text-blue-600">{filteredAdventures.length}</span> of {ADVENTURES.length} adventures
          </div>
        </div>

        {/* Filter Toolbar */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200/60 shadow-sm space-y-4 mb-8">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Category Filter */}
            <div className="flex-1 space-y-2">
              <label className="text-xs font-black text-slate-400 uppercase tracking-wider">Category</label>
              <div className="flex flex-wrap gap-2">
                {["All", "Trekking", "Camping", "Water Sports"].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-4 py-2 rounded-xl text-xs font-bold border transition-all ${
                      selectedCategory === cat
                        ? "bg-slate-900 text-white border-slate-900 shadow-sm"
                        : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Difficulty Filter */}
            <div className="space-y-2">
              <label className="text-xs font-black text-slate-400 uppercase tracking-wider">Difficulty</label>
              <div className="flex gap-2">
                {["All", "Easy", "Moderate", "Hard"].map((diff) => (
                  <button
                    key={diff}
                    onClick={() => setSelectedDifficulty(diff)}
                    className={`px-4 py-2 rounded-xl text-xs font-bold border transition-all ${
                      selectedDifficulty === diff
                        ? "bg-slate-900 text-white border-slate-900 shadow-sm"
                        : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100"
                    }`}
                  >
                    {diff}
                  </button>
                ))}
              </div>
            </div>

            {/* Region Filter */}
            <div className="space-y-2">
              <label className="text-xs font-black text-slate-400 uppercase tracking-wider">Region</label>
              <div className="flex gap-2">
                {["All", "Western Ghats", "Konkan Coast", "Malshej Ghat", "Koyna Valley"].map((reg) => (
                  <button
                    key={reg}
                    onClick={() => setSelectedRegion(reg)}
                    className={`px-4 py-2 rounded-xl text-xs font-bold border transition-all ${
                      selectedRegion === reg
                        ? "bg-slate-900 text-white border-slate-900 shadow-sm"
                        : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100"
                    }`}
                  >
                    {reg === "All" ? "All Regions" : reg}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Adventures Grid */}
        {filteredAdventures.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredAdventures.map((trip) => (
              <div 
                key={trip.id} 
                className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-200/60 overflow-hidden flex flex-col group hover:-translate-y-1.5"
              >
                {/* Image Banner */}
                <div className="h-56 bg-cover bg-center w-full relative overflow-hidden" style={{ backgroundImage: `url('${trip.image}')` }}>
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent"></div>
                  <div className="absolute top-4 left-4 flex flex-col gap-1.5">
                    <span className="bg-white/95 text-slate-900 backdrop-blur-sm text-[10px] font-black tracking-wider uppercase px-2.5 py-1.5 rounded-lg shadow-sm w-fit">
                      {trip.category}
                    </span>
                    <span className={`text-white text-[10px] font-black tracking-wider uppercase px-2.5 py-1.5 rounded-lg shadow-sm w-fit ${
                      trip.difficulty === 'Easy' ? 'bg-emerald-600' :
                      trip.difficulty === 'Moderate' ? 'bg-amber-600' : 'bg-rose-600'
                    }`}>
                      {trip.difficulty}
                    </span>
                  </div>
                  <span className="absolute top-4 right-4 bg-orange-600 text-white text-[10px] font-black tracking-wider uppercase px-2.5 py-1.5 rounded-lg shadow-sm">
                    {trip.tag}
                  </span>
                </div>

                {/* Card Body */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <p className="text-[10px] text-slate-400 font-black tracking-widest uppercase">{trip.location}</p>
                      <div className="flex items-center gap-1 text-xs font-black text-amber-500">
                        ★ <span>{trip.rating}</span>
                        <span className="text-slate-400 font-semibold">({trip.reviewsCount})</span>
                      </div>
                    </div>
                    <h3 className="text-xl font-black text-slate-900 group-hover:text-blue-600 transition-colors leading-snug line-clamp-1">
                      {trip.title}
                    </h3>
                    <p className="text-slate-500 text-xs font-medium line-clamp-2 leading-relaxed">
                      {trip.description}
                    </p>
                    <div className="flex items-center gap-4 text-xs text-slate-500 font-bold pt-2">
                      <span className="flex items-center gap-1 bg-slate-100 py-1 px-2 rounded-lg">⏱️ {trip.duration}</span>
                      <span className="flex items-center gap-1 bg-slate-100 py-1 px-2 rounded-lg">🗺️ {trip.region}</span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex justify-between items-center pt-5 border-t border-slate-100 mt-6 gap-2">
                    <div>
                      <p className="text-[9px] text-slate-400 uppercase font-black tracking-wider">All Inclusive Price</p>
                      <span className="font-black text-2xl text-slate-900">₹{trip.price}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <button 
                        onClick={() => setQuickViewTrip(trip)}
                        className="bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold px-4 py-2.5 rounded-xl text-xs transition-colors"
                      >
                        Details
                      </button>
                      <CheckoutButton amount={trip.price} itemName={trip.title} />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-slate-200 max-w-lg mx-auto">
            <svg className="w-16 h-16 mx-auto text-slate-300 mb-4" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/>
            </svg>
            <h3 className="text-lg font-black text-slate-800">No Adventures Found</h3>
            <p className="text-slate-500 text-sm mt-1">Try resetting your filters or search query to find Sahyadri trips.</p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
                setSelectedDifficulty('All');
                setSelectedRegion('All');
              }}
              className="mt-6 bg-slate-900 hover:bg-slate-800 text-white font-bold px-6 py-2.5 rounded-xl text-xs transition-all"
            >
              Reset All Filters
            </button>
          </div>
        )}
      </section>

      {/* Explore by Region Section */}
      <section id="regions" className="bg-white border-y border-slate-100 py-20 px-6 scroll-mt-20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <h2 className="text-4xl font-black text-slate-900 tracking-tight">Explore by Region</h2>
            <p className="text-slate-500 text-sm leading-relaxed">
              Maharashtra's diverse terrains offer distinct climates, landscapes, and adventure styles. Choose your zone.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {REGIONS.map((reg) => (
              <div 
                key={reg.name}
                onClick={() => {
                  setSelectedRegion(reg.name);
                  const element = document.getElementById('trips');
                  if (element) element.scrollIntoView({ behavior: 'smooth' });
                }}
                className="group cursor-pointer bg-slate-50 rounded-2xl overflow-hidden border border-slate-200/50 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                <div className="h-40 bg-cover bg-center w-full relative" style={{ backgroundImage: `url('${reg.image}')` }}>
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent"></div>
                  <span className="absolute bottom-4 left-4 bg-white/95 text-slate-900 text-[10px] font-black tracking-wider uppercase px-2.5 py-1 rounded-lg shadow-sm">
                    {reg.count} {reg.count === 1 ? 'Adventure' : 'Adventures'}
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="font-black text-lg text-slate-900 group-hover:text-blue-600 transition-colors">{reg.name}</h3>
                  <p className="text-slate-500 text-xs mt-1.5 leading-relaxed font-medium">{reg.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Local Guides Section */}
      <section id="guides" className="max-w-7xl mx-auto py-20 px-6 scroll-mt-20">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <h2 className="text-4xl font-black text-slate-900 tracking-tight">Meet Your Local Guides</h2>
          <p className="text-slate-500 text-sm leading-relaxed">
            We partner with certified native specialists who live and breathe these mountains, ensuring safety, local history, and ecological awareness.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {LOCAL_GUIDES.map((guide) => (
            <div key={guide.name} className="bg-white rounded-2xl p-6 border border-slate-200/60 shadow-sm flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <img 
                    src={guide.image} 
                    alt={guide.name} 
                    className="w-16 h-16 rounded-full object-cover border-2 border-slate-100 shadow-sm"
                  />
                  <div>
                    <h3 className="font-black text-lg text-slate-900">{guide.name}</h3>
                    <p className="text-xs text-blue-600 font-bold">{guide.role}</p>
                  </div>
                </div>
                <p className="text-slate-500 text-sm leading-relaxed font-medium italic">
                  "{guide.bio}"
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {guide.languages.map((lang) => (
                    <span key={lang} className="bg-slate-100 text-slate-600 text-[10px] font-bold px-2.5 py-1 rounded-md">
                      🗣️ {lang}
                    </span>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 pt-6 border-t border-slate-100 mt-6 text-center">
                <div>
                  <p className="text-[9px] text-slate-400 uppercase font-black tracking-wider">Experience</p>
                  <p className="font-black text-slate-800 text-sm">{guide.experience}</p>
                </div>
                <div>
                  <p className="text-[9px] text-slate-400 uppercase font-black tracking-wider">Rating</p>
                  <p className="font-black text-amber-500 text-sm">★ {guide.rating}</p>
                </div>
                <div>
                  <p className="text-[9px] text-slate-400 uppercase font-black tracking-wider">Tours Led</p>
                  <p className="font-black text-slate-800 text-sm">{guide.trips}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="bg-slate-900 text-white py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <h2 className="text-4xl font-black tracking-tight">What Adventurers Say</h2>
            <p className="text-slate-400 text-sm leading-relaxed">
              Real reviews from real travelers who broke away from city routines and explored the Sahyadris with us.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white/5 border border-white/5 rounded-2xl p-6 space-y-4">
              <div className="flex items-center gap-1 text-amber-400 text-sm">
                ★★★★★ <span className="text-white text-xs font-bold ml-2">5.0 Rating</span>
              </div>
              <p className="text-slate-300 text-sm leading-relaxed font-medium">
                "The Kalsubai Sunrise Trek was magical. The local guide Sanjay was incredibly supportive, guiding us up the steep sections safely. The breakfast at the base village was authentic and delicious!"
              </p>
              <div className="flex items-center gap-3 pt-2">
                <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-xs font-black text-orange-500">
                  SS
                </div>
                <div>
                  <h4 className="font-bold text-sm">Siddhesh Salunkhe</h4>
                  <p className="text-[10px] text-slate-400">Mumbai • Software Engineer</p>
                </div>
              </div>
            </div>

            <div className="bg-white/5 border border-white/5 rounded-2xl p-6 space-y-4">
              <div className="flex items-center gap-1 text-amber-400 text-sm">
                ★★★★★ <span className="text-white text-xs font-bold ml-2">5.0 Rating</span>
              </div>
              <p className="text-slate-300 text-sm leading-relaxed font-medium">
                "I was skeptical about River Rafting in Kolad because I can't swim. But the safety gear, PADI certified instructors, and double briefing made me feel totally safe. The rapids were absolutely wild!"
              </p>
              <div className="flex items-center gap-3 pt-2">
                <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-xs font-black text-orange-500">
                  RM
                </div>
                <div>
                  <h4 className="font-bold text-sm">Riya Menon</h4>
                  <p className="text-[10px] text-slate-400">Pune • Marketing Lead</p>
                </div>
              </div>
            </div>

            <div className="bg-white/5 border border-white/5 rounded-2xl p-6 space-y-4">
              <div className="flex items-center gap-1 text-amber-400 text-sm">
                ★★★★★ <span className="text-white text-xs font-bold ml-2">4.9 Rating</span>
              </div>
              <p className="text-slate-300 text-sm leading-relaxed font-medium">
                "Used the AI Safety Scan on the site before our Devkund trek. It detected that my boots were missing and I rented them right here. Lifesaver, because the trail was muddy and slick!"
              </p>
              <div className="flex items-center gap-3 pt-2">
                <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-xs font-black text-orange-500">
                  KP
                </div>
                <div>
                  <h4 className="font-bold text-sm">Karan Patel</h4>
                  <p className="text-[10px] text-slate-400">Ahmedabad • Business Analyst</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Safety & Booking FAQ Accordion Section */}
      <section id="faqs" className="max-w-4xl mx-auto py-20 px-6 scroll-mt-20">
        <div className="text-center mb-16 space-y-3">
          <h2 className="text-4xl font-black text-slate-900 tracking-tight">Safety & Booking FAQ</h2>
          <p className="text-slate-500 text-sm leading-relaxed">
            Everything you need to know about our outdoor safety measures, weather policies, and booking processes.
          </p>
        </div>

        <div className="space-y-4">
          {FAQS.map((faq, index) => (
            <div 
              key={index}
              className="bg-white rounded-2xl border border-slate-200/60 overflow-hidden transition-all duration-200 shadow-sm"
            >
              <button
                onClick={() => setActiveFaq(activeFaq === index ? null : index)}
                className="w-full flex justify-between items-center p-6 text-left focus:outline-none"
              >
                <span className="font-black text-slate-800 text-base md:text-lg">{faq.question}</span>
                <span className="ml-4 shrink-0 text-slate-400 font-bold text-xl">
                  {activeFaq === index ? '−' : '+'}
                </span>
              </button>
              
              {activeFaq === index && (
                <div className="px-6 pb-6 text-slate-600 text-sm leading-relaxed border-t border-slate-50 pt-4 font-medium">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Quick View Modal */}
      {quickViewTrip && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm transition-opacity">
          <div className="bg-white rounded-3xl w-full max-w-3xl overflow-hidden shadow-2xl border border-slate-100 flex flex-col max-h-[90vh] animate-[scaleIn_0.2s_ease-out]">
            {/* Modal Header Image */}
            <div className="h-48 md:h-64 bg-cover bg-center w-full relative" style={{ backgroundImage: `url('${quickViewTrip.image}')` }}>
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent"></div>
              <button 
                onClick={() => setQuickViewTrip(null)}
                className="absolute top-4 right-4 bg-slate-950/45 text-white hover:bg-slate-950/70 w-8 h-8 rounded-full flex items-center justify-center transition-colors focus:outline-none"
              >
                ✕
              </button>
              <div className="absolute bottom-4 left-6 space-y-1">
                <span className="bg-orange-500 text-white text-[9px] font-black tracking-wider uppercase px-2.5 py-1 rounded-lg">
                  {quickViewTrip.category}
                </span>
                <h2 className="text-xl md:text-2xl font-black text-white">{quickViewTrip.title}</h2>
              </div>
            </div>

            {/* Modal Content */}
            <div className="p-6 overflow-y-auto space-y-6">
              <div>
                <h4 className="text-xs font-black text-slate-400 uppercase tracking-wider mb-2">Adventure Overview</h4>
                <p className="text-slate-600 text-sm leading-relaxed font-medium">{quickViewTrip.description}</p>
              </div>

              {/* Itinerary */}
              <div>
                <h4 className="text-xs font-black text-slate-400 uppercase tracking-wider mb-3">Trek Route & Itinerary</h4>
                <div className="relative border-l border-slate-200 pl-4 ml-2 space-y-4">
                  {quickViewTrip.itinerary.map((step, idx) => (
                    <div key={idx} className="relative">
                      <span className="absolute -left-[21px] top-1.5 bg-blue-600 w-2 h-2 rounded-full border border-white"></span>
                      <p className="text-xs text-slate-600 font-bold">{step}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Inclusions */}
              <div>
                <h4 className="text-xs font-black text-slate-400 uppercase tracking-wider mb-3">What's Included</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-bold text-slate-600">
                  {quickViewTrip.inclusions.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <span className="text-emerald-500">✓</span> {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-6 border-t border-slate-100 bg-slate-50 flex items-center justify-between">
              <div>
                <p className="text-[9px] text-slate-400 uppercase font-black tracking-wider">All-Inclusive Cost</p>
                <span className="font-black text-2xl text-slate-900">₹{quickViewTrip.price}</span>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => setQuickViewTrip(null)}
                  className="bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 font-bold px-5 py-3 rounded-xl text-xs transition-colors"
                >
                  Close
                </button>
                <CheckoutButton amount={quickViewTrip.price} itemName={quickViewTrip.title} />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-slate-950 text-white border-t border-slate-900 py-16 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-orange-500 flex items-center justify-center text-white font-black text-xl">
                M
              </div>
              <span className="text-2xl font-black tracking-tight text-white">
                Maha<span className="text-orange-500">Adventure</span>
              </span>
            </Link>
            <p className="text-slate-400 text-xs leading-relaxed font-medium">
              Maharashtra's premier outdoor marketplace offering curated experiences, verified local guides, and real-time computer vision safety validation.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-black text-slate-200 uppercase tracking-widest mb-4">Explore</h4>
            <ul className="space-y-2 text-xs text-slate-400 font-bold">
              <li><a href="#trips" className="hover:text-white transition-colors">Trekking Peaks</a></li>
              <li><a href="#trips" className="hover:text-white transition-colors">Lakeside Camping</a></li>
              <li><a href="#trips" className="hover:text-white transition-colors">River Rafting</a></li>
              <li><a href="#regions" className="hover:text-white transition-colors">Coastal Water Sports</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-black text-slate-200 uppercase tracking-widest mb-4">Ecosystem</h4>
            <ul className="space-y-2 text-xs text-slate-400 font-bold">
              <li><Link href="/gear-check" className="hover:text-white transition-colors">AI Safety Scan</Link></li>
              <li><a href="#" className="hover:text-white transition-colors">Gear Rentals</a></li>
              <li><a href="#guides" className="hover:text-white transition-colors">Local Guide Network</a></li>
              <li><a href="#faqs" className="hover:text-white transition-colors">Safety Protocols</a></li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="text-xs font-black text-slate-200 uppercase tracking-widest">Stay Updated</h4>
            <p className="text-slate-400 text-xs leading-relaxed font-medium">
              Subscribe to get weekend weather alerts, trail safety warnings, and exclusive trip discounts.
            </p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Your email address" 
                className="bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-xs text-white focus:outline-none flex-1 font-semibold"
              />
              <button className="bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold px-4 py-2 rounded-xl transition-colors shrink-0">
                Join
              </button>
            </div>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto border-t border-white/5 mt-12 pt-8 text-center text-xs text-slate-500 font-medium flex flex-col sm:flex-row justify-between gap-4">
          <p>© 2026 Maharashtra Adventure Hub. Built for Next-Generation Outdoor Tech Ecosystems.</p>
          <div className="flex justify-center gap-6">
            <a href="#" className="hover:text-slate-300 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-slate-300 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-slate-300 transition-colors">Liability Waiver</a>
          </div>
        </div>
      </footer>
    </main>
  );
}