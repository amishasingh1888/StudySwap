"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.recordDownload = exports.createResource = exports.getResourceById = exports.getResources = void 0;
const resourceService_1 = require("../services/resourceService");
const getResources = async (req, res) => {
    try {
        const { query, college_id, branch_id, semester, resource_type } = req.query;
        const resources = await (0, resourceService_1.searchResourcesService)({
            query: query,
            college_id: college_id,
            branch_id: branch_id,
            semester: semester ? Number(semester) : undefined,
            resource_type: resource_type,
            user_college_id: req.user?.college_id
        });
        res.json({ success: true, count: resources.length, data: resources });
    }
    catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};
exports.getResources = getResources;
const getResourceById = async (req, res) => {
    try {
        const resource = resourceService_1.mockResources.find(r => r.id === req.params.id);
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
    }
    catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};
exports.getResourceById = getResourceById;
const createResource = async (req, res) => {
    try {
        if (!req.user) {
            return res.status(401).json({ success: false, error: 'Authentication required to upload' });
        }
        const newResource = await (0, resourceService_1.createResourceService)(req.body, req.user.id);
        res.status(201).json({
            success: true,
            message: 'Resource uploaded successfully! You earned +50 contribution points.',
            points_earned: 50,
            data: newResource
        });
    }
    catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};
exports.createResource = createResource;
const recordDownload = async (req, res) => {
    try {
        const resource = resourceService_1.mockResources.find(r => r.id === req.params.id);
        if (!resource) {
            return res.status(404).json({ success: false, error: 'Resource not found' });
        }
        resource.download_count += 1;
        res.json({ success: true, download_url: resource.file_url, download_count: resource.download_count });
    }
    catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};
exports.recordDownload = recordDownload;
