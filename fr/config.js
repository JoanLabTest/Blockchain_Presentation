// ==============================================================================
// CONFIGURATION CENTRALE (FR) - ALIAS VERS /config.js
// ==============================================================================
// La configuration centrale unique de l'application est maintenue dans /config.js à la racine.
// Ce fichier est conservé comme alias pour la rétrocompatibilité des chemins relatifs.

if (typeof window !== 'undefined') {
    if (window.DCM_CONFIG) {
        window.SUPABASE_CONFIG = window.SUPABASE_CONFIG || {
            url: window.DCM_CONFIG.supabaseUrl,
            anonKey: window.DCM_CONFIG.supabaseKey
        };
    } else {
        console.warn("[DCM_CONFIG] fr/config.js: window.DCM_CONFIG est introuvable. Veillez à inclure ../config.js.");
    }
}
