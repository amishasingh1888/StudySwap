import { Response } from 'express';
import { AuthenticatedRequest } from '../middleware/auth';
import { getPendingVerificationsService, updateVerificationStatusService } from '../services/adminService';

export const getPendingVerifications = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { status } = req.query;
    const records = await getPendingVerificationsService(status as string);

    res.json({
      success: true,
      count: records.length,
      data: records
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to fetch verification list'
    });
  }
};

export const updateVerificationStatus = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { userId } = req.params;
    const { verification_status, rejection_reason } = req.body;

    if (!verification_status || !['approved', 'rejected', 'pending'].includes(verification_status)) {
      return res.status(400).json({
        success: false,
        error: "Valid verification_status ('approved', 'rejected', or 'pending') is required."
      });
    }

    const updated = await updateVerificationStatusService(userId, verification_status, rejection_reason);

    res.json({
      success: true,
      message: `User verification updated to '${verification_status}' successfully.`,
      data: updated
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to update verification status'
    });
  }
};
