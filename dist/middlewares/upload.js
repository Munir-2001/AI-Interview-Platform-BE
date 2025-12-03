"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.upload = exports.uploadPhoto = void 0;
const multer_1 = __importDefault(require("multer"));
const path_1 = __importDefault(require("path"));
const storage = multer_1.default.memoryStorage(); // Store in memory for Supabase upload
const fileFilter = (req, file, cb) => {
    const ext = path_1.default.extname(file.originalname).toLowerCase();
    if (ext !== '.pdf') {
        return cb(new Error('Only PDFs are allowed'));
    }
    cb(null, true);
};
const ALLOWED_IMAGE_TYPES = new Set(['image/jpeg', 'image/jpg', 'image/png', 'image/webp']);
const imageFilter = (req, file, cb) => {
    if (ALLOWED_IMAGE_TYPES.has(file.mimetype))
        return cb(null, true);
    return cb(new Error('Only JPEG, PNG, or WEBP images are allowed'));
};
exports.uploadPhoto = (0, multer_1.default)({
    storage, // <- same memory storage
    limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
    fileFilter: imageFilter,
});
exports.upload = (0, multer_1.default)({ storage, fileFilter });
