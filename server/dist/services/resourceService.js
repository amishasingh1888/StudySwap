"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createResourceService = exports.searchResourcesService = exports.mockResources = void 0;
exports.mockResources = [
    {
        id: 'res-101',
        title: 'Complete Data Structures & Algorithms Handwritten Notes (Unit 1 to 5)',
        description: 'Detailed handwritten notes with diagrams, space/time complexity analysis, and C++ code implementations for Trees, Graphs, and Dynamic Programming.',
        resource_type: 'notes',
        visibility: 'PUBLIC',
        status: 'approved',
        college_id: 'c1000000-0000-0000-0000-000000000001', // IIT Bombay
        course_id: 'cr100000-0000-0000-0000-000000000001',
        branch_id: 'b1000000-0000-0000-0000-000000000001', // CSE
        semester: 3,
        subject_id: 's1000000-0000-0000-0000-000000000001',
        author_id: 'usr-senior-1',
        file_url: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
        file_size: '4.8 MB',
        file_type: 'pdf',
        pages_count: 42,
        download_count: 1420,
        view_count: 3890,
        save_count: 512,
        avg_rating: 4.9,
        ratings_count: 128,
        created_at: new Date(Date.now() - 86400000 * 5).toISOString()
    },
    {
        id: 'res-102',
        title: 'Digital Electronics Mid-Sem & End-Sem Solved PYQs (2020-2025)',
        description: 'Step-by-step solved previous year question papers covering K-Maps, Logic Minimization, Flip-Flops, Counters, and Sequential State Machines.',
        resource_type: 'pyq',
        visibility: 'PUBLIC',
        status: 'approved',
        college_id: 'c1000000-0000-0000-0000-000000000002', // IIT Delhi
        course_id: 'cr100000-0000-0000-0000-000000000001',
        branch_id: 'b1000000-0000-0000-0000-000000000002', // ECE
        semester: 3,
        subject_id: 's1000000-0000-0000-0000-000000000003',
        author_id: 'usr-senior-2',
        file_url: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
        file_size: '8.2 MB',
        file_type: 'pdf',
        pages_count: 65,
        download_count: 980,
        view_count: 2450,
        save_count: 340,
        avg_rating: 4.8,
        ratings_count: 94,
        created_at: new Date(Date.now() - 86400000 * 3).toISOString()
    },
    {
        id: 'res-103',
        title: 'Operating Systems Virtual Memory & Concurrency Cheat Sheet',
        description: 'Compact 4-page quick review formula and diagram cheat sheet for process synchronization, mutex locks, semaphores, and page replacement algorithms.',
        resource_type: 'cheat_sheet',
        visibility: 'PUBLIC',
        status: 'approved',
        college_id: 'c1000000-0000-0000-0000-000000000003', // NIT Trichy
        course_id: 'cr100000-0000-0000-0000-000000000001',
        branch_id: 'b1000000-0000-0000-0000-000000000001', // CSE
        semester: 4,
        subject_id: 's1000000-0000-0000-0000-000000000002',
        author_id: 'usr-senior-3',
        file_url: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
        file_size: '1.5 MB',
        file_type: 'pdf',
        pages_count: 4,
        download_count: 2150,
        view_count: 5600,
        save_count: 890,
        avg_rating: 4.95,
        ratings_count: 210,
        created_at: new Date(Date.now() - 86400000 * 2).toISOString()
    },
    {
        id: 'res-104',
        title: 'IIT Bombay CS201 Lab Manual & Problem Set Solutions',
        description: 'Official lab assignment guidelines with working C++ code benchmarks and memory optimization notes.',
        resource_type: 'lab_manual',
        visibility: 'COLLEGE_ONLY',
        status: 'approved',
        college_id: 'c1000000-0000-0000-0000-000000000001', // IIT Bombay only
        course_id: 'cr100000-0000-0000-0000-000000000001',
        branch_id: 'b1000000-0000-0000-0000-000000000001',
        semester: 3,
        subject_id: 's1000000-0000-0000-0000-000000000001',
        author_id: 'usr-senior-1',
        file_url: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
        file_size: '3.1 MB',
        file_type: 'pdf',
        pages_count: 28,
        download_count: 430,
        view_count: 1100,
        save_count: 180,
        avg_rating: 4.75,
        ratings_count: 45,
        created_at: new Date(Date.now() - 86400000 * 1).toISOString()
    }
];
const searchResourcesService = async (filters) => {
    let list = exports.mockResources.filter(r => {
        // Filter visibility
        if (r.visibility === 'COLLEGE_ONLY' && r.college_id !== filters.user_college_id) {
            return false;
        }
        if (r.visibility === 'PRIVATE' && r.author_id !== filters.user_college_id) {
            return false;
        }
        if (filters.college_id && r.college_id !== filters.college_id)
            return false;
        if (filters.branch_id && r.branch_id !== filters.branch_id)
            return false;
        if (filters.semester && r.semester !== Number(filters.semester))
            return false;
        if (filters.resource_type && r.resource_type !== filters.resource_type)
            return false;
        if (filters.query) {
            const q = filters.query.toLowerCase();
            const matchTitle = r.title.toLowerCase().includes(q);
            const matchDesc = r.description?.toLowerCase().includes(q);
            if (!matchTitle && !matchDesc)
                return false;
        }
        return true;
    });
    return list;
};
exports.searchResourcesService = searchResourcesService;
const createResourceService = async (resourceData, authorId) => {
    const newResource = {
        id: `res-${Date.now()}`,
        title: resourceData.title || 'Untitled Resource',
        description: resourceData.description || '',
        resource_type: resourceData.resource_type || 'notes',
        visibility: resourceData.visibility || 'PUBLIC',
        status: 'approved',
        college_id: resourceData.college_id || 'c1000000-0000-0000-0000-000000000001',
        course_id: resourceData.course_id || 'cr100000-0000-0000-0000-000000000001',
        branch_id: resourceData.branch_id || 'b1000000-0000-0000-0000-000000000001',
        semester: resourceData.semester || 3,
        subject_id: resourceData.subject_id || 's1000000-0000-0000-0000-000000000001',
        author_id: authorId,
        file_url: resourceData.file_url || 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
        file_size: resourceData.file_size || '2.5 MB',
        file_type: resourceData.file_type || 'pdf',
        pages_count: resourceData.pages_count || 12,
        download_count: 0,
        view_count: 1,
        save_count: 0,
        avg_rating: 5.0,
        ratings_count: 1,
        created_at: new Date().toISOString()
    };
    exports.mockResources.unshift(newResource);
    return newResource;
};
exports.createResourceService = createResourceService;
