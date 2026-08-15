"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.verifyDomainService = exports.getCollegeByIdService = exports.getCollegesService = exports.mockCollegeDomains = exports.mockColleges = void 0;
exports.mockColleges = [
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
exports.mockCollegeDomains = {
    'iitb.ac.in': 'c1000000-0000-0000-0000-000000000001',
    'iitd.ac.in': 'c1000000-0000-0000-0000-000000000002',
    'nitt.edu': 'c1000000-0000-0000-0000-000000000003',
    'pilani.bits-pilani.ac.in': 'c1000000-0000-0000-0000-000000000004',
    'dtu.ac.in': 'c1000000-0000-0000-0000-000000000005'
};
const getCollegesService = async () => {
    return exports.mockColleges;
};
exports.getCollegesService = getCollegesService;
const getCollegeByIdService = async (id) => {
    return exports.mockColleges.find(c => c.id === id) || null;
};
exports.getCollegeByIdService = getCollegeByIdService;
const verifyDomainService = async (email) => {
    const domain = email.split('@')[1]?.toLowerCase();
    if (!domain)
        return null;
    const collegeId = exports.mockCollegeDomains[domain];
    if (!collegeId)
        return null;
    const college = exports.mockColleges.find(c => c.id === collegeId);
    return college ? { verified: true, domain, college } : null;
};
exports.verifyDomainService = verifyDomainService;
