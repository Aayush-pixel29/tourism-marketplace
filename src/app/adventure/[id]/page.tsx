import { supabase } from '../../../utils/supabase';
import CheckoutButton from '../../components/CheckoutButton';
import Link from 'next/link';

// Define the type for our mapped adventure
interface AdventureDetail {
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

// Local guides to assign dynamically
const GUIDES_BY_CATEGORY: Record<string, { name: string; role: string; image: string; bio: string }> = {
  "Trekking": {
    name: "Sanjay Kadam",
    role: "Lead Trekking Specialist",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150",
    bio: "Wilderness First Aid certified. Has climbed the Sahyadris for 12+ years and knows every ridge of this route."
  },
  "Camping": {
    name: "Meera Patil",
    role: "Camp Coordinator & Historian",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150",
    bio: "Loves stargazing and local history. Meera ensures comfortable campsites and shares local folklore around the bonfire."
  },
  "Water Sports": {
    name: "Rahul Shinde",
    role: "Rafting & Dive Captain",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150",
    bio: "International Rafting Federation (IRF) certified. Rahul has 8 years of white-water and marine safety experience."
  }
};

// Force dynamic rendering to fetch fresh data from Supabase
export const revalidate = 0;

export default async function AdventureDetailPage({ params }: { params: Promise<{ id: string }> }) {
  // Await params in Next.js 16 to avoid compilation warnings/errors
  const { id } = await params;

  // Fetch the specific trek details from Supabase using the ID
  const { data: listing, error } = await supabase
    .from('listings')
    .select('*')
    .eq('id', id)
    .single();

  if (!listing || error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="text-center space-y-4 max-w-md p-8 bg-white rounded-3xl border border-slate-200/60 shadow-xl">
          <div className="w-16 h-16 bg-rose-50 text-rose-500 rounded-2xl flex items-center justify-center mx-auto text-2xl">⚠️</div>
          <h1 className="text-2xl font-black text-slate-900">Adventure Not Found</h1>
          <p className="text-slate-500 text-sm">We couldn't find the adventure you're looking for. It may have been rescheduled or removed.</p>
          <Link href="/" className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-3 rounded-xl text-sm transition-all shadow-md">
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  // Map the database listing to our rich interface with smart fallbacks
  const category = listing.category || 
    (listing.title.toLowerCase().includes('trek') ? 'Trekking' :
     listing.title.toLowerCase().includes('camp') ? 'Camping' :
     (listing.title.toLowerCase().includes('raft') || listing.title.toLowerCase().includes('dive') || listing.title.toLowerCase().includes('scuba')) ? 'Water Sports' : 'Trekking');

  const difficulty = (listing.difficulty_level || 'Moderate') as 'Easy' | 'Moderate' | 'Hard';
  const rating = listing.rating || (4.5 + (Math.abs(listing.id % 5) * 0.1)).toFixed(1);
  const reviewsCount = listing.reviews_count || (80 + (Math.abs(listing.id % 7) * 25));
  
  const adventure: AdventureDetail = {
    id: listing.id.toString(),
    title: listing.title,
    category: category,
    location: listing.location_region || 'Maharashtra',
    duration: listing.duration || (category === 'Camping' ? '2 Days • 1 Night' : '1 Day'),
    price: listing.price_per_person || 1200,
    rating: rating,
    reviewsCount: reviewsCount,
    difficulty: difficulty,
    image: listing.image_url || 'https://images.unsplash.com/photo-1626621422737-f043f2097a22?w=600',
    tag: listing.tag || (category === 'Trekking' ? 'Highest Peak' : category === 'Camping' ? 'Epic Sunsets' : 'Adrenaline Rush'),
    region: listing.region || listing.location_region || 'Western Ghats',
    description: listing.description || 'Experience the beauty of Maharashtra with our guided adventure tours.',
    itinerary: listing.itinerary || [
      "06:00 AM - Depart from Mumbai/Pune in a comfortable private tourist vehicle.",
      "09:00 AM - Reach the base location and enjoy a hot, local Maharashtrian breakfast.",
      "09:30 AM - Begin the trek/activity under the guidance of our certified local experts.",
      "01:30 PM - Savor a delicious, authentic local lunch at the base village.",
      "03:30 PM - Complete the return trail or wrap up water sports activities.",
      "05:00 PM - Head back to the city with unforgettable memories."
    ],
    inclusions: listing.inclusions || ["Certified Local Guide", "Authentic Breakfast & Lunch", "Safety Harness / Lifejacket", "First Aid & Rescue Support"]
  };

  // Get guide based on category
  const guide = GUIDES_BY_CATEGORY[adventure.category] || GUIDES_BY_CATEGORY["Trekking"];

  return (
    <main className="min-h-screen bg-slate-50 pb-20 selection:bg-orange-500 selection:text-white">
      
      {/* Hero Banner with Rich Overlay */}
      <section className="relative h-[65vh] w-full overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center scale-105" 
          style={{ backgroundImage: `url('${adventure.image}')` }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent"></div>
        </div>
        
        <div className="absolute top-6 left-6 z-10">
          <Link 
            href="/" 
            className="flex items-center gap-2 bg-white/90 hover:bg-white text-slate-900 backdrop-blur-sm px-4 py-2.5 rounded-xl font-bold text-xs shadow-md transition-all"
          >
            ← Back to Explore
          </Link>
        </div>

        <div className="absolute bottom-0 left-0 w-full p-8 md:p-12 text-white z-10">
          <div className="max-w-5xl mx-auto space-y-4">
            <div className="flex gap-2">
              <span className="bg-orange-500 text-white text-[10px] font-black tracking-wider uppercase px-2.5 py-1 rounded-lg">
                {adventure.category}
              </span>
              <span className={`text-white text-[10px] font-black tracking-wider uppercase px-2.5 py-1 rounded-lg ${
                adventure.difficulty === 'Easy' ? 'bg-emerald-600' :
                adventure.difficulty === 'Moderate' ? 'bg-amber-600' : 'bg-rose-600'
              }`}>
                {adventure.difficulty}
              </span>
            </div>
            <h1 className="text-4xl md:text-6xl font-black tracking-tight leading-tight">{adventure.title}</h1>
            <div className="flex flex-wrap items-center gap-6 text-sm text-slate-200 font-medium">
              <span>📍 {adventure.location}</span>
              <span className="flex items-center gap-1 text-amber-400">★ <span className="text-white font-bold">{adventure.rating}</span> ({adventure.reviewsCount} reviews)</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Details Grid */}
      <section className="max-w-5xl mx-auto px-6 py-12 relative z-25">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Column: Rich Details */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* About Section */}
            <div className="bg-white p-8 rounded-3xl border border-slate-200/60 shadow-sm space-y-4">
              <h2 className="text-2xl font-black text-slate-900 tracking-tight">About the Experience</h2>
              <p className="text-slate-600 leading-relaxed font-medium text-sm md:text-base">{adventure.description}</p>
            </div>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="bg-white p-5 rounded-2xl border border-slate-200/60 shadow-sm text-center">
                <p className="text-[10px] text-slate-400 font-black uppercase tracking-wider">Duration</p>
                <p className="font-black text-slate-800 text-lg mt-1">⏱️ {adventure.duration}</p>
              </div>
              <div className="bg-white p-5 rounded-2xl border border-slate-200/60 shadow-sm text-center">
                <p className="text-[10px] text-slate-400 font-black uppercase tracking-wider">Difficulty</p>
                <p className="font-black text-slate-800 text-lg mt-1">🧗 {adventure.difficulty}</p>
              </div>
              <div className="bg-white p-5 rounded-2xl border border-slate-200/60 shadow-sm text-center">
                <p className="text-[10px] text-slate-400 font-black uppercase tracking-wider">Region</p>
                <p className="font-black text-slate-800 text-lg mt-1">🗺️ {adventure.region}</p>
              </div>
              <div className="bg-white p-5 rounded-2xl border border-slate-200/60 shadow-sm text-center">
                <p className="text-[10px] text-slate-400 font-black uppercase tracking-wider">Best Season</p>
                <p className="font-black text-slate-800 text-lg mt-1">☔ Jul - Feb</p>
              </div>
            </div>

            {/* Itinerary Section */}
            <div className="bg-white p-8 rounded-3xl border border-slate-200/60 shadow-sm space-y-6">
              <h2 className="text-2xl font-black text-slate-900 tracking-tight">Trek Route & Itinerary</h2>
              <div className="relative border-l-2 border-slate-100 pl-6 ml-3 space-y-6">
                {adventure.itinerary.map((step, idx) => (
                  <div key={idx} className="relative">
                    <span className="absolute -left-[31px] top-1.5 bg-blue-600 w-3 h-3 rounded-full border-2 border-white shadow-sm"></span>
                    <p className="text-sm text-slate-700 font-bold leading-relaxed">{step}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Inclusions */}
            <div className="bg-white p-8 rounded-3xl border border-slate-200/60 shadow-sm space-y-6">
              <h2 className="text-2xl font-black text-slate-900 tracking-tight">What's Included</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {adventure.inclusions.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3 bg-slate-50 p-3.5 rounded-xl border border-slate-100 text-sm font-bold text-slate-700">
                    <span className="text-emerald-500 text-lg">✓</span>
                    {item}
                  </div>
                ))}
              </div>
            </div>

            {/* Meet the Guide */}
            <div className="bg-white p-8 rounded-3xl border border-slate-200/60 shadow-sm space-y-6">
              <h2 className="text-2xl font-black text-slate-900 tracking-tight">Your Local Guide</h2>
              <div className="flex flex-col sm:flex-row items-center gap-6 bg-slate-50/50 p-6 rounded-2xl border border-slate-100">
                <img 
                  src={guide.image} 
                  alt={guide.name} 
                  className="w-20 h-20 rounded-full object-cover border-2 border-white shadow-md"
                />
                <div className="space-y-2 text-center sm:text-left">
                  <div>
                    <h3 className="font-black text-lg text-slate-900">{guide.name}</h3>
                    <p className="text-xs text-blue-600 font-bold">{guide.role}</p>
                  </div>
                  <p className="text-slate-500 text-sm font-medium italic leading-relaxed">
                    "{guide.bio}"
                  </p>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Sticky Booking Card */}
          <div className="lg:col-span-1">
            <div className="space-y-6 sticky top-24">
              
              {/* Main Booking Card */}
              <div className="bg-white p-6 rounded-3xl border border-slate-200/60 shadow-lg space-y-6">
                <div>
                  <span className="text-xs text-slate-400 font-black uppercase tracking-wider">All-Inclusive Cost</span>
                  <div className="flex items-baseline gap-1 mt-1">
                    <span className="text-4xl font-black text-slate-900">₹{adventure.price}</span>
                    <span className="text-slate-400 text-xs font-bold">/ person</span>
                  </div>
                </div>
                
                <div className="space-y-3 pt-4 border-t border-slate-100 text-xs font-bold text-slate-600">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Difficulty Level</span>
                    <span className="text-slate-800">{adventure.difficulty}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Activity Duration</span>
                    <span className="text-slate-800">{adventure.duration}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Start Location</span>
                    <span className="text-slate-800">{adventure.location.split('•')[0].trim()}</span>
                  </div>
                </div>

                <div className="pt-2">
                  <CheckoutButton amount={adventure.price} itemName={adventure.title} />
                </div>
              </div>

              {/* AI Gear Checker Sidebar Banner */}
              <div className="bg-gradient-to-br from-blue-900 to-indigo-950 text-white p-6 rounded-3xl shadow-md border border-blue-800/20 space-y-4">
                <span className="bg-blue-500/20 text-blue-300 text-[9px] font-black uppercase tracking-wider px-2 py-1 rounded border border-blue-500/30 w-fit block">
                  AI Safety Integration
                </span>
                <h3 className="font-black text-lg leading-snug">Prepare for this Trip</h3>
                <p className="text-slate-300 text-xs leading-relaxed font-medium">
                  Trekking in the Sahyadris requires essential gear. Run your packed backpack through our AI Scanner to make sure you aren't missing anything critical.
                </p>
                <Link 
                  href="/gear-check" 
                  className="block text-center bg-orange-500 hover:bg-orange-600 text-white font-black py-3 px-4 rounded-xl text-xs transition-all shadow-md"
                >
                  Verify Your Gear Now →
                </Link>
              </div>

            </div>
          </div>

        </div>
      </section>
    </main>
  );
}
