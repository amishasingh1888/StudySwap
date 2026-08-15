"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.verifyCollegeEmail = exports.getCollegeById = exports.getColleges = void 0;
const collegeService_1 = require("../services/collegeService");
const getColleges = async (req, res) => {
    try {
        const colleges = await (0, collegeService_1.getCollegesService)();
        res.json({ success: true, data: colleges });
    }
    catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};
exports.getColleges = getColleges;
const getCollegeById = async (req, res) => {
    try {
        const college = await (0, collegeService_1.getCollegeByIdService)(req.params.id);
        if (!college) {
            return res.status(404).json({ success: false, error: 'College not found' });
        }
        res.json({ success: true, data: college });
    }
    catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};
exports.getCollegeById = getCollegeById;
const verifyCollegeEmail = async (req, res) => {
    try {
        const { email } = req.body;
        if (!email) {
            return res.status(400).json({ success: false, error: 'Email parameter required' });
        }
        const result = await (0, collegeService_1.verifyDomainService)(email);
        if (!result) {
            return res.json({
                success: true,
                verified: false,
                message: 'Domain not automatically matched to an institutional engineering database. Admin review required.'
            });
        }
        res.json({ success: true, data: result });
    }
    catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};
exports.verifyCollegeEmail = verifyCollegeEmail;
