'use client';

import { useState, useEffect } from 'react';
import { MapPin, Calendar, Search, Globe, Users, Star, ArrowRight, Plus, Loader2 } from 'lucide-react';
import { useTripStore } from '@/store/useTripStore';
import Navbar from '@/components/layout/Navbar';
import Link from 'next/link';

export default function Dashboard() {
  const { trips } = useTripStore();
  
  return (
    <div className="min-h-screen bg-[var(--surface-2)]">
      <Navbar />

      {/* Hero Section */}
      <section className="relative w-full h-[380px] md:h-[520px]">
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/20 to-slate-900/65 z-10" />
        <img 
          src="https://images.unsplash.com/photo-1506929562872-bb421503ef21?auto=format&fit=crop&q=80&w=2000" 
          alt="Aerial view" 
          className="absolute inset-0 w-full h-full object-cover fixed-bg"
          style={{ backgroundAttachment: 'fixed' }}
        />

        <div className="relative z-20 h-full flex flex-col justify-center items-center px-4 max-w-[1200px] mx-auto pt-16">
          <span className="text-[12px] uppercase tracking-[0.1em] text-white/70 font-semibold mb-3">
            Plan Your Next Adventure
          </span>
          <h1 className="text-4xl md:text-[40px] font-bold text-white text-center mb-4 tracking-tight">
            Where will you go next?
          </h1>
          <p className="text-white/90 text-center mb-8 max-w-lg">
            Build personalized itineraries, track budgets, and explore with confidence.
          </p>

          {/* Search Bar Glass Card */}
          <div className="w-full max-w-[760px] glass rounded-[16px] p-2 flex flex-col md:flex-row gap-2">
            <div className="flex-1 flex items-center bg-white/10 rounded-xl px-4 py-3">
              <MapPin className="text-white w-5 h-5 mr-3" />
              <input type="text" placeholder="Destination..." className="bg-transparent border-none outline-none text-white placeholder:text-white/60 w-full" />
            </div>
            <div className="flex-1 flex items-center bg-white/10 rounded-xl px-4 py-3">
              <Calendar className="text-white w-5 h-5 mr-3" />
              <input type="text" placeholder="Add dates" className="bg-transparent border-none outline-none text-white placeholder:text-white/60 w-full" />
            </div>
            <Link href="/trips/new" className="btn btn-primary h-auto py-3 px-6 md:w-auto w-full rounded-xl shrink-0">
              <Search className="w-4 h-4 mr-2" />
              Plan Trip
            </Link>
          </div>

          {/* Floating Stat Chips */}
          <div className="absolute bottom-8 left-4 md:left-8 flex gap-3 overflow-x-auto max-w-[calc(100%-2rem)] pb-2 scrollbar-hide">
            {[
              { icon: <Globe size={16} />, text: '2,400+ destinations' },
              { icon: <Users size={16} />, text: '150k travelers' },
              { icon: <Star size={16} />, text: '4.9 avg rating' },
            ].map((stat, i) => (
              <div key={i} className="bg-white px-4 py-3 rounded-full shadow-sm flex items-center gap-2 whitespace-nowrap shrink-0 animate-in fade-in slide-in-from-bottom-4" style={{ animationDelay: `${i * 100}ms`, animationFillMode: 'both' }}>
                <div className="text-[var(--brand-600)]">{stat.icon}</div>
                <span className="text-[13px] font-medium text-[var(--text-1)]">{stat.text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <main className="max-w-[1200px] mx-auto px-4 md:px-6 py-12 space-y-12 pb-24">
        
        {/* Trending Destinations (Real Data via SerpApi) */}
        <section>
          <div className="flex justify-between items-end mb-6">
            <h3 className="text-[14px] font-bold text-[var(--text-2)] uppercase tracking-wider">Trending Destinations</h3>
          </div>
          
          <TrendingDestinations />
        </section>

        {/* Previous Trips */}
        <section>
          <div className="flex justify-between items-end mb-6">
            <h3 className="text-xl font-bold text-[var(--text-1)]">Your journeys</h3>
            <Link href="/trips" className="text-[13px] font-medium text-[var(--brand-600)] hover:underline flex items-center">
              View all <ArrowRight size={14} className="ml-1" />
            </Link>
          </div>
          
          <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide -mx-4 px-4 md:mx-0 md:px-0">
            {trips.length > 0 ? trips.map((trip, i) => (
              <div key={i} className="group relative w-[280px] h-[180px] rounded-[14px] overflow-hidden shrink-0 shadow-sm transition-transform duration-200 hover:-translate-y-1 hover:shadow-md cursor-pointer border border-[var(--border)]">
                <img src={trip.coverPhoto || "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=600&q=80"} alt={trip.name} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                
                <div className="absolute bottom-0 w-full p-4">
                  <div className="flex justify-between items-start mb-1">
                    <h4 className="text-white font-semibold text-[16px] truncate pr-2">{trip.name}</h4>
                    <span className={`text-[11px] font-medium px-2 py-0.5 rounded-full ${trip.status === 'Ongoing' ? 'bg-amber-100 text-amber-700' : trip.status === 'Upcoming' ? 'bg-[var(--brand-100)] text-[var(--brand-600)]' : 'bg-[var(--surface-3)] text-[var(--text-2)]'}`}>
                      {trip.status || 'Upcoming'}
                    </span>
                  </div>
                  <p className="text-white/70 text-[12px]">{trip.dateRange || 'Dates TBD'}</p>
                </div>
                
                <div className="absolute inset-0 bg-white/10 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <Link href={`/trips/${trip.id}/build`} className="btn bg-white text-[var(--text-1)] shadow-lg px-4 py-2 text-sm">
                    View Trip
                  </Link>
                </div>
              </div>
            )) : (
              <div className="w-full py-12 flex flex-col items-center justify-center text-center bg-[var(--surface)] border border-dashed border-[var(--border-2)] rounded-[14px]">
                <div className="w-16 h-16 bg-[var(--surface-3)] rounded-full flex items-center justify-center mb-4 text-[var(--text-3)]">
                  <MapPin size={24} />
                </div>
                <h4 className="text-[16px] font-semibold text-[var(--text-1)] mb-2">No trips yet</h4>
                <p className="text-[13px] text-[var(--text-2)] mb-4 max-w-sm">
                  Start exploring the world by planning your very first adventure.
                </p>
                <Link href="/trips/new" className="btn btn-primary">
                  Plan your first trip
                </Link>
              </div>
            )}
          </div>
        </section>

      </main>

      {/* Floating Action Button (Mobile) */}
      <Link href="/trips/new" className="md:hidden fixed bottom-20 right-4 w-14 h-14 bg-[var(--brand-600)] rounded-full text-white flex items-center justify-center shadow-[0_16px_40px_rgba(79,70,229,0.3)] z-40 animate-bounce" style={{ animationDuration: '3s' }}>
        <Plus size={24} />
      </Link>
    </div>
  );
}

function TrendingDestinations() {
  const [destinations, setDestinations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTrending = async () => {
      try {
        const apiKey = 'e308d24f710bcef82ce75df292e254fe519ec89c89679782c5cb363e42e3297f';
        const searchStr = encodeURIComponent('Trending global travel destinations top sights');
        const targetUrl = `https://serpapi.com/search.json?engine=google&q=${searchStr}&api_key=${apiKey}`;
        const url = `https://corsproxy.io/?${encodeURIComponent(targetUrl)}`;
        
        const res = await fetch(url);
        const data = await res.json();
        
        let results = [];
        if (data.top_sights && data.top_sights.sights) {
          results = data.top_sights.sights.map(sight => ({
            name: sight.title,
            img: sight.thumbnail || `https://loremflickr.com/300/200/${encodeURIComponent(sight.title)}/all`
          }));
        } else if (data.local_results) {
          results = data.local_results.map(place => ({
            name: place.title,
            img: `https://loremflickr.com/300/200/${encodeURIComponent(place.title)}/all`
          }));
        }
        
        if (results.length > 0) {
          setDestinations(results.slice(0, 5));
        }
      } catch (err) {
        console.error('Failed to fetch trending destinations', err);
      } finally {
        setLoading(false);
      }
    };
    
    fetchTrending();
  }, []);

  if (loading) {
    return <div className="text-[13px] text-[var(--text-3)] flex items-center"><Loader2 className="animate-spin mr-2 w-4 h-4"/> Loading live destinations...</div>;
  }

  if (destinations.length === 0) {
    return null;
  }

  return (
    <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide -mx-4 px-4 md:mx-0 md:px-0">
      {destinations.map((region, i) => (
        <div key={i} className="group relative w-[200px] h-[140px] rounded-[14px] overflow-hidden shrink-0 cursor-pointer shadow-sm transition-transform duration-200 hover:-translate-y-1 hover:shadow-md">
          <img src={region.img} alt={region.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <span className="absolute bottom-3 left-4 text-white font-semibold text-[14px]">{region.name}</span>
        </div>
      ))}
    </div>
  );
}
