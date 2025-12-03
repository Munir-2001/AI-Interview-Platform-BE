"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const applicantController_1 = require("../controllers/applicantController");
const authMiddleware_1 = require("../middlewares/authMiddleware");
const upload_1 = require("../middlewares/upload");
const router = express_1.default.Router();
router.post('/profile', authMiddleware_1.authMiddleware, upload_1.upload.single('resume'), 
// createApplicantProfileHandler
applicantController_1.createApplicantProfileJson);
router.post('/profile/upload', authMiddleware_1.authMiddleware, upload_1.upload.single('resume'), applicantController_1.submitApplicantProfile);
// router.post('/profile', authMiddleware, createApplicantProfileHandler);
router.get('/profile', authMiddleware_1.authMiddleware, applicantController_1.readApplicantProfile);
router.put('/profile', authMiddleware_1.authMiddleware, applicantController_1.updateApplicantProfileHandler);
router.delete('/profile', authMiddleware_1.authMiddleware, applicantController_1.deleteApplicantProfileHandler);
router.post('/profile/photo', authMiddleware_1.authMiddleware, upload_1.uploadPhoto.single('photo'), applicantController_1.submitApplicantPhoto);
router.post("/profile/ensure", authMiddleware_1.authMiddleware, applicantController_1.ensureApplicantProfile);
router.post("/profile/change-password", authMiddleware_1.authMiddleware, applicantController_1.changePassword);
exports.default = router;
