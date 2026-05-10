'use client';

import { useTripStore } from '@/store/useTripStore';
import Navbar from '@/components/layout/Navbar';
import Link from 'next/link';
import { Search, SlidersHorizontal, Circle, Clock, CheckCircle, CalendarRange, MoreHorizontal, ArrowRight } from 'lucide-react';

export default function MyTrips() {
  const { trips } = useTripStore();
  
  const ongoing = trips.filter(t => t.status === 'Ongoing');
  const upcoming = trips.filter(t => !t.status || t.status === 'Upcoming');
  const completed = trips.filter(t => t.status === 'Completed');

  const renderSection = (title, items, icon, borderClass) => (
    <div className="mb-12">
      <div className="flex items-center gap-2 mb-4">
        {icon}
        <h3 className="text-[18px] font-bold text-[var(--text-1)] tracking-tight">{title}</h3>
        <span className="ml-2 text-[12px] font-medium bg-[var(--surface-3)] text-[var(--text-2)] px-2 py-0.5 rounded-full">{items.length}</span>
      </div>
      
      <div className="space-y-4">
        {items.length === 0 ? (
          <div className="text-[14px] text-[var(--text-3)] p-4 border border-dashed border-[var(--border)] rounded-[12px]">No trips in this category.</div>
        ) : items.map((trip) => (
          <div key={trip.id} className={`card flex flex-col md:flex-row items-stretch border-l-4 ${borderClass} hover:-translate-y-0.5 transition-transform group cursor-pointer`}>
            <div className="w-full md:w-[120px] h-[120px] md:h-auto overflow-hidden shrink-0">
              <img src={trip.coverPhoto || "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=400&q=80"} alt={trip.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
            </div>
            
            <div className="flex-1 p-5 flex flex-col justify-between">
              <div>
                <h4 className="text-[18px] font-bold text-[var(--text-1)] mb-1">{trip.name}</h4>
                <div className="flex flex-wrap gap-2 mb-3">
                  <span className="text-[12px] font-medium bg-[var(--surface-3)] text-[var(--text-2)] px-2 py-0.5 rounded-full">{trip.destination}</span>
                </div>
                <div className="flex items-center text-[13px] text-[var(--text-2)]">
                  <CalendarRange size={14} className="mr-1.5" />
                  {trip.dateRange || 'Dates to be determined'}
                </div>
              </div>
            </div>
            
            <div className="p-5 flex flex-col items-end justify-between md:border-l border-[var(--border)] bg-[var(--surface-2)]/30 min-w-[200px]">
              <div className="flex justify-between items-start w-full">
                <span className={`text-[12px] font-semibold px-2 py-0.5 rounded-full ${title === 'Ongoing' ? 'bg-amber-100 text-amber-700' : title === 'Upcoming' ? 'bg-[var(--brand-100)] text-[var(--brand-600)]' : 'bg-[var(--surface-3)] text-[var(--text-2)]'}`}>
                  {trip.status || 'Upcoming'}
                </span>
                <button className="text-[var(--text-3)] hover:text-[var(--text-1)]"><MoreHorizontal size={18} /></button>
              </div>
              
              <Link href={`/trips/${trip.id}/build`} className="btn btn-ghost w-full mt-4 bg-white border border-[var(--border)] shadow-sm">
                View Details <ArrowRight size={14} className="ml-1.5" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[var(--surface-2)]">
      <Navbar />
      
      <main className="max-w-[1000px] mx-auto px-4 md:px-6 pt-24 pb-24">
        <div className="flex items-center gap-3 mb-8">
          <h1 className="text-[32px] md:text-[40px] font-bold text-[var(--text-1)] tracking-tight">My Trips</h1>
          <span className="bg-[var(--brand-100)] text-[var(--brand-600)] text-[14px] font-bold px-3 py-1 rounded-full">{trips.length} trips</span>
        </div>
        
        {/* Toolbar */}
        <div className="sticky top-[64px] z-30 bg-[var(--surface-2)] py-4 border-b border-[var(--border)] mb-8 flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-3)]" />
            <input type="text" placeholder="Search your trips..." className="input-field pl-9 h-10 text-[14px]" />
          </div>
          
          <div className="flex w-full md:w-auto gap-3">
            <select className="input-field h-10 text-[13px] font-medium appearance-none bg-white">
              <option>Group By: Status</option>
              <option>Group By: Destination</option>
            </select>
            <button className="btn bg-white border border-[var(--border)] text-[var(--text-1)] h-10 px-4 shrink-0 shadow-sm">
              <SlidersHorizontal size={16} className="mr-2" /> Filter
            </button>
          </div>
        </div>

        {renderSection('Ongoing', ongoing, <Circle size={18} className="fill-amber-500 text-amber-500" />, 'border-amber-500')}
        {renderSection('Upcoming', upcoming, <Clock size={18} className="text-[var(--brand-600)]" />, 'border-[var(--brand-600)]')}
        {renderSection('Completed', completed, <CheckCircle size={18} className="text-[var(--text-3)]" />, 'border-[var(--border-2)]')}
        
      </main>
    </div>
  );
}
