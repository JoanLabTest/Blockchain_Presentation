import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm'

// The anon key lives in /config.js (window.DCM_CONFIG), a classic deferred script.
// Module scripts placed earlier in the page can run before it, so when the key
// is missing, wait briefly (up to 5 s, or until the page has fully loaded).
function readConfig() {
    return {
        url: window.DCM_CONFIG?.supabaseUrl || window.SUPABASE_CONFIG?.url || 'https://wnwerjuqtrduqkgwdjrg.supabase.co',
        key: window.DCM_CONFIG?.supabaseKey || window.SUPABASE_CONFIG?.anonKey || ''
    };
}

let cfg = readConfig();
if (!cfg.key) {
    const deadline = Date.now() + 5000;
    while (!cfg.key && Date.now() < deadline) {
        await new Promise(resolve => setTimeout(resolve, 25));
        cfg = readConfig();
        if (!cfg.key && document.readyState === 'complete') break;
    }
}

if (!cfg.key) {
    console.warn('[DCM] Supabase key not found: load /config.js before using the Supabase client.');
}

export const supabase = cfg.key ? createClient(cfg.url, cfg.key) : null;

// Expose globally so non-module scripts can access window.supabase
if (supabase) {
    window.supabase = supabase;
}
