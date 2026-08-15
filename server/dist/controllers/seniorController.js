"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.postAnswer = exports.createQuestion = exports.getCollegeQuestions = exports.getCollegeSeniors = void 0;
const seniorService_1 = require("../services/seniorService");
const getCollegeSeniors = async (req, res) => {
    try {
        const userCollegeId = req.user?.college_id;
        if (!userCollegeId) {
            return res.status(400).json({ success: false, error: 'User is not verified with a specific college' });
        }
        const seniors = await (0, seniorService_1.getSeniorsByCollegeService)(userCollegeId);
        res.json({
            success: true,
            college_restricted: true,
            college_id: userCollegeId,
            data: seniors
        });
    }
    catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};
exports.getCollegeSeniors = getCollegeSeniors;
const getCollegeQuestions = async (req, res) => {
    try {
        const userCollegeId = req.user?.college_id;
        if (!userCollegeId) {
            return res.status(400).json({ success: false, error: 'College verification required' });
        }
        const questions = await (0, seniorService_1.getQuestionsByCollegeService)(userCollegeId);
        res.json({ success: true, data: questions });
    }
    catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};
exports.getCollegeQuestions = getCollegeQuestions;
const createQuestion = async (req, res) => {
    try {
        const { title, body, category } = req.body;
        const userCollegeId = req.user?.college_id;
        if (!title || !body || !category) {
            return res.status(400).json({ success: false, error: 'Title, body, and category are required' });
        }
        const newQuestion = {
            id: `q-${Date.now()}`,
            title,
            body,
            category,
            college_id: userCollegeId || 'c1000000-0000-0000-0000-000000000001',
            author_id: req.user?.id || 'usr-student-1',
            author_name: req.user?.email || 'Verified Student',
            status: 'open',
            created_at: new Date().toISOString(),
            answers: []
        };
        seniorService_1.mockQuestions.unshift(newQuestion);
        res.status(201).json({
            success: true,
            message: 'Question posted to verified seniors of your college!',
            data: newQuestion
        });
    }
    catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};
exports.createQuestion = createQuestion;
const postAnswer = async (req, res) => {
    try {
        const { question_id, body } = req.body;
        const question = seniorService_1.mockQuestions.find(q => q.id === question_id);
        if (!question) {
            return res.status(404).json({ success: false, error: 'Question not found' });
        }
        const newAnswer = {
            id: `ans-${Date.now()}`,
            question_id,
            author_id: req.user?.id || 'usr-senior-1',
            author_name: 'Verified Senior',
            body,
            helpful_count: 0,
            created_at: new Date().toISOString()
        };
        question.answers.push(newAnswer);
        question.status = 'answered';
        res.status(201).json({
            success: true,
            message: 'Answer posted! You earned +30 contribution points.',
            points_earned: 30,
            data: newAnswer
        });
    }
    catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};
exports.postAnswer = postAnswer;
