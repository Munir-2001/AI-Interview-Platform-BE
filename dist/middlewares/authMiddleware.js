"use strict";
// import { NextFunction, Request, Response } from 'express';
// import { supabaseAuth } from '../config/supabaseclient';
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
exports.authMiddleware = void 0;
const supabaseclient_1 = require("../config/supabaseclient");
// export const authMiddleware = async (req: Request, res: Response, next: NextFunction) => {
//   try {
//     const authHeader = req.headers.authorization;
//     if (!authHeader || !authHeader.startsWith('Bearer ')) {
//       return res.status(401).json({ message: 'Authorization header missing or invalid' });
//     }
//     const token = authHeader.replace('Bearer ', '').trim();
//     const { data, error } = await supabaseAuth.auth.getUser(token);
//     if (error || !data?.user) {
//       return res.status(401).json({ message: 'Invalid or expired token' });
//     }
//     const userId = data.user.id;
//     const { data: profile, error: profileError } = await supabase
//       .from('profiles')
//       .select('role')
//       .eq('user_id', userId)
//       .single();
//     if (profileError) {
//       return res.status(401).json({ message: 'User role not found' });
//     }
//     req.user = {
//       ...data.user,
//       role: profile.role,
//     };
//     next();
//   } catch (err: any) {
//     return res.status(401).json({ message: 'Authentication failed' });
//   }
// };
const authMiddleware = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({ message: 'Authorization header missing or invalid' });
        }
        const token = authHeader.replace('Bearer ', '').trim();
        const { data, error } = yield supabaseclient_1.supabaseAuth.auth.getUser(token);
        if (error || !(data === null || data === void 0 ? void 0 : data.user)) {
            return res.status(401).json({ message: 'Invalid or expired token' });
        }
        const userId = data.user.id;
        const { data: profile, error: profileError } = yield supabaseclient_1.supabase
            .from('profiles')
            .select('role')
            .eq('user_id', userId)
            .single();
        if (profileError || !profile) {
            console.warn('[AuthMiddleware] No profile found for user:', userId);
            return res.status(401).json({ message: 'User role not found' });
        }
        req.user = Object.assign(Object.assign({}, data.user), { role: profile.role });
        next();
    }
    catch (err) {
        return res.status(401).json({ message: 'Authentication failed' });
    }
});
exports.authMiddleware = authMiddleware;
