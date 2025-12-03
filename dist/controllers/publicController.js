"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.filterJobsHandler = exports.searchJobsHandler = exports.getJobByIdHandler = exports.getAllJobsHandler = void 0;
const publicJobService_1 = require("../services/publicJobService");
/**
 * @swagger
 * /api/jobs:
 *   get:
 *     summary: Get all jobs (public)
 *     tags: [Public Jobs]
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *         description: Page number for pagination (10 jobs per page)
 *     responses:
 *       200:
 *         description: List of jobs
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: string
 *                     example: "uuid-string"
 *                   title:
 *                     type: string
 *                     example: "Software Engineer"
 *                   description:
 *                     type: string
 *                     example: "Responsible for backend development"
 *                   location:
 *                     type: string
 *                     example: "New York"
 *                   industry:
 *                     type: string
 *                     example: "Technology"
 *       500:
 *         description: Server error
 */
// GET /api/jobs - paginated
const getAllJobsHandler = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const page = parseInt(req.query.page) || 1;
    const limit = 10;
    try {
        const jobs = yield (0, publicJobService_1.getAllJobs)(page, limit);
        res.json(jobs);
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
});
exports.getAllJobsHandler = getAllJobsHandler;
/**
 * @swagger
 * /api/jobs/{id}:
 *   get:
 *     summary: Get a job by ID (public)
 *     tags: [Public Jobs]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: UUID of the job
 *     responses:
 *       200:
 *         description: Job data
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 id:
 *                   type: string
 *                   example: "uuid-string"
 *                 title:
 *                   type: string
 *                   example: "Software Engineer"
 *                 description:
 *                   type: string
 *                   example: "Backend API work"
 *       404:
 *         description: Job not found
 *       500:
 *         description: Server error
 */
// GET /api/jobs/:id - single job by ID
const getJobByIdHandler = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const job = yield (0, publicJobService_1.getJobById)(req.params.id);
        if (!job)
            return res.status(404).json({ message: 'Job not found' });
        res.json(job);
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
});
exports.getJobByIdHandler = getJobByIdHandler;
/**
 * @swagger
 * /api/jobs/search:
 *   get:
 *     summary: Search jobs by title (public)
 *     tags: [Public Jobs]
 *     parameters:
 *       - in: query
 *         name: title
 *         required: true
 *         schema:
 *           type: string
 *         description: Job title to search for
 *     responses:
 *       200:
 *         description: Matching job list
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: string
 *                   title:
 *                     type: string
 *                   description:
 *                     type: string
 *       400:
 *         description: Title query is required
 *       500:
 *         description: Server error
 */
// GET /api/jobs/search?title=
const searchJobsHandler = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const title = req.query.title;
    if (!title)
        return res.status(400).json({ message: 'Title query required' });
    try {
        const jobs = yield (0, publicJobService_1.searchJobsByTitle)(title);
        res.json(jobs);
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
});
exports.searchJobsHandler = searchJobsHandler;
/**
 * @swagger
 * /api/jobs/filter:
 *   get:
 *     summary: Filter jobs by location, industry, and job type (public)
 *     tags: [Public Jobs]
 *     parameters:
 *       - in: query
 *         name: location
 *         schema:
 *           type: string
 *         description: Location to filter
 *       - in: query
 *         name: industry
 *         schema:
 *           type: string
 *         description: Industry to filter
 *       - in: query
 *         name: urgent
 *         schema:
 *           type: boolean
 *         description: Filter urgent jobs only
 *       - in: query
 *         name: featured
 *         schema:
 *           type: boolean
 *         description: Filter featured jobs only
 *       - in: query
 *         name: remote
 *         schema:
 *           type: boolean
 *         description: Filter remote jobs only
 *     responses:
 *       200:
 *         description: Filtered jobs list
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *       500:
 *         description: Server error
 */
// GET /api/jobs/filter?location=&industry=&urgent=&featured=&remote=
const filterJobsHandler = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const filters = {
        location: req.query.location,
        industry: req.query.industry,
        urgent: req.query.urgent === 'true',
        featured: req.query.featured === 'true',
        remote: req.query.remote === 'true',
    };
    try {
        const jobs = yield (0, publicJobService_1.filterJobs)(filters);
        res.json(jobs);
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
});
exports.filterJobsHandler = filterJobsHandler;
