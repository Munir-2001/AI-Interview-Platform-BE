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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.evaluateInterview = exports.generateQuestions = void 0;
const axios_1 = __importDefault(require("axios"));
const GROQ_API_KEY = process.env.GROQ_API_KEY;
const generateQuestions = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    var _a, _b, _c, _d, _e;
    try {
        const { resumeText, jobDescription } = req.body;
        if (!resumeText || !jobDescription) {
            return res.status(400).json({
                success: false,
                message: "Resume text and job description are required",
            });
        }
        if (!resumeText.trim() || !jobDescription.trim()) {
            return res.status(400).json({
                success: false,
                message: "Resume text and job description cannot be empty",
            });
        }
        const prompt = `You are an AI interviewer.Using the following resume and job description, generate exactly 5 interview questions that assess technical and behavioral fit(but easy short questions).Resume:${resumeText}Job Description:${jobDescription}Return only the 5 questions in a numbered list from 1 to 5. Do NOT include any introduction, explanation, or summary.Only output the numbered questions. No heading, no conclusion, no other text.`;
        const response = yield axios_1.default.post("https://api.groq.com/openai/v1/chat/completions", {
            model: "llama-3.1-8b-instant",
            messages: [
                {
                    role: "system",
                    content: "You are an HR assistant helping evaluate candidates.",
                },
                {
                    role: "user",
                    content: prompt,
                },
            ],
            temperature: 0.7,
        }, {
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${GROQ_API_KEY}`,
            },
        });
        const content = (_c = (_b = (_a = response.data.choices[0]) === null || _a === void 0 ? void 0 : _a.message) === null || _b === void 0 ? void 0 : _b.content) !== null && _c !== void 0 ? _c : "";
        const extracted = content
            .split(/\n(?=\d+\.)/)
            .map((line) => line.trim())
            .filter(Boolean);
        res.json({
            success: true,
            questions: extracted,
        });
    }
    catch (error) {
        console.error("❌ Error generating questions:", ((_d = error.response) === null || _d === void 0 ? void 0 : _d.data) || error.message);
        res.status(500).json({
            success: false,
            message: "Failed to generate questions. Please try again.",
            error: ((_e = error.response) === null || _e === void 0 ? void 0 : _e.data) || error.message,
        });
    }
});
exports.generateQuestions = generateQuestions;
const evaluateInterview = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    var _a, _b, _c, _d;
    try {
        const { questions, answers } = req.body;
        if (!questions || !answers) {
            return res.status(400).json({
                success: false,
                message: "Questions and answers are required",
            });
        }
        if (!Array.isArray(questions) || !Array.isArray(answers)) {
            return res.status(400).json({
                success: false,
                message: "Questions and answers must be arrays",
            });
        }
        const QnA = questions
            .map((q, i) => `Q: ${q}\nA: ${answers[i] || "(no answer)"}`)
            .join("\n\n");
        const prompt = `Evaluate this candidate based on their answers to the interview questions below. Hey if there are few grammatical mistakes ignore them and assume the correct words yourself and also keep a light hand Provide only:1. A score out of 100 2. A brief summary of their overall performance.${QnA}`;
        const response = yield axios_1.default.post("https://api.groq.com/openai/v1/chat/completions", {
            model: "llama-3.1-8b-instant",
            messages: [
                {
                    role: "system",
                    content: "You are an expert interviewer.",
                },
                {
                    role: "user",
                    content: prompt,
                },
            ],
        }, {
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${GROQ_API_KEY}`,
            },
        });
        const evaluation = (_b = (_a = response.data.choices[0]) === null || _a === void 0 ? void 0 : _a.message) === null || _b === void 0 ? void 0 : _b.content;
        res.json({
            success: true,
            evaluation: evaluation,
        });
    }
    catch (error) {
        console.error("❌ Evaluation Error:", ((_c = error.response) === null || _c === void 0 ? void 0 : _c.data) || error.message);
        res.status(500).json({
            success: false,
            message: "Failed to evaluate interview. Please try again.",
            error: ((_d = error.response) === null || _d === void 0 ? void 0 : _d.data) || error.message,
        });
    }
});
exports.evaluateInterview = evaluateInterview;
