"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const publicController_1 = require("../controllers/publicController");
const router = express_1.default.Router();
// Specific routes first
router.get('/search', publicController_1.searchJobsHandler); // /api/public/search?title=
router.get('/filter', publicController_1.filterJobsHandler); // /api/public/filter?...
// General route for all jobs
router.get('/', publicController_1.getAllJobsHandler);
// Dynamic route for job by ID must come LAST
router.get('/:id', publicController_1.getJobByIdHandler);
exports.default = router;
