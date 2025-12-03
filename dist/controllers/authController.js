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
exports.login = exports.signupUser = exports.registerCompany = void 0;
const authService_1 = require("../services/authService");
const getURL_1 = require("../utils/getURL");
/**
 * @swagger
 * /api/auth/register:
 *   post:
 *     summary: Register a new company account
 *     tags: [Auth]
 *     description: Creates a new Supabase auth user, saves the company profile, and returns the access token.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *               - company_name
 *             properties:
 *               email:
 *                 type: string
 *                 format: email
 *                 example: company@example.com
 *               password:
 *                 type: string
 *                 example: SecurePass123
 *               company_name:
 *                 type: string
 *                 example: Acme Inc.
 *               industry:
 *                 type: string
 *                 example: Software
 *               company_size:
 *                 type: string
 *                 example: 51-200
 *               website:
 *                 type: string
 *                 example: https://www.acme.com
 *               description:
 *                 type: string
 *                 example: We build scalable tech solutions.
 *               contact_person:
 *                 type: string
 *                 example: Jane Doe
 *               phone:
 *                 type: string
 *                 example: "+1-800-123-4567"
 *               address:
 *                 type: string
 *                 example: 123 Acme St, San Francisco, CA
 *     responses:
 *       201:
 *         description: Company registered successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                 user_id:
 *                   type: string
 *                 email:
 *                   type: string
 *                 access_token:
 *                   type: string
 *                 companyProfile:
 *                   type: object
 *       400:
 *         description: Missing or invalid input
 */
const registerCompany = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { email, password, company_name, industry, company_size, website, description, contact_person, phone, address } = req.body;
    if (!email || !password || !company_name) {
        return res.status(400).json({ message: 'Missing required fields' });
    }
    try {
        const { user, session, companyProfile } = yield (0, authService_1.registerCompanyService)(email, password, {
            company_name,
            industry,
            company_size,
            website,
            description,
            contact_person,
            phone,
            address
        });
        res.status(201).json({
            message: 'Company registered successfully',
            user_id: user.id,
            email: user.email,
            access_token: session === null || session === void 0 ? void 0 : session.access_token,
            companyProfile
        });
    }
    catch (error) {
        res.status(400).json({ message: error.message || 'Company registration failed' });
    }
});
exports.registerCompany = registerCompany;
/**
 * @swagger
 * /api/auth/signup:
 *   post:
 *     summary: Sign up a new user with a specific role
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *               - role
 *             properties:
 *               email:
 *                 type: string
 *                 format: email
 *                 example: user@example.com
 *               password:
 *                 type: string
 *                 example: strongpassword123
 *               role:
 *                 type: string
 *                 enum: [applicant, recruiter, admin]
 *                 example: applicant
 *     responses:
 *       201:
 *         description: User signed up successfully or pending email verification
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Signup successful. Please check your email to verify your account.
 *                 email:
 *                   type: string
 *                   example: user@example.com
 *                 requires_email_verification:
 *                   type: boolean
 *                   example: true
 *                 user:
 *                   type: object
 *                   description: Supabase user object
 *                 session:
 *                   type: object
 *                   description: Supabase session object
 *       400:
 *         description: Invalid request or signup failed
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Email, password, and role are required.
 */
const signupUser = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    const { email, password, role } = req.body;
    if (!email || !password || !role) {
        return res.status(400).json({ message: 'Email, password, and role are required.' });
    }
    try {
        const result = yield (0, authService_1.signupService)(email, password, role);
        if (!result.session) {
            return res.status(201).json({
                message: 'Signup successful.',
                email: (_a = result.user) === null || _a === void 0 ? void 0 : _a.email,
                requires_email_verification: true
            });
        }
        res.status(201).json({
            message: 'User signed up successfully',
            user: result.user,
            session: result.session
        });
    }
    catch (error) {
        res.status(400).json({ message: error.message || 'Signup failed' });
    }
});
exports.signupUser = signupUser;
/**
 * @swagger
 * /api/auth/login:
 *   post:
 *     summary: Log in an existing user
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [email, password]
 *             properties:
 *               email:
 *                 type: string
 *                 format: email
 *               password:
 *                 type: string
 *     responses:
 *       200:
 *         description: Login successful
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                 access_token:
 *                   type: string
 *                 refresh_token:
 *                   type: string
 *                 user:
 *                   type: object
 *       401:
 *         description: Invalid email or password
 */
const login = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { email, password } = req.body;
    if (!email || !password) {
        return res.status(400).json({ message: 'Email and password are required.' });
    }
    try {
        const credentials = { email, password };
        const loginResult = yield (0, authService_1.loginService)(credentials);
        const { user, session } = loginResult;
        if (!(session === null || session === void 0 ? void 0 : session.access_token)) {
            return res.status(500).json({ message: 'No token returned from Supabase.' });
        }
        var loginrole = loginResult.user.role;
        let redirecturl = (0, getURL_1.getOriginUrl)();
        if (loginrole == 'applicant') {
            redirecturl += '/jobs';
        }
        else {
            redirecturl += '/companydashboard';
        }
        // Optionally: redirect URL (return instead of redirect directly)
        res.status(200).json({
            message: 'Login successful',
            access_token: session.access_token,
            refresh_token: session.refresh_token,
            user,
            redirect: `${redirecturl}`
        });
        console.log(user);
    }
    catch (error) {
        console.error('Login error:', error);
        res.status(401).json({ message: error.message || 'Login failed' });
    }
});
exports.login = login;
