import { Request, Response } from 'express';
import { getCollegesService, getCollegeByIdService, verifyDomainService } from '../services/collegeService';

export const getColleges = async (req: Request, res: Response) => {
  try {
    const colleges = await getCollegesService();
    res.json({ success: true, data: colleges });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};

export const getCollegeById = async (req: Request, res: Response) => {
  try {
    const college = await getCollegeByIdService(req.params.id);
    if (!college) {
      return res.status(404).json({ success: false, error: 'College not found' });
    }
    res.json({ success: true, data: college });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};

export const verifyCollegeEmail = async (req: Request, res: Response) => {
  try {
    const { email } = req.body;
    if (!email) {
      return res.status(400).json({ success: false, error: 'Email parameter required' });
    }

    const result = await verifyDomainService(email);
    if (!result) {
      return res.json({
        success: true,
        verified: false,
        message: 'Domain not automatically matched to an institutional engineering database. Admin review required.'
      });
    }

    res.json({ success: true, data: result });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};
