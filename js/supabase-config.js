// ==============================================================================
// SUPABASE CONFIGURATION - CENTRALISÉE
// ==============================================================================
// Lit la configuration définie dans /config.js (window.DCM_CONFIG).
// Getters : la valeur est lue au moment de l'usage, même si ce fichier
// s'exécute avant config.js (chargé en defer).
window.SUPABASE_CONFIG = window.SUPABASE_CONFIG || {
    get url() {
        return (window.DCM_CONFIG && window.DCM_CONFIG.supabaseUrl) || 'https://wnwerjuqtrduqkgwdjrg.supabase.co';
    },
    get anonKey() {
        return (window.DCM_CONFIG && window.DCM_CONFIG.supabaseKey) || '';
    }
};
