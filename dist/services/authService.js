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
exports.loginService = exports.signupService = exports.registerCompanyService = void 0;
const supabaseclient_1 = require("../config/supabaseclient");
const registerCompanyService = (email, password, companyData) => __awaiter(void 0, void 0, void 0, function* () {
    console.log('in company service');
    // Step 1: Create Supabase Auth user
    // const { data, error } = await supabase.auth.signUp({ email, password });
    const { data, error } = yield supabaseclient_1.supabaseAuth.auth.signUp({
        email,
        password,
        options: {
            data: {
                role: 'company'
            }
        }
    });
    console.log('Signup result:', { user: data.user, session: data.session });
    if (error || !data.user)
        throw error;
    console.log('advnaced from null check');
    const user = data.user;
    yield supabaseclient_1.supabase.auth.admin.updateUserById(user.id, {
        email_confirm: true
    });
    console.log('ser email as active check');
    // Step 2: Insert into 'profiles' table with role = company
    const { error: profileError } = yield supabaseclient_1.supabase
        .from('profiles')
        .insert([{ user_id: user.id, email, role: 'company' }]);
    if (profileError)
        throw profileError;
    // Step 3: Insert into 'company_profile' with matching user ID
    const { error: companyError, data: companyProfile } = yield supabaseclient_1.supabase
        .from('company_profiles')
        .insert([Object.assign(Object.assign({}, companyData), { id: user.id })])
        .select()
        .single();
    if (companyError)
        throw companyError;
    return {
        user,
        session: data.session,
        companyProfile
    };
});
exports.registerCompanyService = registerCompanyService;
const signupService = (email, password, role) => __awaiter(void 0, void 0, void 0, function* () {
    // 1) Create auth user
    const { data, error } = yield supabaseclient_1.supabaseAuth.auth.signUp({ email, password });
    if (error)
        throw error;
    // 2) Ensure a profile row (use the SERVICE ROLE client to bypass RLS)
    if (data.user) {
        const profileData = {
            user_id: data.user.id,
            email: data.user.email,
            role,
        };
        // No "returning" in v2; pass an array and onConflict key
        const { error: upsertErr } = yield supabaseclient_1.supabaseAdmin
            .from("profiles")
            .upsert([profileData], { onConflict: "user_id" }); // add .select() if you need the row back
        if (upsertErr)
            throw upsertErr;
    }
    // 3) Return what Supabase returned
    return {
        user: data.user,
        session: data.session,
    };
});
exports.signupService = signupService;
// export const loginService = async (credentials: LoginCredentials): Promise<LoginResponse> => {
//   const { email, password } = credentials;
//   const { data, error } = await supabaseAuth.auth.signInWithPassword({
//     email,
//     password,
//   });
//   if (error) throw error;
//   return {
//     user: data.user,
//     session: data.session,
//   };
// };
const loginService = (credentials) => __awaiter(void 0, void 0, void 0, function* () {
    const { email, password } = credentials;
    const { data, error } = yield supabaseclient_1.supabaseAuth.auth.signInWithPassword({
        email,
        password,
    });
    if (error)
        throw error;
    const { user, session } = data;
    if (!user || !session) {
        throw new Error('Invalid login response');
    }
    // Fetch user profile from the `profiles` table
    const { data: profile, error: profileError } = yield supabaseclient_1.supabase
        .from('profiles')
        .select('email, role')
        .eq('user_id', user.id)
        .single();
    if (profileError) {
        throw new Error('Failed to fetch user profile: ' + profileError.message);
    }
    return {
        user: profile, // custom profile, not the raw auth user
        session,
    };
});
exports.loginService = loginService;
