import React from 'react';
import { BookOpen, Search, ShieldCheck, Award, Upload, User, LogOut } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { Button } from '../ui/Button';

export interface NavbarProps {
  onOpenUpload: () => void;
  onOpenSearch: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenUpload, onOpenSearch }) => {
  const { user, activeTab, setActiveTab, logout } = useAuth();

  return (
    <header className="sticky top-0 z-40 w-full bg-white border-b-2 border-black px-4 sm:px-8 py-3.5">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-6">
        {/* Brand Logo */}
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab('home')}>
          <div className="w-10 h-10 rounded-xl bg-hero-yellow border-2 border-black flex items-center justify-center shadow-neo-sm">
            <BookOpen className="w-5 h-5 text-black" />
          </div>
          <div>
            <span className="text-2xl font-extrabold tracking-tight font-sans text-black">
              Study<span className="bg-hero-yellow px-1 border border-black rounded">Swap</span>
            </span>
          </div>
        </div>

        {/* Minimal Navigation Links — Hidden on Auth / Login Page */}
        {user && activeTab !== 'auth' && (
          <nav className="hidden lg:flex items-center gap-5 font-extrabold text-xs uppercase tracking-wider text-black">
            <button 
              onClick={() => setActiveTab('placements')} 
              className={`hover:text-amber-600 transition-colors flex items-center gap-1 px-2.5 py-1 rounded-lg border border-black shadow-neo-sm ${activeTab === 'placements' ? 'bg-hero-yellow font-black' : 'bg-yellow-100 hover:bg-yellow-200'}`}
            >
              <span>🎯 Placement Talks</span>
            </button>
            <button 
              onClick={() => setActiveTab('resources')} 
              className={`hover:text-amber-500 transition-colors ${activeTab === 'resources' ? 'underline underline-offset-4 decoration-2 decoration-hero-yellow font-black' : ''}`}
            >
              Resources
            </button>
            <button 
              onClick={() => setActiveTab('colleges')} 
              className={`hover:text-amber-500 transition-colors ${activeTab === 'colleges' ? 'underline underline-offset-4 decoration-2 decoration-hero-pink font-black' : ''}`}
            >
              Colleges
            </button>
            <button 
              onClick={() => setActiveTab('seniors')} 
              className={`hover:text-amber-500 transition-colors ${activeTab === 'seniors' ? 'underline underline-offset-4 decoration-2 decoration-cyan-400 font-black' : ''}`}
            >
              Senior Connect
            </button>
            <button 
              onClick={() => setActiveTab('books')} 
              className={`hover:text-amber-500 transition-colors ${activeTab === 'books' ? 'underline underline-offset-4 decoration-2 decoration-yellow-400 font-black' : ''}`}
            >
              Books
            </button>
            <button 
              onClick={() => setActiveTab('rewards')} 
              className={`hover:text-amber-500 transition-colors ${activeTab === 'rewards' ? 'underline underline-offset-4 decoration-2 decoration-hero-pink font-black' : ''}`}
            >
              Rewards
            </button>
          </nav>
        )}

        {/* Action Controls & Primary Black Pill CTA */}
        <div className="flex items-center gap-3">
          {user ? (
            <>
              {/* Points Pill */}
              <button 
                onClick={() => setActiveTab('rewards')}
                className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-hero-yellow border-2 border-black text-black text-xs font-black shadow-neo-sm hover:bg-yellow-300 transition-all"
              >
                <Award className="w-4 h-4 text-black" />
                <span>{user.contribution_points} XP</span>
              </button>

              <button
                onClick={() => setActiveTab('dashboard')}
                className="editorial-pill text-xs font-extrabold"
              >
                Dashboard
              </button>

              <Button variant="yellow" size="sm" onClick={onOpenUpload} leftIcon={<Upload className="w-4 h-4" />}>
                Upload
              </Button>

              <button
                onClick={logout}
                title="Logout"
                className="p-1.5 rounded-lg border-2 border-black bg-neutral-100 hover:bg-red-100 text-black transition-colors"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </>
          ) : (
            <button
              onClick={() => setActiveTab('auth')}
              className="editorial-pill text-xs font-extrabold"
            >
              Join StudySwap
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
