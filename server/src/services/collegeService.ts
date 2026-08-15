import { College } from '../types';

export const mockColleges: College[] = [
  {
    id: 'c1000000-0000-0000-0000-000000000001',
    name: 'Indian Institute of Technology Bombay',
    short_name: 'IIT Bombay',
    code: 'IITB',
    location: 'Mumbai',
    state: 'Maharashtra',
    type: 'IIT',
    website: 'https://www.iitb.ac.in',
    logo_url: 'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=120&q=80'
  },
  {
    id: 'c1000000-0000-0000-0000-000000000002',
    name: 'Indian Institute of Technology Delhi',
    short_name: 'IIT Delhi',
    code: 'IITD',
    location: 'New Delhi',
    state: 'Delhi',
    type: 'IIT',
    website: 'https://home.iitd.ac.in',
    logo_url: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=120&q=80'
  },
  {
    id: 'c1000000-0000-0000-0000-000000000003',
    name: 'National Institute of Technology Tiruchirappalli',
    short_name: 'NIT Trichy',
    code: 'NITT',
    location: 'Tiruchirappalli',
    state: 'Tamil Nadu',
    type: 'NIT',
    website: 'https://www.nitt.edu',
    logo_url: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=120&q=80'
  },
  {
    id: 'c1000000-0000-0000-0000-000000000004',
    name: 'Birla Institute of Technology and Science Pilani',
    short_name: 'BITS Pilani',
    code: 'BITS',
    location: 'Pilani',
    state: 'Rajasthan',
    type: 'Private',
    website: 'https://www.bits-pilani.ac.in',
    logo_url: 'https://images.unsplash.com/photo-1592280771190-3e2e4d571952?auto=format&fit=crop&w=120&q=80'
  },
  {
    id: 'c1000000-0000-0000-0000-000000000005',
    name: 'Delhi Technological University',
    short_name: 'DTU',
    code: 'DTU',
    location: 'New Delhi',
    state: 'Delhi',
    type: 'Government',
    website: 'https://dtu.ac.in',
    logo_url: 'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=120&q=80'
  }
];

export const mockCollegeDomains: Record<string, string> = {
  'iitb.ac.in': 'c1000000-0000-0000-0000-000000000001',
  'iitd.ac.in': 'c1000000-0000-0000-0000-000000000002',
  'nitt.edu': 'c1000000-0000-0000-0000-000000000003',
  'pilani.bits-pilani.ac.in': 'c1000000-0000-0000-0000-000000000004',
  'dtu.ac.in': 'c1000000-0000-0000-0000-000000000005'
};

export const getCollegesService = async () => {
  return mockColleges;
};

export const getCollegeByIdService = async (id: string) => {
  return mockColleges.find(c => c.id === id) || null;
};

export const verifyDomainService = async (email: string) => {
  const domain = email.split('@')[1]?.toLowerCase();
  if (!domain) return null;

  const collegeId = mockCollegeDomains[domain];
  if (!collegeId) return null;

  const college = mockColleges.find(c => c.id === collegeId);
  return college ? { verified: true, domain, college } : null;
};
