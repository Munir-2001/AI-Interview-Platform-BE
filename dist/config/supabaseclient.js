"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.supabaseAdmin = exports.supabaseAuth = exports.supabase = void 0;
const supabase_js_1 = require("@supabase/supabase-js");
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const supabaseAnonKey = process.env.SUPABASE_ANON_KEY;
// Validate environment variables
if (!supabaseUrl) {
    throw new Error('SUPABASE_URL is required');
}
if (!supabaseServiceKey) {
    throw new Error('SUPABASE_SERVICE_ROLE_KEY is required');
}
if (!supabaseAnonKey) {
    throw new Error('SUPABASE_ANON_KEY is required');
}
// Service role client for admin operations (bypasses RLS)
exports.supabase = (0, supabase_js_1.createClient)(supabaseUrl, supabaseServiceKey);
// Anon client for auth operations
exports.supabaseAuth = (0, supabase_js_1.createClient)(supabaseUrl, supabaseAnonKey);
exports.supabaseAdmin = (0, supabase_js_1.createClient)(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY, // Must be the secret key
{ auth: { autoRefreshToken: false, persistSession: false } });
