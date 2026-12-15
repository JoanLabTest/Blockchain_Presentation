import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm'

let supabaseUrl = '';
let supabaseKey = '';

// Load config dynamically from DCM_CONFIG or SUPABASE_CONFIG
if (typeof window !== 'undefined') {
    supabaseUrl = window.DCM_CONFIG?.supabaseUrl || window.SUPABASE_CONFIG?.url || 'https://wnwerjuqtrduqkgwdjrg.supabase.co';
    supabaseKey = window.DCM_CONFIG?.supabaseKey || window.SUPABASE_CONFIG?.anonKey || '';
    if (!supabaseKey) {
        console.warn("DCM_CONFIG / SUPABASE_CONFIG is not loaded. Supabase client initialized without key.");
    }
}

export const supabase = createClient(supabaseUrl, supabaseKey)

// ⚡ EXPOSE GLOBALLY so non-module scripts can access window.supabase
if (typeof window !== 'undefined') {
    window.supabase = supabase;
}

// Console log for debug (will remove in prod)
console.log("Supabase Client Initialized 🚀");
