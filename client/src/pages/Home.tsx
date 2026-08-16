import React, { useState } from 'react';
import { Search, ArrowRight, ShieldCheck, Users, Gift, Sparkles, BookOpen, MessageSquare, Star, Award, CheckCircle2, CornerDownRight, MousePointer } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { useAuth } from '../context/AuthContext';

export const Home: React.FC = () => {
  const { user, setActiveTab } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setActiveTab('resources');
  };

  return (
    <div className="space-y-12 pb-20 -mt-4">
      {/* PERSONALIZED USER WELCOME BANNER */}
      {user && (
        <div className="editorial-card-yellow rounded-3xl p-6 sm:p-8 border-3 border-black shadow-neo-lg flex flex-wrap items-center justify-between gap-6 animate-fade-in">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-black text-white text-xs font-black uppercase tracking-wider rounded-md shadow-neo-sm mb-2">
              <Sparkles className="w-3.5 h-3.5 text-yellow-400" />
              <span>Campus Member</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-black font-sans uppercase tracking-tight">
              Welcome to StudySwap, {user.full_name}! 👋
            </h1>
            <p className="text-sm font-semibold text-black/80 mt-1">
              {user.college_name || 'Exploring Colleges'} {user.branch ? `· ${user.branch}` : ''} {user.semester ? `· Sem ${user.semester}` : ''}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Button variant="primary" size="md" onClick={() => setActiveTab('placements')}>
              🎯 Browse Placement Talks
            </Button>
            <Button variant="outline" size="md" onClick={() => setActiveTab('resources')}>
              📚 Academic Resources
            </Button>
          </div>
        </div>
      )}

      {/* 1. HERO SECTION (SPLIT SCREEN: YELLOW LEFT, PINK RIGHT) */}
      <section className="w-full grid grid-cols-1 lg:grid-cols-12 min-h-[580px] border-b-3 border-black rounded-3xl overflow-hidden shadow-neo-lg">
        
        {/* LEFT SIDE — BRIGHT YELLOW BACKGROUND */}
        <div className="lg:col-span-7 bg-hero-yellow p-8 sm:p-14 lg:p-16 flex flex-col justify-between border-b-2 lg:border-b-0 lg:border-r-3 border-black">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-black text-white text-xs font-black uppercase tracking-wider rounded-md shadow-neo-sm">
              <span>Verified Higher Ed Network</span>
            </div>

            {/* Oversized Heavy Headline */}
            <h1 className="text-5xl sm:text-7xl font-extrabold text-black font-sans leading-[0.92] tracking-tighter uppercase">
              YOUR CAMPUS<br />
              <span className="bg-white px-2 py-0.5 border-2 border-black shadow-neo inline-block mt-1">JUST GOT</span><br />
              BIGGER.
            </h1>

            <p className="text-base sm:text-xl text-black font-semibold max-w-lg leading-relaxed pt-2">
              Discover handwritten notes from top engineering colleges across India, connect with verified campus seniors, and build your reputation.
            </p>

            {/* Hero CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <Button 
                variant="primary" 
                size="lg" 
                onClick={() => setActiveTab('resources')}
                rightIcon={<ArrowRight className="w-5 h-5" />}
              >
                Explore Resources
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                onClick={() => setActiveTab('seniors')}
              >
                Ask Campus Seniors
              </Button>
            </div>
          </div>

          {/* Search Quick Input */}
          <form onSubmit={handleSearchSubmit} className="mt-10 pt-6 border-t-2 border-black/20">
            <div className="bg-white rounded-2xl p-2 border-2 border-black shadow-neo flex items-center gap-2">
              <Search className="w-5 h-5 text-black ml-3 shrink-0" />
              <input
                type="text"
                placeholder="Search subjects, notes, colleges (e.g. Operating Systems, IIT Bombay)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-transparent text-black placeholder-neutral-500 text-sm font-semibold focus:outline-none px-2 py-1.5"
              />
              <Button type="submit" variant="yellow" size="md">
                Search
              </Button>
            </div>
          </form>
        </div>

        {/* RIGHT SIDE — SOFT PINK BACKGROUND WITH EDITORIAL FEATURE CARDS (NO PHOTOS) */}
        <div className="lg:col-span-5 bg-hero-pink p-8 sm:p-12 flex items-center justify-center relative overflow-hidden min-h-[420px]">
          
          {/* Editorial Interface Showcase Cards */}
          <div className="relative w-full max-w-md mx-auto space-y-4">
            
            {/* Card 1: Verified Senior Mentorship Banner */}
            <div className="bg-white rounded-3xl p-6 border-3 border-black shadow-neo-lg space-y-4">
              <div className="flex items-center justify-between">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-black text-white text-xs font-black uppercase tracking-wider rounded-md">
                  <ShieldCheck className="w-4 h-4 text-yellow-400" />
                  <span>College Isolation System</span>
                </div>
                <Badge variant="yellow">100% Verified</Badge>
              </div>

              <div>
                <h3 className="text-xl font-extrabold text-black font-sans uppercase tracking-tight">
                  Senior Mentorship
                </h3>
                <p className="text-xs font-semibold text-neutral-700 mt-1 leading-relaxed">
                  Questions are routed exclusively to verified seniors in your specific department and college.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-2 border-t-2 border-black/10">
                <div className="bg-hero-yellow p-3 rounded-2xl border-2 border-black">
                  <p className="text-[10px] font-black uppercase text-black">Active Seniors</p>
                  <p className="text-lg font-black text-black">450+ Verified</p>
                </div>
                <div className="bg-cyan-200 p-3 rounded-2xl border-2 border-black">
                  <p className="text-[10px] font-black uppercase text-black">Avg Response</p>
                  <p className="text-lg font-black text-black text-nowrap">&lt; 2 Hours</p>
                </div>
              </div>
            </div>

            {/* Floating Comment Badge 1 */}
            <div className="bg-white text-black p-4 rounded-2xl border-3 border-black shadow-neo flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-black text-yellow-300 font-black flex items-center justify-center shrink-0 border border-black">
                CS
              </div>
              <div>
                <div className="flex items-center gap-1.5 text-xs font-black text-black">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>CS201 Notes Verified</span>
                </div>
                <p className="text-xs font-medium text-neutral-700 mt-0.5">"Tree Traversals & DP Solutions"</p>
              </div>
            </div>

            {/* Floating XP Badge 2 */}
            <div className="bg-hero-yellow text-black px-4 py-3 rounded-2xl border-3 border-black shadow-neo flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Award className="w-6 h-6 text-black" />
                <div>
                  <p className="text-[10px] font-black uppercase">Points Earned</p>
                  <p className="text-xs font-black">+50 XP Approved</p>
                </div>
              </div>
              <Badge variant="black">Top Contributor</Badge>
            </div>

          </div>

        </div>

      </section>

      {/* 2. EDITORIAL INTRO SECTION (Generous Whitespace & Large Text) */}
      <section className="max-w-5xl mx-auto px-6 py-8 text-center space-y-6">
        <Badge variant="pink" icon={<Sparkles className="w-4 h-4" />}>
          Human-Curated Academic Network
        </Badge>
        
        <h2 className="text-3xl sm:text-5xl font-extrabold text-black tracking-tight leading-tight max-w-4xl mx-auto font-sans">
          StudySwap connects students with academic resources, communities, and verified seniors across colleges.
        </h2>

        <p className="text-base sm:text-lg text-neutral-700 max-w-2xl mx-auto font-medium leading-relaxed">
          No algorithmic noise. Access handwritten lecture notes, solved previous year papers, and textbook summaries contributed directly by students who aced the course.
        </p>
      </section>

      {/* 3. EXPLORE RESOURCES SECTION */}
      <section className="max-w-7xl mx-auto px-6 space-y-8 pt-6 border-t-2 border-black/10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <Badge variant="cyan">Explore Notes & PYQs</Badge>
            <h2 className="text-4xl font-extrabold text-black font-sans uppercase tracking-tight mt-2">
              ACADEMIC RESOURCE DIRECTORY
            </h2>
          </div>
          <Button variant="outline" onClick={() => setActiveTab('resources')} rightIcon={<ArrowRight className="w-4 h-4" />}>
            View All Resources
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              title: 'Data Structures & Algorithms Notes (Unit 1-5)',
              subject: 'CS201 · DSA',
              college: 'IIT Bombay',
              semester: 'Sem 3',
              type: 'Handwritten Notes',
              rating: 4.9,
              downloads: 1420,
              image: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=600&q=80'
            },
            {
              title: 'Digital Electronics Solved PYQs (2020-2025)',
              subject: 'EC201 · Digital Logic',
              college: 'IIT Delhi',
              semester: 'Sem 3',
              type: 'Solved PYQ',
              rating: 4.85,
              downloads: 980,
              image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=600&q=80'
            },
            {
              title: 'Operating Systems Virtual Memory Cheat Sheet',
              subject: 'CS204 · OS',
              college: 'NIT Trichy',
              semester: 'Sem 4',
              type: 'Formula & Diagram',
              rating: 4.95,
              downloads: 2150,
              image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=600&q=80'
            }
          ].map((item, idx) => (
            <div key={idx} className="editorial-card rounded-2xl overflow-hidden flex flex-col justify-between group">
              <div>
                <div className="relative h-48 overflow-hidden border-b-2 border-black">
                  <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                  <div className="absolute top-3 left-3">
                    <Badge variant="yellow">{item.type}</Badge>
                  </div>
                  <div className="absolute bottom-3 right-3 bg-black text-white px-2.5 py-1 rounded-md text-xs font-black flex items-center gap-1">
                    <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                    <span>{item.rating}</span>
                  </div>
                </div>

                <div className="p-5 space-y-2">
                  <span className="text-xs font-bold text-neutral-500 uppercase">{item.subject}</span>
                  <h3 className="text-lg font-extrabold text-black group-hover:text-amber-600 transition-colors">{item.title}</h3>
                  <p className="text-xs font-semibold text-neutral-700">{item.college} · {item.semester}</p>
                </div>
              </div>

              <div className="p-5 pt-0 flex items-center justify-between border-t border-neutral-200 mt-4">
                <span className="text-xs font-bold text-neutral-600">📥 {item.downloads} downloads</span>
                <Button variant="primary" size="sm" onClick={() => setActiveTab('resources')}>
                  Download PDF
                </Button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. EXPLORE COLLEGES SECTION (ASYMMETRIC LAYOUT) */}
      <section className="max-w-7xl mx-auto px-6 space-y-8 pt-8 border-t-2 border-black/10">
        <div>
          <Badge variant="pink">Campus Directory</Badge>
          <h2 className="text-4xl font-extrabold text-black font-sans uppercase tracking-tight mt-2">
            EXPLORE PARTICIPATING COLLEGES
          </h2>
        </div>

        {/* Asymmetric 12-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          
          {/* Card 1 — Featured 7-Column */}
          <div className="md:col-span-7 editorial-card-yellow rounded-3xl p-8 flex flex-col justify-between min-h-[320px]">
            <div>
              <div className="flex items-center justify-between">
                <Badge variant="black">IIT BOMBAY</Badge>
                <span className="text-xs font-bold text-black font-mono">@iitb.ac.in</span>
              </div>
              <h3 className="text-3xl font-extrabold text-black mt-6 font-sans">
                Indian Institute of Technology Bombay
              </h3>
              <p className="text-sm font-semibold text-black/80 mt-2">
                Mumbai, Maharashtra · 340+ Verified Resources · 1,250 Active Students
              </p>
            </div>
            <div className="mt-8 flex justify-end">
              <Button variant="primary" onClick={() => setActiveTab('colleges')} rightIcon={<ArrowRight className="w-4 h-4" />}>
                Explore IIT Bombay Notes
              </Button>
            </div>
          </div>

          {/* Card 2 — 5-Column */}
          <div className="md:col-span-5 editorial-card-pink rounded-3xl p-8 flex flex-col justify-between min-h-[320px]">
            <div>
              <div className="flex items-center justify-between">
                <Badge variant="black">IIT DELHI</Badge>
                <span className="text-xs font-bold text-black font-mono">@iitd.ac.in</span>
              </div>
              <h3 className="text-2xl font-extrabold text-black mt-6 font-sans">
                Indian Institute of Technology Delhi
              </h3>
              <p className="text-sm font-semibold text-black/80 mt-2">
                New Delhi · 280+ Solved PYQs & Notes
              </p>
            </div>
            <div className="mt-8 flex justify-end">
              <Button variant="secondary" onClick={() => setActiveTab('colleges')}>
                View Campus Page
              </Button>
            </div>
          </div>

          {/* Card 3 — 6-Column */}
          <div className="md:col-span-6 editorial-card rounded-3xl p-8 flex flex-col justify-between">
            <div>
              <Badge variant="cyan">NIT TRICHY</Badge>
              <h3 className="text-2xl font-extrabold text-black mt-4">NIT Tiruchirappalli</h3>
              <p className="text-xs font-semibold text-neutral-600 mt-1">Tamil Nadu · 210 Resources</p>
            </div>
            <Button variant="outline" size="sm" className="mt-6 self-start" onClick={() => setActiveTab('colleges')}>
              Browse Notes
            </Button>
          </div>

          {/* Card 4 — 6-Column */}
          <div className="md:col-span-6 editorial-card rounded-3xl p-8 flex flex-col justify-between">
            <div>
              <Badge variant="yellow">BITS PILANI</Badge>
              <h3 className="text-2xl font-extrabold text-black mt-4">BITS Pilani</h3>
              <p className="text-xs font-semibold text-neutral-600 mt-1">Rajasthan · 195 Resources</p>
            </div>
            <Button variant="outline" size="sm" className="mt-6 self-start" onClick={() => setActiveTab('colleges')}>
              Browse Notes
            </Button>
          </div>

        </div>
      </section>

      {/* 5. SENIOR CONNECT SECTION ("ASK SOMEONE WHO'S BEEN THERE.") */}
      <section className="bg-black text-white p-8 sm:p-14 rounded-3xl border-3 border-black shadow-neo-lg max-w-7xl mx-auto space-y-10">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-neutral-800 pb-6">
          <div>
            <span className="text-xs uppercase font-extrabold tracking-widest text-yellow-400">Campus Mentorship</span>
            <h2 className="text-3xl sm:text-5xl font-extrabold font-sans tracking-tight mt-1 text-white uppercase">
              ASK SOMEONE WHO'S BEEN THERE.
            </h2>
          </div>
          <Button variant="yellow" size="lg" onClick={() => setActiveTab('seniors')}>
            Ask a Senior Now
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              name: 'Ananya Verma',
              initials: 'AV',
              branch: 'Electronics Eng (ECE)',
              year: 'Final Year',
              college: 'IIT Bombay',
              expertise: ['Digital Logic', 'VLSI Design', 'Core Placement Prep'],
              bgColor: 'bg-yellow-400 text-black',
              rating: 4.9
            },
            {
              name: 'Rohan Gupta',
              initials: 'RG',
              branch: 'Computer Science (CSE)',
              year: '4th Year',
              college: 'IIT Delhi',
              expertise: ['AI/ML', 'Machine Learning', 'Systems Programming'],
              bgColor: 'bg-pink-400 text-black',
              rating: 4.95
            },
            {
              name: 'Priya Sundaram',
              initials: 'PS',
              branch: 'Electrical Eng (EE)',
              year: '3rd Year',
              college: 'NIT Trichy',
              expertise: ['Control Systems', 'Circuit Theory', 'GATE Preparation'],
              bgColor: 'bg-cyan-400 text-black',
              rating: 4.85
            }
          ].map((senior, idx) => (
            <div key={idx} className="bg-neutral-900 border-2 border-neutral-700 p-6 rounded-2xl flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-14 h-14 rounded-2xl ${senior.bgColor} font-black text-xl flex items-center justify-center border-2 border-white shadow-neo-sm`}>
                    {senior.initials}
                  </div>
                  <div className="bg-yellow-400 text-black px-2.5 py-1 rounded-lg text-xs font-black">
                    ★ {senior.rating}
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-black text-white">{senior.name}</h3>
                  <Badge variant="cyan">Verified Senior</Badge>
                </div>

                <p className="text-xs text-neutral-400 font-semibold mt-1">
                  {senior.branch} · {senior.college} ({senior.year})
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {senior.expertise.map((exp, eIdx) => (
                    <span key={eIdx} className="text-[10px] font-bold px-2 py-0.5 bg-neutral-800 text-neutral-300 rounded border border-neutral-700">
                      {exp}
                    </span>
                  ))}
                </div>
              </div>

              <Button variant="yellow" size="sm" className="mt-6 w-full" onClick={() => setActiveTab('seniors')}>
                Ask Question
              </Button>
            </div>
          ))}
        </div>
      </section>

      {/* 6. PLAYFUL REWARDS SECTION */}
      <section className="max-w-7xl mx-auto px-6 pt-6">
        <div className="editorial-card-yellow rounded-3xl p-8 sm:p-12 border-3 border-black shadow-neo-lg grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          <div className="lg:col-span-7 space-y-4">
            <Badge variant="black">Gamified Community</Badge>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-black font-sans uppercase tracking-tight leading-tight">
              CONTRIBUTE NOTES.<br />UNLOCK REAL REWARDS.
            </h2>
            <p className="text-base text-black font-semibold max-w-lg">
              Earn XP points every time you upload approved handwritten notes (+50 XP) or provide a helpful answer (+30 XP).
            </p>

            <div className="bg-white p-4 rounded-2xl border-2 border-black shadow-neo space-y-2">
              <div className="flex justify-between text-xs font-black uppercase">
                <span>Voucher Level Progress</span>
                <span className="text-amber-600">380 / 500 XP</span>
              </div>
              <div className="w-full h-3 bg-neutral-200 rounded-full overflow-hidden border border-black">
                <div className="h-full bg-black w-[76%]" />
              </div>
              <p className="text-xs font-bold text-black pt-1">
                🎉 "You're 120 XP away from your next ₹500 Flipkart Educational Pass!"
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-4">
            <div className="editorial-card rounded-2xl p-5 border-2 border-black flex items-center justify-between">
              <div>
                <p className="text-xs uppercase font-extrabold text-neutral-500">Available Reward</p>
                <h4 className="text-lg font-black text-black">₹250 Amazon Book Voucher</h4>
              </div>
              <Badge variant="yellow">300 XP</Badge>
            </div>

            <div className="editorial-card rounded-2xl p-5 border-2 border-black flex items-center justify-between">
              <div>
                <p className="text-xs uppercase font-extrabold text-neutral-500">Available Reward</p>
                <h4 className="text-lg font-black text-black">Coursera Specialization Pass</h4>
              </div>
              <Badge variant="pink">800 XP</Badge>
            </div>

            <Button variant="primary" size="lg" className="w-full" onClick={() => setActiveTab('rewards')}>
              Redeem Rewards Store
            </Button>
          </div>

        </div>
      </section>
    </div>
  );
};
