import React, { useState } from 'react';
import { BookOpen, Star, ExternalLink, PlayCircle, Video, Award } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';

export const BooksPage: React.FC = () => {
  const [selectedSubject, setSelectedSubject] = useState('dsa');

  const books = [
    {
      id: 'b-1',
      subject: 'dsa',
      title: 'Introduction to Algorithms (CLRS)',
      author: 'Thomas H. Cormen, Charles E. Leiserson',
      type: 'Textbook Standard',
      rating: 4.9,
      description: 'The definitive standard reference manual for data structures, asymptotic notation, greedy algorithms, and dynamic programming.',
      cover: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=200&q=80',
      buy_url: 'https://amazon.in'
    },
    {
      id: 'b-2',
      subject: 'os',
      title: 'Operating System Concepts (Silberschatz)',
      author: 'Abraham Silberschatz, Peter B. Galvin',
      type: 'Standard Reference',
      rating: 4.85,
      description: 'Covers process scheduling, threads, CPU synchronization, deadlocks, virtual memory management, and file systems.',
      cover: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&w=200&q=80',
      buy_url: 'https://amazon.in'
    }
  ];

  const videoPlaylists = [
    {
      id: 'v-1',
      subject: 'dsa',
      title: 'MIT 6.006 Introduction to Algorithms',
      provider: 'MIT OpenCourseWare (YouTube)',
      rating: 4.95,
      url: 'https://youtube.com',
      episodes: '24 Lectures'
    },
    {
      id: 'v-2',
      subject: 'os',
      title: 'NPTEL Operating Systems Course',
      provider: 'IIT Kharagpur / NPTEL',
      rating: 4.8,
      url: 'https://nptel.ac.in',
      episodes: '40 Lectures'
    }
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-extrabold text-white font-sans">Books & Learning Recommendation Engine</h1>
        <p className="text-xs sm:text-sm text-slate-400 mt-1">
          Handpicked standard textbooks, exam reference guides, and free YouTube lecture playlists for engineering subjects.
        </p>
      </div>

      <div className="flex items-center gap-2 border-b border-slate-800 pb-3 overflow-x-auto">
        {[
          { id: 'dsa', label: 'Data Structures & Algorithms' },
          { id: 'os', label: 'Operating Systems' },
          { id: 'digital', label: 'Digital Electronics' },
          { id: 'aiml', label: 'Machine Learning' }
        ].map(item => (
          <button
            key={item.id}
            onClick={() => setSelectedSubject(item.id)}
            className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
              selectedSubject === item.id
                ? 'bg-brand-600 text-white shadow-md'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Textbooks Section */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-brand-400" />
          <span>Recommended Standard Textbooks</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {books.map(b => (
            <Card key={b.id} className="flex gap-4">
              <img src={b.cover} alt={b.title} className="w-24 h-32 object-cover rounded-xl shrink-0" />
              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant="amber">{b.type}</Badge>
                    <span className="text-xs font-bold text-amber-400 flex items-center gap-1">
                      <Star className="w-3.5 h-3.5 fill-amber-400" /> {b.rating}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-white mt-2">{b.title}</h3>
                  <p className="text-xs text-slate-400 mt-0.5">{b.author}</p>
                  <p className="text-xs text-slate-300 mt-2 line-clamp-2">{b.description}</p>
                </div>

                <a href={b.buy_url} target="_blank" rel="noreferrer" className="mt-3 inline-block">
                  <Button variant="outline" size="sm" rightIcon={<ExternalLink className="w-3.5 h-3.5" />}>
                    Check Price / Buy Online
                  </Button>
                </a>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Video Playlists Section */}
      <section className="space-y-4 pt-4 border-t border-slate-800">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <Video className="w-5 h-5 text-cyan-400" />
          <span>Curated Video Playlists & Courses</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {videoPlaylists.map(v => (
            <Card key={v.id} className="flex items-center justify-between p-5">
              <div>
                <div className="flex items-center gap-2">
                  <Badge variant="cyan">{v.episodes}</Badge>
                  <span className="text-xs font-bold text-amber-400 flex items-center gap-1">
                    <Star className="w-3.5 h-3.5 fill-amber-400" /> {v.rating}
                  </span>
                </div>
                <h3 className="text-base font-bold text-white mt-2">{v.title}</h3>
                <p className="text-xs text-slate-400 mt-0.5">{v.provider}</p>
              </div>

              <a href={v.url} target="_blank" rel="noreferrer">
                <Button variant="glow" size="sm" leftIcon={<PlayCircle className="w-4 h-4" />}>
                  Watch
                </Button>
              </a>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
};
