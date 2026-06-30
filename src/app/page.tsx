import { supabase } from '../utils/supabase';
import AdventureExplorer, { Adventure } from './components/AdventureExplorer';

// Force dynamic rendering so we always fetch the latest data from Supabase
export const revalidate = 0;

export default async function Home() {
  // Fetch all rows from the 'listings' table
  const { data: listings, error } = await supabase.from('listings').select('*');

  if (error) {
    console.error("Error fetching listings from Supabase:", error);
  }

  const liveAdventures = listings || [];

  // Map database listings to our rich Adventure interface, providing smart fallbacks if columns are missing
  const mappedAdventures: Adventure[] = liveAdventures.map((trip: any) => {
    // Determine category based on title/description if not explicitly stored
    const category = trip.category || 
      (trip.title.toLowerCase().includes('trek') ? 'Trekking' :
       trip.title.toLowerCase().includes('camp') ? 'Camping' :
       (trip.title.toLowerCase().includes('raft') || trip.title.toLowerCase().includes('dive') || trip.title.toLowerCase().includes('scuba')) ? 'Water Sports' : 'Trekking');

    const difficulty = (trip.difficulty_level || 'Moderate') as 'Easy' | 'Moderate' | 'Hard';

    // Generate realistic ratings/reviews if not present in the database row
    const rating = trip.rating || (4.5 + (Math.abs(trip.id % 5) * 0.1)).toFixed(1);
    const reviewsCount = trip.reviews_count || (80 + (Math.abs(trip.id % 7) * 25));

    // Map fields and provide beautiful default content for itineraries/inclusions if they are blank
    return {
      id: trip.id.toString(),
      title: trip.title,
      category: category,
      location: trip.location_region || 'Maharashtra',
      duration: trip.duration || (category === 'Camping' ? '2 Days • 1 Night' : '1 Day'),
      price: trip.price_per_person || 1200,
      rating: rating,
      reviewsCount: reviewsCount,
      difficulty: difficulty,
      image: trip.image_url || 'https://images.unsplash.com/photo-1626621422737-f043f2097a22?w=600',
      tag: trip.tag || (category === 'Trekking' ? 'Highest Peak' : category === 'Camping' ? 'Epic Sunsets' : 'Adrenaline Rush'),
      region: trip.region || trip.location_region || 'Western Ghats',
      description: trip.description || 'Experience the beauty of Maharashtra with our guided adventure tours.',
      itinerary: trip.itinerary || [
        "06:00 AM - Depart from Mumbai/Pune in a comfortable private tourist vehicle.",
        "09:00 AM - Reach the base location and enjoy a hot, local Maharashtrian breakfast.",
        "09:30 AM - Begin the trek/activity under the guidance of our certified local experts.",
        "01:30 PM - Savor a delicious, authentic local lunch at the base village.",
        "03:30 PM - Complete the return trail or wrap up water sports activities.",
        "05:00 PM - Head back to the city with unforgettable memories."
      ],
      inclusions: trip.inclusions || ["Certified Local Guide", "Authentic Breakfast & Lunch", "Safety Harness / Lifejacket", "First Aid & Rescue Support"]
    };
  });

  return <AdventureExplorer initialAdventures={mappedAdventures} />;
}