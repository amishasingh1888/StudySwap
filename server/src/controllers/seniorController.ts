import { Response } from 'express';
import { AuthenticatedRequest } from '../middleware/auth';
import { getSeniorsByCollegeService, getQuestionsByCollegeService, mockQuestions } from '../services/seniorService';

export const getCollegeSeniors = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const userCollegeId = req.user?.college_id;
    if (!userCollegeId) {
      return res.status(400).json({ success: false, error: 'User is not verified with a specific college' });
    }

    const seniors = await getSeniorsByCollegeService(userCollegeId);
    res.json({
      success: true,
      college_restricted: true,
      college_id: userCollegeId,
      data: seniors
    });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};

export const getCollegeQuestions = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const userCollegeId = req.user?.college_id;
    if (!userCollegeId) {
      return res.status(400).json({ success: false, error: 'College verification required' });
    }

    const questions = await getQuestionsByCollegeService(userCollegeId);
    res.json({ success: true, data: questions });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};

export const createQuestion = async (req: AuthenticatedRequest, res: Response) => {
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
      status: 'open' as const,
      created_at: new Date().toISOString(),
      answers: []
    };

    mockQuestions.unshift(newQuestion);

    res.status(201).json({
      success: true,
      message: 'Question posted to verified seniors of your college!',
      data: newQuestion
    });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};

export const postAnswer = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { question_id, body } = req.body;
    const question = mockQuestions.find(q => q.id === question_id);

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
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};
