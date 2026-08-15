import React, { useState } from 'react';
import { Building2, MapPin, ExternalLink, ShieldCheck, FileText, Users, Search } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';

export const CollegesPage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const colleges = [
    {
      id: 'c1000000-0000-0000-0000-000000000001',
      name: 'Indian Institute of Technology Bombay',
      short_name: 'IIT Bombay',
      code: 'IITB',
      location: 'Mumbai, Maharashtra',
      type: 'IIT',
      domain: 'iitb.ac.in',
      resources_count: 340,
      verified_students: 1250,
      logo: 'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=120&q=80'
    },
    {
      id: 'c1000000-0000-0000-0000-000000000002',
      name: 'Indian Institute of Technology Delhi',
      short_name: 'IIT Delhi',
      code: 'IITD',
      location: 'New Delhi, Delhi',
      type: 'IIT',
      domain: 'iitd.ac.in',
      resources_count: 280,
      verified_students: 980,
      logo: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=120&q=80'
    },
    {
      id: 'c1000000-0000-0000-0000-000000000003',
      name: 'National Institute of Technology Tiruchirappalli',
      short_name: 'NIT Trichy',
      code: 'NITT',
      location: 'Tiruchirappalli, Tamil Nadu',
      type: 'NIT',
      domain: 'nitt.edu',
      resources_count: 210,
      verified_students: 840,
      logo: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=120&q=80'
    },
    {
      id: 'c1000000-0000-0000-0000-000000000004',
      name: 'Birla Institute of Technology and Science Pilani',
      short_name: 'BITS Pilani',
      code: 'BITS',
      location: 'Pilani, Rajasthan',
      type: 'Private',
      domain: 'pilani.bits-pilani.ac.in',
      resources_count: 195,
      verified_students: 760,
      logo: 'https://images.unsplash.com/photo-1592280771190-3e2e4d571952?auto=format&fit=crop&w=120&q=80'
    },
    {
      id: 'c1000000-0000-0000-0000-000000000005',
      name: 'Delhi Technological University',
      short_name: 'DTU',
      code: 'DTU',
      location: 'New Delhi, Delhi',
      type: 'Government',
      domain: 'dtu.ac.in',
      resources_count: 165,
      verified_students: 620,
      logo: 'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=120&q=80'
    }
  ];

  const filteredColleges = colleges.filter(c => 
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.short_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.location.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-extrabold text-white font-sans">College Discovery Directory</h1>
        <p className="text-xs sm:text-sm text-slate-400 mt-1">
          Explore participating engineering institutions, college-verified email domains, and cross-college academic contributions.
        </p>
      </div>

      <Input
        placeholder="Filter colleges by name or location (e.g. IIT Bombay, Delhi, Trichy)..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        leftIcon={<Search className="w-4 h-4 text-brand-400" />}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredColleges.map(college => (
          <Card key={college.id} className="flex flex-col justify-between">
            <div>
              <div className="flex items-start justify-between gap-3">
                <div className="w-12 h-12 rounded-2xl overflow-hidden bg-slate-800 shrink-0">
                  <img src={college.logo} alt={college.short_name} className="w-full h-full object-cover" />
                </div>
                <Badge variant={college.type === 'IIT' ? 'brand' : college.type === 'NIT' ? 'cyan' : 'emerald'}>
                  {college.type}
                </Badge>
              </div>

              <h3 className="text-lg font-bold text-white mt-4">{college.name}</h3>
              <p className="text-xs text-slate-400 flex items-center gap-1 mt-1">
                <MapPin className="w-3.5 h-3.5 text-brand-400 shrink-0" />
                <span>{college.location}</span>
              </p>

              <div className="mt-4 p-3 rounded-xl bg-surface-card border border-slate-800 text-xs space-y-1.5">
                <div className="flex justify-between text-slate-400">
                  <span>Verified Domain:</span>
                  <span className="font-mono text-cyan-300">@{college.domain}</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>Shared Resources:</span>
                  <span className="font-bold text-slate-200">{college.resources_count} files</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>Active Students:</span>
                  <span className="font-bold text-slate-200">{college.verified_students}</span>
                </div>
              </div>
            </div>

            <Button variant="secondary" size="sm" className="mt-5 w-full">
              View College Resources
            </Button>
          </Card>
        ))}
      </div>
    </div>
  );
};
