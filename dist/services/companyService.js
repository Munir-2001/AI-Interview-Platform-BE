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
exports.deleteJob = exports.updateJob = exports.getJobById = exports.listJobsByCompany = exports.createJob = void 0;
const supabaseclient_1 = require("../config/supabaseclient");
// Create a new job
const createJob = (job) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    const { data, error } = yield supabaseclient_1.supabase
        .from('jobs')
        .insert([Object.assign(Object.assign({}, job), { is_active: (_a = job.is_active) !== null && _a !== void 0 ? _a : true })])
        .select()
        .single();
    if (error)
        throw error;
    return data;
});
exports.createJob = createJob;
// List all jobs created by the company
const listJobsByCompany = (companyId) => __awaiter(void 0, void 0, void 0, function* () {
    const { data, error } = yield supabaseclient_1.supabase
        .from('jobs')
        .select('*')
        .eq('company_id', companyId)
        .order('created_at', { ascending: false });
    if (error)
        throw error;
    return data;
});
exports.listJobsByCompany = listJobsByCompany;
// Get a specific job by ID
const getJobById = (jobId) => __awaiter(void 0, void 0, void 0, function* () {
    const { data, error } = yield supabaseclient_1.supabase
        .from('jobs')
        .select('*')
        .eq('id', jobId)
        .single();
    if (error)
        throw error;
    return data;
});
exports.getJobById = getJobById;
// Update a job (must already belong to company)
const updateJob = (jobId, updates) => __awaiter(void 0, void 0, void 0, function* () {
    const { data, error } = yield supabaseclient_1.supabase
        .from('jobs')
        .update(updates)
        .eq('id', jobId)
        .select()
        .single();
    if (error)
        throw error;
    return data;
});
exports.updateJob = updateJob;
// Delete a job by ID
const deleteJob = (jobId) => __awaiter(void 0, void 0, void 0, function* () {
    const { error } = yield supabaseclient_1.supabase
        .from('jobs')
        .delete()
        .eq('id', jobId);
    if (error)
        throw error;
});
exports.deleteJob = deleteJob;
