-- Seed Data for StudySwap Demo & Initial Architecture

-- 1. SEED COLLEGES
INSERT INTO colleges (id, name, short_name, code, location, state, type, website) VALUES
('c1000000-0000-0000-0000-000000000001', 'Indian Institute of Technology Bombay', 'IIT Bombay', 'IITB', 'Mumbai', 'Maharashtra', 'IIT', 'https://www.iitb.ac.in'),
('c1000000-0000-0000-0000-000000000002', 'Indian Institute of Technology Delhi', 'IIT Delhi', 'IITD', 'New Delhi', 'Delhi', 'IIT', 'https://home.iitd.ac.in'),
('c1000000-0000-0000-0000-000000000003', 'National Institute of Technology Tiruchirappalli', 'NIT Trichy', 'NITT', 'Tiruchirappalli', 'Tamil Nadu', 'NIT', 'https://www.nitt.edu'),
('c1000000-0000-0000-0000-000000000004', 'Birla Institute of Technology and Science Pilani', 'BITS Pilani', 'BITS', 'Pilani', 'Rajasthan', 'Private', 'https://www.bits-pilani.ac.in'),
('c1000000-0000-0000-0000-000000000005', 'Delhi Technological University', 'DTU', 'DTU', 'New Delhi', 'Delhi', 'Government', 'https://dtu.ac.in')
ON CONFLICT (code) DO NOTHING;

-- 2. SEED COLLEGE DOMAINS
INSERT INTO college_domains (college_id, domain, is_verified) VALUES
('c1000000-0000-0000-0000-000000000001', 'iitb.ac.in', true),
('c1000000-0000-0000-0000-000000000002', 'iitd.ac.in', true),
('c1000000-0000-0000-0000-000000000003', 'nitt.edu', true),
('c1000000-0000-0000-0000-000000000004', 'pilani.bits-pilani.ac.in', true),
('c1000000-0000-0000-0000-000000000005', 'dtu.ac.in', true)
ON CONFLICT (domain) DO NOTHING;

-- 3. SEED COURSES & BRANCHES
INSERT INTO courses (id, name, short_name, degree_level, duration_years) VALUES
('cr100000-0000-0000-0000-000000000001', 'Bachelor of Technology', 'B.Tech', 'Undergraduate', 4)
ON CONFLICT DO NOTHING;

INSERT INTO branches (id, course_id, name, short_name, code) VALUES
('b1000000-0000-0000-0000-000000000001', 'cr100000-0000-0000-0000-000000000001', 'Computer Science & Engineering', 'CSE', 'CSE'),
('b1000000-0000-0000-0000-000000000002', 'cr100000-0000-0000-0000-000000000001', 'Electronics & Communication Engineering', 'ECE', 'ECE'),
('b1000000-0000-0000-0000-000000000003', 'cr100000-0000-0000-0000-000000000001', 'Electrical Engineering', 'EE', 'EE'),
('b1000000-0000-0000-0000-000000000004', 'cr100000-0000-0000-0000-000000000001', 'Mechanical Engineering', 'ME', 'ME'),
('b1000000-0000-0000-0000-000000000005', 'cr100000-0000-0000-0000-000000000001', 'Artificial Intelligence & Machine Learning', 'AI/ML', 'AIML')
ON CONFLICT DO NOTHING;

-- 4. SEED SUBJECTS
INSERT INTO subjects (id, branch_id, semester, name, code, credits, description) VALUES
('s1000000-0000-0000-0000-000000000001', 'b1000000-0000-0000-0000-000000000001', 3, 'Data Structures & Algorithms', 'CS201', 4, 'Linear and non-linear data structures, searching, sorting, graph algorithms.'),
('s1000000-0000-0000-0000-000000000002', 'b1000000-0000-0000-0000-000000000001', 4, 'Operating Systems', 'CS204', 4, 'Process management, concurrency, virtual memory, file systems and security.'),
('s1000000-0000-0000-0000-000000000003', 'b1000000-0000-0000-0000-000000000002', 3, 'Digital Electronics & Logic Design', 'EC201', 4, 'Boolean algebra, logic gates, combinational and sequential logic circuits, flip-flops.'),
('s1000000-0000-0000-0000-000000000004', 'b1000000-0000-0000-0000-000000000005', 4, 'Machine Learning Foundations', 'AI202', 4, 'Supervised, unsupervised learning, linear models, decision trees, neural networks.')
ON CONFLICT DO NOTHING;

-- 5. SEED REWARDS & VOUCHERS
INSERT INTO rewards (id, title, description, points_required, partner_name, voucher_code, value_inr, category) VALUES
('r1000000-0000-0000-0000-000000000001', '₹250 Amazon Book Voucher', 'Redeem against technical textbooks, notebooks, and reference materials.', 300, 'Amazon Academic', 'SWAP-BOOK-250', 250, 'books'),
('r1000000-0000-0000-0000-000000000002', '₹500 Flipkart Educational Discount', 'Unlock discount on calculators, electronics, and stationery items.', 550, 'Flipkart Student Hub', 'SWAP-FLIP-500', 500, 'stationery'),
('r1000000-0000-0000-0000-000000000003', 'Free Coursera Specialization Pass', 'Access premium certification courses for algorithms, AI, and cloud.', 800, 'Coursera Academic', 'SWAP-COURSERA-FREE', 1500, 'courses')
ON CONFLICT DO NOTHING;
