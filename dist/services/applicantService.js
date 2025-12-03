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
exports.deleteApplicantProfile = exports.updateApplicantProfile = exports.getApplicantProfile = exports.uploadApplicantResume = exports.createApplicantProfile = void 0;
const supabaseclient_1 = require("../config/supabaseclient");
const createApplicantProfile = (userId, email, profile) => __awaiter(void 0, void 0, void 0, function* () {
    const { data, error } = yield supabaseclient_1.supabase
        .from('applicant_profiles') // ✅ changed from 'profiles'
        .insert([Object.assign({ id: userId, email }, profile)])
        .select();
    if (error)
        throw error;
    if (!data || data.length === 0) {
        throw new Error('Insert failed, no data returned');
    }
    return data[0];
});
exports.createApplicantProfile = createApplicantProfile;
const uploadApplicantResume = (_a) => __awaiter(void 0, [_a], void 0, function* ({ userId, // kept for signature consistency (unused here)
profileId, // kept for signature consistency (unused here)
resumeFile, firstName, lastName, }) {
    if (!(resumeFile === null || resumeFile === void 0 ? void 0 : resumeFile.buffer))
        throw new Error("No file buffer found for resume upload");
    if (resumeFile.mimetype !== "application/pdf")
        throw new Error("Only PDF resumes are allowed");
    const MAX_BYTES = 10 * 1024 * 1024; // 10MB
    if (resumeFile.size > MAX_BYTES)
        throw new Error("Resume exceeds 10MB limit");
    const sanitize = (s) => (s || "")
        .replace(/[^a-zA-Z0-9]+/g, "-")
        .replace(/-+/g, "-")
        .replace(/^-|-$/g, "") || "user";
    const sf = sanitize(firstName);
    const sl = sanitize(lastName);
    const pad = (n) => n.toString().padStart(2, "0");
    const now = new Date();
    const ts = `${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}-${pad(now.getHours())}${pad(now.getMinutes())}${pad(now.getSeconds())}`;
    const rand = Math.random().toString(36).slice(-6);
    // Keep your bucket 'resumes' and folder 'resumes/'
    const newFileName = `${sf}-${sl}-${ts}-${rand}.pdf`;
    const filePath = `resumes/${newFileName}`;
    const { error: uploadError } = yield supabaseclient_1.supabase.storage
        .from("resumes")
        .upload(filePath, resumeFile.buffer, {
        contentType: "application/pdf",
        upsert: true, // fine even though we remove old before
    });
    if (uploadError) {
        console.error("Resume upload failed:", uploadError.message);
        throw new Error("Failed to upload resume");
    }
    const { data: publicUrlData } = supabaseclient_1.supabase.storage
        .from("resumes")
        .getPublicUrl(filePath);
    if (!(publicUrlData === null || publicUrlData === void 0 ? void 0 : publicUrlData.publicUrl)) {
        throw new Error("Failed to generate resume public URL");
    }
    return publicUrlData.publicUrl;
});
exports.uploadApplicantResume = uploadApplicantResume;
const getApplicantProfile = (userId) => __awaiter(void 0, void 0, void 0, function* () {
    const { data, error } = yield supabaseclient_1.supabase
        .from('applicant_profiles')
        .select('*')
        .eq('id', userId)
        .single();
    if (error)
        throw error;
    return data;
});
exports.getApplicantProfile = getApplicantProfile;
const updateApplicantProfile = (profileId, updates) => __awaiter(void 0, void 0, void 0, function* () {
    const { data, error } = yield supabaseclient_1.supabase
        .from('applicant_profiles')
        .update(updates)
        .eq('id', profileId)
        .select()
        .single();
    if (error)
        throw error;
    return data;
});
exports.updateApplicantProfile = updateApplicantProfile;
const deleteApplicantProfile = (userId) => __awaiter(void 0, void 0, void 0, function* () {
    const { error } = yield supabaseclient_1.supabase
        .from('applicant_profiles')
        .delete()
        .eq('id', userId);
    yield supabaseclient_1.supabase
        .from('profiles')
        .delete()
        .eq('id', userId);
    if (error)
        throw error;
    return { message: 'Profile deleted successfully' };
});
exports.deleteApplicantProfile = deleteApplicantProfile;
