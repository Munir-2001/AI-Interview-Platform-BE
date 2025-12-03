"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const companyController_1 = require("../controllers/companyController");
// import { authMiddleware } from '../middlewares/authMiddleware';
const authMiddleware_1 = require("../middlewares/authMiddleware");
const router = express_1.default.Router();
// All endpoints require company auth
router.use(authMiddleware_1.authMiddleware);
// Company creates a job
router.post('/jobs', companyController_1.createJobHandler);
// Company views all their jobs
router.get('/jobs', companyController_1.listOwnJobsHandler);
// Company views single job
router.get('/jobs/:id', companyController_1.getOwnJobByIdHandler);
// Company updates a job
router.put('/jobs/:id', companyController_1.updateJobHandler);
// Company deletes a job
router.delete('/jobs/:id', companyController_1.deleteJobHandler);
exports.default = router;
