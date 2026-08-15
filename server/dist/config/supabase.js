"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.isSupabaseConfigured = exports.supabase = void 0;
const supabase_js_1 = require("@supabase/supabase-js");
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const SUPABASE_URL = process.env.SUPABASE_URL || 'https://placeholder.supabase.co';
const SUPABASE_ANON_KEY = process.env.SUPABASE_ANON_KEY || 'placeholder-anon-key';
exports.supabase = (0, supabase_js_1.createClient)(SUPABASE_URL, SUPABASE_ANON_KEY);
// Helper to check if live Supabase is configured
const isSupabaseConfigured = () => {
    return (process.env.SUPABASE_URL &&
        process.env.SUPABASE_URL !== 'https://placeholder.supabase.co' &&
        process.env.SUPABASE_ANON_KEY &&
        process.env.SUPABASE_ANON_KEY !== 'placeholder-anon-key');
};
exports.isSupabaseConfigured = isSupabaseConfigured;
