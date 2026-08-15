import { Response } from 'express';
import { AuthenticatedRequest } from '../middleware/auth';
import { searchResourcesService, createResourceService, mockResources } from '../services/resourceService';

export const getResources = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { query, college_id, branch_id, semester, resource_type } = req.query;
    
    const resources = await searchResourcesService({
      query: query as string,
      college_id: college_id as string,
      branch_id: branch_id as string,
      semester: semester ? Number(semester) : undefined,
      resource_type: resource_type as string,
      user_college_id: req.user?.college_id
    });

    res.json({ success: true, count: resources.length, data: resources });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};

export const getResourceById = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const resource = mockResources.find(r => r.id === req.params.id);
    if (!resource) {
      return res.status(404).json({ success: false, error: 'Resource not found' });
    }
    
    // Check college restriction
    if (resource.visibility === 'COLLEGE_ONLY' && resource.college_id !== req.user?.college_id) {
      return res.status(403).json({
        success: false,
        error: 'Access Restricted: This resource is restricted to verified members of that college.'
      });
    }

    resource.view_count += 1;
    res.json({ success: true, data: resource });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};

export const createResource = async (req: AuthenticatedRequest, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({ success: false, error: 'Authentication required to upload' });
    }

    const newResource = await createResourceService(req.body, req.user.id);
    res.status(201).json({
      success: true,
      message: 'Resource uploaded successfully! You earned +50 contribution points.',
      points_earned: 50,
      data: newResource
    });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};

export const recordDownload = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const resource = mockResources.find(r => r.id === req.params.id);
    if (!resource) {
      return res.status(404).json({ success: false, error: 'Resource not found' });
    }

    resource.download_count += 1;
    res.json({ success: true, download_url: resource.file_url, download_count: resource.download_count });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};
