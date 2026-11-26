const DCM_REPORT_ACCESS = (() => {
    const SUPABASE_URL  = (window.DCM_CONFIG && window.DCM_CONFIG.supabaseUrl) || (window.SUPABASE_CONFIG && window.SUPABASE_CONFIG.url) || 'https://wnwerjuqtrduqkgwdjrg.supabase.co';
    const SUPABASE_ANON = (window.DCM_CONFIG && window.DCM_CONFIG.supabaseKey) || (window.SUPABASE_CONFIG && window.SUPABASE_CONFIG.anonKey) || '';
    const FULL_ACCESS  = new Set(['professional','enterprise','institutional']);
    const EXPORT_TIERS = new Set(['enterprise','institutional']);
    function _cachedTier() {
        try { const p=JSON.parse(localStorage.getItem('dcm_user_profile')||'{}'); return p.subscription_tier||null; } catch(_){return null;}
    }
    async function checkAccess() {
        let tier='guest', user=null;
        try {
            let sb=null;
            if(window.supabase&&typeof window.supabase.auth==='object') sb=window.supabase;
            else if(window.supabase&&window.supabase.createClient) sb=window.supabase.createClient(SUPABASE_URL,SUPABASE_ANON);
            if(sb){ const {data}=await sb.auth.getUser(); if(data&&data.user){ user=data.user; tier=(data.user.user_metadata||{}).subscription_tier||_cachedTier()||'free'; } else { tier=_cachedTier()||'guest'; } }
            else { tier=_cachedTier()||'guest'; }
        } catch(e){ tier=_cachedTier()||'guest'; }
        return { tier, granted:FULL_ACCESS.has(tier), canExport:EXPORT_TIERS.has(tier), user };
    }
    return { checkAccess };
})();
