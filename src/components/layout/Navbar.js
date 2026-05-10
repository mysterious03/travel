'use client';
import { useState, useEffect } from 'react';
import { Bell, Search, Sun, Moon, Palette, UserCircle, Map, Compass, Users } from 'lucide-react';
import { useTripStore } from '@/store/useTripStore';
import Link from 'next/link';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const { user, darkMode, toggleDarkMode } = useTripStore();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Desktop Navbar */}
      <nav className={`hidden md:flex fixed top-0 w-full h-[64px] z-50 items-center justify-between px-6 transition-all duration-300 ${scrolled ? 'glass shadow-sm' : 'bg-transparent text-white'}`}>
        <div className="flex items-center gap-2">
          <svg className={`w-7 h-7 ${scrolled ? 'text-[var(--brand-600)]' : 'text-white'}`} viewBox="0 0 24 24" fill="currentColor">
            <path d="M14.017 21v-7.391c0-5.714-4.676-10.39-10.39-10.39v-3.219l-3.627 3.627 3.627 3.627v-3.219c4.35 0 7.89 3.54 7.89 7.89v9.083h2.5z"></path>
          </svg>
          <span className={`text-xl font-bold tracking-tight font-jakarta ${scrolled ? 'text-[var(--text-1)]' : 'text-white'}`}>
            Traveloop
          </span>
        </div>

        <div className="flex-1 max-w-[380px] mx-8">
          <div className={`relative flex items-center w-full h-10 rounded-full transition-all duration-300 ${scrolled ? 'bg-[var(--surface-3)] border border-[var(--border)]' : 'glass border-white/30 text-white'}`}>
            <Search className={`absolute left-3 w-4 h-4 ${scrolled ? 'text-[var(--text-3)]' : 'text-white/70'}`} />
            <input 
              type="text" 
              placeholder="Search destinations, cities, activities..."
              className="w-full h-full bg-transparent pl-10 pr-4 text-[14px] outline-none placeholder:text-current opacity-80 focus:opacity-100"
            />
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button className={`p-2 rounded-full hover:bg-white/10 transition-colors ${scrolled ? 'text-[var(--text-2)] hover:bg-[var(--surface-3)]' : 'text-white'}`}>
            <div className="relative">
              <Bell size={20} />
              <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full border-2 border-white dark:border-[var(--surface)]"></span>
            </div>
          </button>
          <button onClick={toggleDarkMode} className={`p-2 rounded-full hover:bg-white/10 transition-colors ${scrolled ? 'text-[var(--text-2)] hover:bg-[var(--surface-3)]' : 'text-white'}`}>
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <button className={`p-2 rounded-full hover:bg-white/10 transition-colors ${scrolled ? 'text-[var(--text-2)] hover:bg-[var(--surface-3)]' : 'text-white'}`}>
            <Palette size={20} />
          </button>
          
          <div className="ml-2 relative cursor-pointer group">
            <div className="w-9 h-9 rounded-full overflow-hidden border-2 border-white/20">
              <img src="https://i.pravatar.cc/150?img=32" alt="Avatar" className="w-full h-full object-cover" />
            </div>
            <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 rounded-full border-2 border-white dark:border-[var(--surface)]"></div>
          </div>
        </div>
      </nav>

      {/* Mobile Bottom Bar */}
      <div className="md:hidden fixed bottom-0 w-full h-[64px] bg-[var(--surface)] border-t border-[var(--border)] z-50 flex items-center justify-around px-2 pb-safe">
        {[
          { icon: <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path></svg>, label: 'Home', href: '/dashboard', active: true },
          { icon: <Map size={24} />, label: 'Trips', href: '/trips' },
          { icon: <Compass size={24} />, label: 'Discover', href: '/discover' },
          { icon: <Users size={24} />, label: 'Community', href: '/community' },
          { icon: <UserCircle size={24} />, label: 'Profile', href: '/profile' }
        ].map((tab, i) => (
          <Link href={tab.href} key={i} className={`flex flex-col items-center justify-center w-full h-full space-y-1 transition-all ${tab.active ? 'text-[var(--brand-600)]' : 'text-[var(--text-3)] hover:text-[var(--text-2)]'}`}>
            <div className={`relative p-1 rounded-full ${tab.active ? 'bg-[var(--brand-50)]' : ''}`}>
              {tab.icon}
            </div>
            {tab.active && <span className="text-[10px] font-medium leading-none">{tab.label}</span>}
          </Link>
        ))}
      </div>
    </>
  );
}
