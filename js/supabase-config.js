// ==============================================================================
// SUPABASE CONFIGURATION - CENTRALISÉE
// ==============================================================================
// Lit la configuration définie dans /config.js (window.DCM_CONFIG)
window.SUPABASE_CONFIG = window.SUPABASE_CONFIG || {
    url: (window.DCM_CONFIG && window.DCM_CONFIG.supabaseUrl) || 'https://wnwerjuqtrduqkgwdjrg.supabase.co',
    anonKey: (window.DCM_CONFIG && window.DCM_CONFIG.supabaseKey) || ''
};
