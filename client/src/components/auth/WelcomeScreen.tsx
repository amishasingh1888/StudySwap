import React from 'react';
import { GraduationCap, Search, ArrowRight, ShieldCheck, Sparkles, BookOpen, Target, Users, Gift, CheckCircle2, Award } from 'lucide-react';

export interface WelcomeScreenProps {
  onSelectOption: (option: 'COLLEGE_STUDENT' | 'PROSPECTIVE_STUDENT') => void;
}

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onSelectOption }) => {
  return (
    <div className="max-w-6xl mx-auto py-4 px-2 animate-fade-in space-y-8">
      
      {/* MAIN TWO-COLUMN SPLIT LANDING HERO */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* LEFT COLUMN — RICH COMMUNITY SHOWCASE & STATS */}
        <div className="lg:col-span-7 editorial-card-yellow rounded-3xl p-8 sm:p-12 border-3 border-black shadow-neo-lg flex flex-col justify-between space-y-8">
          
          <div className="space-y-6">
            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-black text-white text-xs font-black uppercase tracking-wider rounded-md shadow-neo-sm">
                <ShieldCheck className="w-4 h-4 text-yellow-400" />
                <span>Verified Higher Ed Network</span>
              </div>
              <span className="text-xs font-bold text-black border border-black bg-white px-2.5 py-1 rounded-md shadow-neo-sm">
                Built for Indian Engineering & Colleges
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl font-extrabold text-black font-sans uppercase tracking-tight leading-tight">
              LEARN, CONNECT & EXCEL BEYOND YOUR CAMPUS.
            </h1>

            <p className="text-base sm:text-lg font-semibold text-black/90 leading-relaxed">
              Access 3,400+ handwritten lecture notes, solved previous year papers, and structured placement Q&A contributed directly by verified college seniors.
            </p>

            {/* Feature Highlights Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <div className="bg-white p-3.5 rounded-2xl border-2 border-black shadow-neo-sm flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-yellow-300 border border-black flex items-center justify-center font-black">
                  📚
                </div>
                <div>
                  <h4 className="text-xs font-extrabold text-black">Handwritten Notes</h4>
                  <p className="text-[11px] text-neutral-600 font-semibold">Verified course PYQs & summaries</p>
                </div>
              </div>

              <div className="bg-white p-3.5 rounded-2xl border-2 border-black shadow-neo-sm flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-pink-300 border border-black flex items-center justify-center font-black">
                  🎯
                </div>
                <div>
                  <h4 className="text-xs font-extrabold text-black">Placement Talks</h4>
                  <p className="text-[11px] text-neutral-600 font-semibold">ECE × Qualcomm, CSE × Google Q&A</p>
                </div>
              </div>

              <div className="bg-white p-3.5 rounded-2xl border-2 border-black shadow-neo-sm flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-cyan-300 border border-black flex items-center justify-center font-black">
                  🎓
                </div>
                <div>
                  <h4 className="text-xs font-extrabold text-black">Senior Connect</h4>
                  <p className="text-[11px] text-neutral-600 font-semibold">Direct mentorship from seniors</p>
                </div>
              </div>

              <div className="bg-white p-3.5 rounded-2xl border-2 border-black shadow-neo-sm flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-yellow-400 border border-black flex items-center justify-center font-black">
                  🎁
                </div>
                <div>
                  <h4 className="text-xs font-extrabold text-black">Earn Vouchers</h4>
                  <p className="text-[11px] text-neutral-600 font-semibold">Redeem points for book passes</p>
                </div>
              </div>
            </div>
          </div>

          {/* Real Senior Proof Quote */}
          <div className="bg-black text-white p-5 rounded-2xl border-2 border-black shadow-neo flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-yellow-400 border-2 border-white shrink-0 overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80"
                alt="Aarav Sharma"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-extrabold text-yellow-300">Aarav Sharma</span>
                <span className="text-[10px] bg-neutral-800 text-neutral-300 px-1.5 py-0.5 rounded border border-neutral-700">IIT Bombay · CSE</span>
              </div>
              <p className="text-xs text-neutral-200 mt-1 font-medium italic leading-snug">
                "StudySwap helped me share my DSA notes and answer placement questions for 500+ juniors across colleges!"
              </p>
            </div>
          </div>

        </div>

        {/* RIGHT COLUMN — ACCOUNT SELECTION & LOGIN ENTRANCE */}
        <div className="lg:col-span-5 editorial-card-pink rounded-3xl p-8 sm:p-10 border-3 border-black shadow-neo-lg flex flex-col justify-between space-y-8">
          
          <div className="space-y-4">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white text-black text-xs font-black uppercase tracking-wider rounded-md border-2 border-black shadow-neo-sm">
              <Sparkles className="w-4 h-4 text-pink-600" />
              <span>Get Started Now</span>
            </div>

            <div className="space-y-1">
              <h2 className="text-3xl font-extrabold text-black font-sans uppercase tracking-tight">
                How are you joining?
              </h2>
              <p className="text-xs font-bold text-black/80">
                Select your account path to login or create a new account.
              </p>
            </div>

            {/* Selection Options */}
            <div className="space-y-4 pt-2">
              
              {/* Option 1: College Student */}
              <button
                onClick={() => onSelectOption('COLLEGE_STUDENT')}
                className="w-full editorial-card rounded-2xl p-5 border-3 border-black text-left flex flex-col justify-between hover:bg-white group transition-all"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-xl bg-black text-white flex items-center justify-center border-2 border-black shadow-neo-sm group-hover:bg-yellow-400 group-hover:text-black transition-colors">
                      <GraduationCap className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded bg-yellow-400 text-black border border-black">
                      Verified
                    </span>
                  </div>

                  <div>
                    <h3 className="text-base font-black text-black group-hover:text-amber-600 transition-colors">
                      🎓 I'm a College Student
                    </h3>
                    <p className="text-xs font-bold text-neutral-600 mt-0.5">
                      I study at an engineering or degree college.
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between text-xs font-black text-black pt-2.5 border-t-2 border-neutral-100">
                  <span>College Account (Login / Signup)</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform text-black" />
                </div>
              </button>

              {/* Option 2: Prospective Student */}
              <button
                onClick={() => onSelectOption('PROSPECTIVE_STUDENT')}
                className="w-full editorial-card rounded-2xl p-5 border-3 border-black text-left flex flex-col justify-between hover:bg-white group transition-all"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-xl bg-black text-white flex items-center justify-center border-2 border-black shadow-neo-sm group-hover:bg-pink-400 group-hover:text-black transition-colors">
                      <Search className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded bg-pink-400 text-black border border-black">
                      Explorer
                    </span>
                  </div>

                  <div>
                    <h3 className="text-base font-black text-black group-hover:text-pink-600 transition-colors">
                      🔎 I'm Exploring Colleges
                    </h3>
                    <p className="text-xs font-bold text-neutral-600 mt-0.5">
                      I'm planning to join a college or exploring options.
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between text-xs font-black text-black pt-2.5 border-t-2 border-neutral-100">
                  <span>Personal Account (Login / Signup)</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform text-black" />
                </div>
              </button>

            </div>
          </div>

          {/* Footer Metrics */}
          <div className="pt-4 border-t-2 border-black/20 flex items-center justify-between text-xs font-extrabold text-black">
            <span>🔒 SSL Encrypted</span>
            <span>⚡ 100% Free Access</span>
          </div>

        </div>

      </div>

    </div>
  );
};
