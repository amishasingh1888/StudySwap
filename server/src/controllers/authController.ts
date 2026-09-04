import { Request, Response } from 'express';
import { signupService, SignupInput } from '../services/authService';

export const registerUser = async (req: Request, res: Response) => {
  try {
    const { email, password, full_name, college_id, new_college_name, id_card_base64, id_card_mime_type, id_card_file_name } = req.body;

    if (!email || !full_name) {
      return res.status(400).json({
        success: false,
        error: 'Full Name and valid institutional email are required.'
      });
    }

    if (!college_id && !new_college_name) {
      return res.status(400).json({
        success: false,
        error: 'Please select an enrolled college or specify your institution name.'
      });
    }

    const result = await signupService({
      email,
      password,
      full_name,
      college_id,
      new_college_name,
      id_card_base64,
      id_card_mime_type,
      id_card_file_name
    });

    res.status(201).json({
      success: true,
      message: 'Signup initiated successfully. Your student ID verification is pending admin review.',
      data: result
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to process student signup'
    });
  }
};
