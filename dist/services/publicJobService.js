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
exports.filterJobs = exports.searchJobsByTitle = exports.getJobById = exports.getAllJobs = void 0;
const supabaseclient_1 = require("../config/supabaseclient");
// Paginated jobs
const getAllJobs = (page, limit) => __awaiter(void 0, void 0, void 0, function* () {
    const from = (page - 1) * limit;
    const to = from + limit - 1;
    const { data, error } = yield supabaseclient_1.supabase
        .from('jobs')
        .select('*')
        .order('created_at', { ascending: false })
        .range(from, to);
    if (error)
        throw error;
    return data || [];
});
exports.getAllJobs = getAllJobs;
// Single job by ID
const getJobById = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const { data, error } = yield supabaseclient_1.supabase
        .from('jobs')
        .select('*')
        .eq('id', id)
        .single();
    if (error)
        throw error;
    return data;
});
exports.getJobById = getJobById;
// Search jobs by title
const searchJobsByTitle = (title) => __awaiter(void 0, void 0, void 0, function* () {
    const { data, error } = yield supabaseclient_1.supabase
        .from('jobs')
        .select('*')
        .ilike('title', `%${title}%`)
        .order('created_at', { ascending: false });
    if (error)
        throw error;
    return data || [];
});
exports.searchJobsByTitle = searchJobsByTitle;
// Filter jobs
const filterJobs = (filters) => __awaiter(void 0, void 0, void 0, function* () {
    let query = supabaseclient_1.supabase.from('jobs').select('*');
    if (filters.location)
        query = query.eq('location', filters.location);
    if (filters.industry)
        query = query.eq('industry', filters.industry);
    if (filters.urgent)
        query = query.eq('is_urgent', true);
    if (filters.featured)
        query = query.eq('is_featured', true);
    if (filters.remote)
        query = query.eq('is_remote', true);
    query = query.order('created_at', { ascending: false });
    const { data, error } = yield query;
    if (error)
        throw error;
    return data || [];
});
exports.filterJobs = filterJobs;
