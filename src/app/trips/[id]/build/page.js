'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useTripStore } from '@/store/useTripStore';
import Navbar from '@/components/layout/Navbar';
import { GripVertical, Hotel, Plane, Camera, Utensils, ChevronDown, Trash2, Plus, List, CalendarDays, CloudCheck, Loader2 } from 'lucide-react';

export default function ItineraryBuilder() {
  const { id } = useParams();
  const router = useRouter();
  const { trips, updateTrip } = useTripStore();
  const [trip, setTrip] = useState(null);
  
  const [activeTab, setActiveTab] = useState('Activities');
  const [suggestions, setSuggestions] = useState([]);
  const [loadingSuggestions, setLoadingSuggestions] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const foundTrip = trips.find(t => t.id === id);
    if (foundTrip) {
      setTrip(foundTrip);
      fetchSuggestions(foundTrip.destination || 'Paris', 'Activities');
    } else {
      router.push('/dashboard');
    }
  }, [id, trips, router]);

  const fetchSuggestions = async (city, category) => {
    setLoadingSuggestions(true);
    try {
      const apiKey = 'e308d24f710bcef82ce75df292e254fe519ec89c89679782c5cb363e42e3297f';
      let queryStr = `Top tourist attractions in ${city}`;
      if (category === 'Hotels') queryStr = `Best hotels and resorts in ${city}`;
      if (category === 'Dining') queryStr = `Top restaurants and cafes in ${city}`;
      if (category === 'Transportation') queryStr = `Local transit and flights to ${city}`;
      
      const searchStr = encodeURIComponent(queryStr);
      const targetUrl = `https://serpapi.com/search.json?engine=google&q=${searchStr}&api_key=${apiKey}`;
      const url = `https://corsproxy.io/?${encodeURIComponent(targetUrl)}`;
      
      const res = await fetch(url);
      const data = await res.json();
      
      let results = [];
      if (data.top_sights && data.top_sights.sights) {
        results = data.top_sights.sights.map(sight => ({ title: sight.title, img: sight.thumbnail, cost: Math.floor(Math.random() * 50) + 10 }));
      } else if (data.local_results) {
        results = data.local_results.map(place => ({ title: place.title, img: `https://loremflickr.com/300/200/${encodeURIComponent(place.title)}/all`, cost: Math.floor(Math.random() * 100) + 20 }));
      }
      setSuggestions(results.slice(0, 4));
    } catch (e) {
      console.error(e);
      setSuggestions([]);
    }
    setLoadingSuggestions(false);
  };

  const handleTabChange = (cat) => {
    setActiveTab(cat);
    if(trip) fetchSuggestions(trip.destination || 'Paris', cat);
  };

  const addItemToItinerary = (item) => {
    if (!trip) return;
    const newItem = {
      id: Date.now().toString(),
      type: activeTab === 'Activities' ? 'Activity' : activeTab === 'Hotels' ? 'Hotel' : 'Food',
      title: item.title,
      cost: item.cost,
      date: new Date().toISOString().split('T')[0]
    };
    
    const updatedTrip = { ...trip, itinerary: [...(trip.itinerary || []), newItem] };
    setTrip(updatedTrip);
    
    // Simulate auto save
    setSaving(true);
    setTimeout(() => {
      updateTrip(trip.id, updatedTrip);
      setSaving(false);
    }, 800);
  };

  const totalCost = trip?.itinerary?.reduce((acc, curr) => acc + (Number(curr.cost) || 0), 0) || 0;

  if (!trip) return <div className="min-h-screen flex items-center justify-center"><Loader2 className="animate-spin text-[var(--brand-600)]" /></div>;

  return (
    <div className="min-h-screen flex flex-col bg-[var(--surface-2)]">
      <Navbar />
      
      <div className="flex-1 flex flex-col md:flex-row pt-16 h-[calc(100vh-64px)] overflow-hidden">
        
        {/* Left Panel - Editor */}
        <div className="w-full md:w-[420px] h-full border-r border-[var(--border)] bg-[var(--surface)] flex flex-col">
          <div className="p-4 border-b border-[var(--border)] flex justify-between items-center bg-white z-10">
            <h2 className="text-[16px] font-bold text-[var(--text-1)]">Build your itinerary</h2>
            <div className="flex items-center text-[12px] text-[var(--text-3)] font-medium">
              {saving ? <Loader2 size={14} className="animate-spin mr-1" /> : <CloudCheck size={14} className="mr-1 text-[var(--success)]" />}
              {saving ? 'Saving...' : 'Saved'}
            </div>
          </div>
          
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {trip.itinerary?.map((item, idx) => (
              <div key={item.id} className="card p-0 flex items-stretch group">
                <div className="w-6 bg-[var(--surface-3)] flex items-center justify-center cursor-grab border-r border-[var(--border)]">
                  <GripVertical size={14} className="text-[var(--text-3)]" />
                </div>
                <div className="flex-1 p-3">
                  <div className="flex justify-between items-start mb-2">
                    <div className="flex gap-1">
                      <button className={`p-1.5 rounded-md ${item.type === 'Hotel' ? 'bg-teal-100 text-teal-700' : 'bg-transparent text-[var(--text-3)]'}`}><Hotel size={14} /></button>
                      <button className={`p-1.5 rounded-md ${item.type === 'Flight' ? 'bg-blue-100 text-blue-700' : 'bg-transparent text-[var(--text-3)]'}`}><Plane size={14} /></button>
                      <button className={`p-1.5 rounded-md ${item.type === 'Activity' ? 'bg-indigo-100 text-indigo-700' : 'bg-transparent text-[var(--text-3)]'}`}><Camera size={14} /></button>
                      <button className={`p-1.5 rounded-md ${item.type === 'Food' ? 'bg-amber-100 text-amber-700' : 'bg-transparent text-[var(--text-3)]'}`}><Utensils size={14} /></button>
                    </div>
                    <button className="opacity-0 group-hover:opacity-100 p-1 text-[var(--danger)] hover:bg-red-50 rounded"><Trash2 size={14} /></button>
                  </div>
                  <input type="text" value={item.title} className="w-full text-[14px] font-semibold text-[var(--text-1)] outline-none bg-transparent mb-1" readOnly />
                  <div className="flex justify-between items-center text-[12px] text-[var(--text-2)]">
                    <span>{item.date}</span>
                    <span className="font-semibold text-[var(--text-1)]">${item.cost}</span>
                  </div>
                </div>
              </div>
            ))}
            
            <button className="w-full py-3 border-2 border-dashed border-[var(--border-2)] rounded-[12px] flex items-center justify-center text-[13px] font-semibold text-[var(--brand-600)] hover:bg-[var(--brand-50)] transition-colors">
              <Plus size={16} className="mr-2" /> Add Section
            </button>
          </div>
        </div>

        {/* Right Panel - Live Preview & SerpApi Suggestions */}
        <div className="flex-1 h-full overflow-y-auto bg-[var(--surface-2)] p-6">
          <div className="max-w-3xl mx-auto space-y-8">
            
            <div className="flex justify-between items-center bg-white p-4 rounded-[16px] shadow-sm border border-[var(--border)]">
              <div>
                <h3 className="text-[20px] font-bold text-[var(--text-1)]">{trip.name}</h3>
                <p className="text-[13px] text-[var(--text-2)]">{trip.destination}</p>
              </div>
              <div className="text-right">
                <div className="text-[12px] uppercase tracking-wider text-[var(--text-3)] font-semibold mb-1">Total Budget</div>
                <div className="text-[24px] font-bold text-[var(--brand-600)]">${totalCost.toLocaleString()}</div>
                <div className="text-[11px] text-[var(--text-3)]">Limit: ${(trip.budget || 3000).toLocaleString()}</div>
              </div>
            </div>

            {/* AI Suggestions powered by SerpApi */}
            <div className="bg-white p-5 rounded-[16px] shadow-sm border border-[var(--border)]">
              <div className="flex justify-between items-center mb-4">
                <h4 className="font-semibold text-[15px]">Smart Suggestions for {trip.destination || 'Paris'}</h4>
                <div className="flex bg-[var(--surface-3)] p-1 rounded-full">
                  {['Activities', 'Hotels', 'Dining', 'Transportation'].map(tab => (
                    <button key={tab} onClick={() => handleTabChange(tab)} className={`px-4 py-1.5 rounded-full text-[12px] font-semibold transition-colors ${activeTab === tab ? 'bg-white shadow-sm text-[var(--brand-600)]' : 'text-[var(--text-2)] hover:text-[var(--text-1)]'}`}>
                      {tab}
                    </button>
                  ))}
                </div>
              </div>

              {loadingSuggestions ? (
                <div className="py-8 flex justify-center"><Loader2 className="animate-spin text-[var(--brand-600)]" /></div>
              ) : (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {suggestions.map((item, i) => (
                    <div key={i} className="group relative rounded-[12px] overflow-hidden border border-[var(--border)] cursor-pointer hover:shadow-md transition-all">
                      <div className="h-[100px] bg-slate-200 w-full relative">
                        <img src={item.img} alt={item.title} className="w-full h-full object-cover" />
                        <button onClick={() => addItemToItinerary(item)} className="absolute top-2 right-2 w-7 h-7 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-[var(--brand-600)] hover:scale-110 transition-transform">
                          <Plus size={14} />
                        </button>
                      </div>
                      <div className="p-3 bg-white">
                        <p className="text-[13px] font-semibold text-[var(--text-1)] truncate">{item.title}</p>
                        <p className="text-[12px] text-[var(--brand-600)] font-medium mt-1">Est. ${item.cost}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Timeline Preview */}
            <div className="bg-white p-6 rounded-[16px] shadow-sm border border-[var(--border)]">
              <div className="flex justify-between items-center mb-6">
                <h4 className="font-semibold text-[15px]">Timeline Preview</h4>
                <div className="flex gap-2">
                  <button className="p-1.5 text-[var(--brand-600)] bg-[var(--brand-50)] rounded"><List size={16}/></button>
                  <button className="p-1.5 text-[var(--text-3)] hover:text-[var(--text-2)] rounded"><CalendarDays size={16}/></button>
                </div>
              </div>

              <div className="relative pl-6 border-l-2 border-[var(--brand-100)] space-y-6">
                {trip.itinerary?.map((item, i) => (
                  <div key={i} className="relative">
                    <div className="absolute -left-[31px] top-1 w-3 h-3 rounded-full bg-[var(--brand-600)] ring-4 ring-white" />
                    <div className="bg-[var(--surface-2)] p-4 rounded-[12px] border border-[var(--border)] flex justify-between items-center">
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-lg ${item.type === 'Hotel' ? 'bg-teal-100 text-teal-700' : item.type === 'Flight' ? 'bg-blue-100 text-blue-700' : item.type === 'Activity' ? 'bg-indigo-100 text-indigo-700' : 'bg-amber-100 text-amber-700'}`}>
                          {item.type === 'Hotel' ? <Hotel size={16} /> : item.type === 'Flight' ? <Plane size={16} /> : item.type === 'Activity' ? <Camera size={16} /> : <Utensils size={16} />}
                        </div>
                        <div>
                          <h5 className="text-[14px] font-semibold text-[var(--text-1)]">{item.title}</h5>
                          <p className="text-[12px] text-[var(--text-3)]">{item.date}</p>
                        </div>
                      </div>
                      <div className="text-[14px] font-bold text-[var(--text-1)]">
                        ${item.cost}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
