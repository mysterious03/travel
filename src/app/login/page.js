'use client';
import { Mail, Lock, Eye, EyeOff, ArrowRight, AlertCircle, Loader2, Check } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useTripStore } from '@/store/useTripStore';

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const router = useRouter();
  const setUser = useTripStore(state => state.setUser);

  const handleLogin = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      setUser({ id: '1', name: 'Alice Tan', email });
      setTimeout(() => router.push('/dashboard'), 600);
    }, 1200);
  };

  return (
    <div className="flex w-full h-screen overflow-hidden bg-[var(--surface)]">
      {/* Left Panel */}
      <div className="hidden lg:flex w-[55%] relative">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900/55 to-indigo-600/35 z-10" />
        <img 
          src="https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&q=80&w=2000" 
          alt="Travel Aerial" 
          className="absolute inset-0 w-full h-full object-cover"
        />
        
        <div className="relative z-20 flex flex-col justify-center items-center w-full h-full p-12">
          <div className="glass p-8 rounded-2xl max-w-lg text-center text-white">
            <svg className="w-12 h-12 mx-auto mb-4 text-indigo-400 opacity-80" viewBox="0 0 24 24" fill="currentColor">
              <path d="M14.017 21v-7.391c0-5.714-4.676-10.39-10.39-10.39v-3.219l-3.627 3.627 3.627 3.627v-3.219c4.35 0 7.89 3.54 7.89 7.89v9.083h2.5z"></path>
              <path d="M20.373 3c-5.714 0-10.39 4.676-10.39 10.39v7.391h2.5v-7.391c0-4.35 3.54-7.89 7.89-7.89v3.219l3.627-3.627-3.627-3.627v3.219z"></path>
            </svg>
            <p className="text-xl italic font-medium leading-relaxed mb-4">
              "The world is a book, and those who do not travel read only one page."
            </p>
            <span className="text-sm text-white/60 uppercase tracking-widest">— Saint Augustine</span>
          </div>
          
          {/* Floating Chips */}
          <div className="absolute bottom-12 left-12 space-y-3">
            {[
              { id: 1, text: 'Tokyo 🇯🇵 • 12h 30m', delay: '0s' },
              { id: 2, text: 'Paris 🇫🇷 • 7h 45m', delay: '1s' },
              { id: 3, text: 'New York 🇺🇸 • 3h 15m', delay: '2s' },
            ].map(chip => (
              <div 
                key={chip.id} 
                className="glass px-4 py-2 rounded-full text-white text-sm font-medium shadow-lg animate-bounce"
                style={{ animationDuration: '3s', animationDelay: chip.delay }}
              >
                {chip.text}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Panel */}
      <div className="w-full lg:w-[45%] flex flex-col justify-center items-center p-8 lg:p-16 animate-in slide-in-from-right-8 duration-500">
        <div className="w-full max-w-[380px]">
          
          <div className="mb-10 text-center lg:text-left">
            <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center mb-6 mx-auto lg:mx-0">
              <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
              </svg>
            </div>
            <h1 className="text-[28px] font-bold text-[var(--text-1)] tracking-tight">Welcome back</h1>
            <p className="text-[13px] text-[var(--text-2)] mt-2">Sign in to continue planning your adventures</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="relative group">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-[16px] h-[16px] text-[var(--text-3)] group-focus-within:text-[var(--brand-600)] transition-colors" />
              <input 
                type="email" 
                required
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="your@email.com" 
                className="input-field pl-10"
              />
            </div>
            
            <div className="relative group">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-[16px] h-[16px] text-[var(--text-3)] group-focus-within:text-[var(--brand-600)] transition-colors" />
              <input 
                type={showPassword ? "text" : "password"}
                required
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="Password" 
                className="input-field pl-10 pr-10"
              />
              <button 
                type="button" 
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-[var(--text-3)] hover:text-[var(--text-2)] transition-colors"
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>

            <div className="text-right">
              <a href="#" className="text-[13px] text-[var(--brand-600)] hover:underline font-medium">Forgot password?</a>
            </div>

            <button 
              type="submit" 
              disabled={loading || success}
              className={`w-full h-12 mt-2 rounded-[8px] flex items-center justify-center font-semibold text-white transition-all duration-300 ${success ? 'bg-[var(--success)]' : 'bg-[var(--brand-600)] hover:bg-[var(--brand-500)] hover:-translate-y-0.5 shadow-md'}`}
            >
              {loading ? (
                <Loader2 className="animate-spin w-5 h-5" />
              ) : success ? (
                <Check className="w-5 h-5" />
              ) : (
                <>Sign in <ArrowRight className="w-4 h-4 ml-2" /></>
              )}
            </button>
          </form>

          <div className="my-8 flex items-center justify-center space-x-4">
            <div className="h-px bg-[var(--border)] w-full"></div>
            <span className="text-[13px] text-[var(--text-3)]">or</span>
            <div className="h-px bg-[var(--border)] w-full"></div>
          </div>

          <button className="w-full h-12 bg-white border border-[var(--border)] rounded-[8px] flex items-center justify-center text-[15px] font-medium text-[var(--text-1)] hover:bg-[var(--surface-3)] transition-colors shadow-sm">
            <svg className="w-5 h-5 mr-3" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            Continue with Google
          </button>

          <div className="mt-8 text-center">
            <a href="/register" className="text-[14px] text-[var(--brand-600)] font-medium hover:underline">New to Traveloop? Create account →</a>
          </div>
        </div>
      </div>
    </div>
  );
}
