/**
 * DCM Core — Member dashboard (v5)
 * Shared by /en/dashboard.html and /fr/dashboard.html (language from <html lang>).
 *
 * Principles:
 *  - Personal figures come only from the signed-in account (Supabase) or, failing that,
 *    from data saved on this device, and are labelled as such. No mock data.
 *  - Market and regulatory figures come from /data/dashboard-feed.json, built from pages
 *    published on dcmcore.com (scripts/build_dashboard_feed.py), and always show their date
 *    and source.
 */
(function () {
    'use strict';

    const LANG = (document.documentElement.lang || 'en').toLowerCase().startsWith('fr') ? 'fr' : 'en';
    const LOCALE = LANG === 'fr' ? 'fr-FR' : 'en-GB';
    const FEED_URL = '../data/dashboard-feed.json';
    const PASS_MARK = 80;

    // ------------------------------------------------------------------ i18n
    const T = {
        en: {
            title: 'Dashboard', crumbs_home: 'Home', crumbs_ws: 'Workspace', crumbs_page: 'Overview',
            morning: 'Good morning', afternoon: 'Good afternoon', evening: 'Good evening',
            last_visit: 'Last visit', first_visit: 'Welcome to your DCM Core workspace',
            search: 'Search tools, research, deadlines…', export: 'Export', menu: 'Open navigation',
            exp_quiz: 'Assessments (CSV)', exp_sims: 'Simulations (CSV)', exp_cal: 'Regulatory calendar (.ics)', exp_all: 'All my dashboard data (JSON)', exp_print: 'Print / save as PDF',
            report: 'Progress report',
            st_account: 'Signed in as', st_synced: 'Personal data synced with your account', st_local: 'Account data unavailable: showing data saved on this device',
            st_market: 'Market snapshots as of', st_feed: 'Research & calendar index updated',
            sec_overview: 'Your overview', sec_reg: 'Regulation & markets', sec_research: 'Research', sec_work: 'Work history', sec_tools: 'Tools & modules', sec_ws: 'Reports & governance',
            k_avg: 'Average assessment score', k_pass: 'Assessments passed', k_sims: 'Saved simulations', k_time: 'Tracked study time',
            k_avg_meta: '{n} assessments · best {best}%', k_pass_meta: 'Pass mark {pm}%', k_sims_meta: 'Last saved {d}', k_time_meta: 'Across {n} pages',
            k_empty_quiz: 'No assessment yet.', k_go_quiz: 'Take the exam →', k_empty_sims: 'None saved yet.', k_go_sims: 'Open Yield Lab →', k_empty_time: 'Tracking starts as you browse.',
            next_title: 'Next steps', next_sub: 'Your onboarding path, updated from your activity',
            n_quiz: 'Take your first assessment', n_quiz_s: 'Certification exam, about 15 minutes',
            n_pass: 'Reach the {pm}% pass mark', n_pass_s: 'Unlocks your certificate',
            n_sim: 'Save a simulation', n_sim_s: 'Model yields in Yield Lab',
            n_read: 'Read the latest analysis', n_watch: 'Pin an item to your watchlist', n_watch_s: 'Use the star on any deadline or publication',
            n_report: 'Open your progress report', n_report_s: 'Printable summary of your quizzes', n_upgrade: 'Compare plans', n_upgrade_s: 'Reports, audit trail and team features',
            done_of: '{d} of {t} done',
            prog_title: 'Learning progress', prog_sub: 'Score of each assessment over time',
            p30: '30 d', p90: '90 d', p365: '12 m', pall: 'All',
            score: 'Score', pass_line: 'Pass mark ({pm}%)', show_table: 'Show as table', date: 'Date', module: 'Module', result: 'Result', passed: 'Passed', failed: 'Not passed',
            prog_empty: 'No assessment in this period.', prog_empty_all: 'Your scores will appear here after your first assessment.',
            comp_title: 'Results by module', comp_sub: 'Average score per assessment level',
            comp_empty: 'Complete assessments to see your strengths by module.',
            cal_title: 'Regulatory calendar', cal_sub: 'Milestones sourced from DCM Core research pages',
            upcoming: 'Upcoming', past: 'Recent', all: 'All', ics_all: 'Add all to calendar',
            today: 'Today', in_d: 'in {n} d', ago_d: '{n} d ago', target: 'target',
            add_cal: 'Add to calendar (.ics)', pin: 'Add to watchlist', unpin: 'Remove from watchlist', source: 'Source',
            cal_empty: 'No milestone matches this filter.',
            mk_title: 'Tokenization market snapshot', mk_sub: 'Dated figures from cited public sources, not live data',
            mk_funds: 'Tokenized treasury funds, assets under management (USD bn)', mk_pending: 'pending re-verification',
            mk_stables: 'Largest stablecoins', mk_obs: 'Open the Observatory', mk_tracker: 'Stablecoin regulation tracker',
            as_of: 'as of', bn: 'bn',
            res_title: 'Latest research', res_sub: 'New publications since your last visit are flagged',
            f_all: 'All', f_research: 'Research', f_observatory: 'Observatory', f_learn: 'Learn', more: 'Show more', new: 'NEW',
            res_empty: 'No publication in this category.',
            wl_title: 'Watchlist & notes', wl_tab: 'Watchlist', notes_tab: 'Notes',
            wl_empty: 'Star a deadline or a publication to follow it here.',
            notes_ph: 'Private notes for your next committee, client call or review…', notes_saved: 'Saved on this device', notes_saving: 'Saving…',
            sim_title: 'Simulation history', sim_sub: 'Scenarios saved from the analysis tools',
            sim_search: 'Filter scenarios', scenario: 'Scenario', type: 'Type',
            sim_empty: 'No saved simulation yet. Run a scenario in Yield Lab and save it to build your history.',
            sim_none: 'No scenario matches your filter.', local_badge: 'this device',
            act_title: 'Recent activity', act_sub: 'From your account',
            act_quiz: 'Assessment completed', act_sim: 'Simulation saved', act_page: 'Studied',
            act_empty: 'Your activity will appear here.',
            tools_title: 'Tools & modules', tools_sub: 'Everything available with your plan',
            locked: 'Included in Pro',
            rep_title: 'Reports & certification', rep_sub: 'Documents generated from your account',
            r_pdf: 'Progress report (PDF)', r_pdf_s: 'Printable summary of your quiz results', r_deck: 'Presentation deck', r_deck_s: 'One-slide summary',
            r_cert: 'Certificate', r_cert_s: 'Available after a passed assessment', r_cert_ok: 'You have passed an assessment',
            r_lock: 'Board reports and decks are included in the Pro and Enterprise plans.',
            aud_title: 'Audit trail', aud_sub: 'Hash-chained log of actions on your workspace (SHA-256)',
            aud_empty: 'No audited action yet.', aud_lock: 'The audit trail is included in the Pro and Enterprise plans.',
            aud_full: 'Open the full audit trail', aud_csv: 'Export CSV',
            upgrade: 'See plans',
            prov_title: 'Data sources and methodology',
            prov_1: 'Personal metrics (assessments, simulations, study time, audit trail) come from your account. If the account cannot be reached, the dashboard shows what is saved in this browser and says so.',
            prov_2: 'Market figures are dated snapshots compiled from the public sources cited next to each value. They are not live prices and not investment advice.',
            prov_3: 'Calendar milestones restate facts published in DCM Core research; each one links to its source page.',
            prov_4: 'Indicative crypto prices in the ticker refresh every 60 seconds when the price service is reachable.',
            pal_ph: 'Type a tool, a topic or a deadline…', pal_tools: 'Tools', pal_sections: 'Dashboard', pal_pubs: 'Research', pal_cal: 'Calendar', pal_actions: 'Actions',
            pal_nav: 'navigate', pal_open: 'open', pal_close: 'close', pal_none: 'No result',
            toast_exported: 'Export downloaded', toast_pinned: 'Added to your watchlist', toast_unpinned: 'Removed from your watchlist', toast_nodata: 'Nothing to export yet',
            min: 'min', h: 'h'
        },
        fr: {
            title: 'Tableau de bord', crumbs_home: 'Accueil', crumbs_ws: 'Espace de travail', crumbs_page: 'Vue d\'ensemble',
            morning: 'Bonjour', afternoon: 'Bonjour', evening: 'Bonsoir',
            last_visit: 'Dernière visite', first_visit: 'Bienvenue dans votre espace DCM Core',
            search: 'Rechercher un outil, une analyse, une échéance…', export: 'Exporter', menu: 'Ouvrir la navigation',
            exp_quiz: 'Évaluations (CSV)', exp_sims: 'Simulations (CSV)', exp_cal: 'Calendrier réglementaire (.ics)', exp_all: 'Toutes mes données (JSON)', exp_print: 'Imprimer / enregistrer en PDF',
            report: 'Rapport de progression',
            st_account: 'Connecté en tant que', st_synced: 'Données personnelles synchronisées avec votre compte', st_local: 'Compte injoignable : affichage des données enregistrées sur cet appareil',
            st_market: 'Instantanés de marché au', st_feed: 'Index recherche et calendrier mis à jour le',
            sec_overview: 'Votre synthèse', sec_reg: 'Réglementation et marchés', sec_research: 'Recherche', sec_work: 'Historique de travail', sec_tools: 'Outils et modules', sec_ws: 'Rapports et gouvernance',
            k_avg: 'Score moyen aux évaluations', k_pass: 'Évaluations réussies', k_sims: 'Simulations enregistrées', k_time: 'Temps d\'étude suivi',
            k_avg_meta: '{n} évaluations · meilleur {best} %', k_pass_meta: 'Seuil de réussite {pm} %', k_sims_meta: 'Dernière le {d}', k_time_meta: 'Sur {n} pages',
            k_empty_quiz: 'Aucune évaluation pour l\'instant.', k_go_quiz: 'Passer l\'examen →', k_empty_sims: 'Aucune pour l\'instant.', k_go_sims: 'Ouvrir le Yield Lab →', k_empty_time: 'Le suivi démarre pendant votre navigation.',
            next_title: 'Prochaines étapes', next_sub: 'Votre parcours de prise en main, mis à jour selon votre activité',
            n_quiz: 'Passer votre première évaluation', n_quiz_s: 'Examen de certification, 15 minutes environ',
            n_pass: 'Atteindre le seuil de {pm} %', n_pass_s: 'Débloque votre certificat',
            n_sim: 'Enregistrer une simulation', n_sim_s: 'Modéliser des rendements dans le Yield Lab',
            n_read: 'Lire la dernière analyse', n_watch: 'Épingler un élément à votre liste de suivi', n_watch_s: 'Utilisez l\'étoile sur une échéance ou une publication',
            n_report: 'Ouvrir votre rapport de progression', n_report_s: 'Synthèse imprimable de vos quiz', n_upgrade: 'Comparer les offres', n_upgrade_s: 'Rapports, piste d\'audit et fonctions équipe',
            done_of: '{d} sur {t} terminées',
            prog_title: 'Progression', prog_sub: 'Score de chaque évaluation dans le temps',
            p30: '30 j', p90: '90 j', p365: '12 m', pall: 'Tout',
            score: 'Score', pass_line: 'Seuil de réussite ({pm} %)', show_table: 'Afficher en tableau', date: 'Date', module: 'Module', result: 'Résultat', passed: 'Réussie', failed: 'Non réussie',
            prog_empty: 'Aucune évaluation sur cette période.', prog_empty_all: 'Vos scores apparaîtront ici après votre première évaluation.',
            comp_title: 'Résultats par module', comp_sub: 'Score moyen par niveau d\'évaluation',
            comp_empty: 'Passez des évaluations pour voir vos points forts par module.',
            cal_title: 'Calendrier réglementaire', cal_sub: 'Jalons sourcés dans les analyses DCM Core',
            upcoming: 'À venir', past: 'Récents', all: 'Tous', ics_all: 'Tout ajouter au calendrier',
            today: 'Aujourd\'hui', in_d: 'dans {n} j', ago_d: 'il y a {n} j', target: 'visé',
            add_cal: 'Ajouter au calendrier (.ics)', pin: 'Ajouter à la liste de suivi', unpin: 'Retirer de la liste de suivi', source: 'Source',
            cal_empty: 'Aucun jalon pour ce filtre.',
            mk_title: 'Instantané du marché de la tokenisation', mk_sub: 'Chiffres datés issus de sources publiques citées, pas de données en temps réel',
            mk_funds: 'Fonds de bons du Trésor tokenisés, encours (Md USD)', mk_pending: 'en cours de revérification',
            mk_note: 'Encours de BUIDL et BENJI : RWA.xyz, via le point de marché DCM Core de novembre 2026. Autres fonds : dernière vérification le 23 sept. 2026, revérification en cours. Instantanés datés, pas de données en temps réel.',
            mk_stables: 'Principaux stablecoins', mk_obs: 'Ouvrir l\'Observatoire', mk_tracker: 'Suivi de la réglementation des stablecoins',
            as_of: 'au', bn: 'Md',
            res_title: 'Dernières analyses', res_sub: 'Les publications parues depuis votre dernière visite sont signalées',
            f_all: 'Tout', f_research: 'Recherche', f_observatory: 'Observatoire', f_learn: 'Apprendre', more: 'Voir plus', new: 'NOUVEAU',
            res_empty: 'Aucune publication dans cette catégorie.',
            wl_title: 'Liste de suivi et notes', wl_tab: 'Suivi', notes_tab: 'Notes',
            wl_empty: 'Ajoutez une étoile à une échéance ou une publication pour la suivre ici.',
            notes_ph: 'Notes privées pour votre prochain comité, appel client ou revue…', notes_saved: 'Enregistré sur cet appareil', notes_saving: 'Enregistrement…',
            sim_title: 'Historique des simulations', sim_sub: 'Scénarios enregistrés depuis les outils d\'analyse',
            sim_search: 'Filtrer les scénarios', scenario: 'Scénario', type: 'Type',
            sim_empty: 'Aucune simulation enregistrée. Lancez un scénario dans le Yield Lab et enregistrez-le pour constituer votre historique.',
            sim_none: 'Aucun scénario ne correspond au filtre.', local_badge: 'cet appareil',
            act_title: 'Activité récente', act_sub: 'Depuis votre compte',
            act_quiz: 'Évaluation terminée', act_sim: 'Simulation enregistrée', act_page: 'Consulté',
            act_empty: 'Votre activité apparaîtra ici.',
            tools_title: 'Outils et modules', tools_sub: 'Tout ce qui est disponible avec votre offre',
            locked: 'Inclus dans Pro',
            rep_title: 'Rapports et certification', rep_sub: 'Documents générés depuis votre compte',
            r_pdf: 'Rapport de progression (PDF)', r_pdf_s: 'Synthèse imprimable de vos résultats', r_deck: 'Présentation', r_deck_s: 'Synthèse sur une diapositive',
            r_cert: 'Certificat', r_cert_s: 'Disponible après une évaluation réussie', r_cert_ok: 'Vous avez réussi une évaluation',
            r_lock: 'Les rapports Board et présentations sont inclus dans les offres Pro et Enterprise.',
            aud_title: 'Piste d\'audit', aud_sub: 'Journal chaîné par hachage des actions de votre espace (SHA-256)',
            aud_empty: 'Aucune action auditée pour l\'instant.', aud_lock: 'La piste d\'audit est incluse dans les offres Pro et Enterprise.',
            aud_full: 'Ouvrir la piste d\'audit complète', aud_csv: 'Exporter en CSV',
            upgrade: 'Voir les offres',
            prov_title: 'Sources des données et méthodologie',
            prov_1: 'Les indicateurs personnels (évaluations, simulations, temps d\'étude, piste d\'audit) proviennent de votre compte. Si le compte est injoignable, le tableau de bord affiche ce qui est enregistré dans ce navigateur et l\'indique.',
            prov_2: 'Les chiffres de marché sont des instantanés datés, compilés à partir des sources publiques citées à côté de chaque valeur. Ce ne sont ni des prix en temps réel ni des conseils en investissement.',
            prov_3: 'Les jalons du calendrier reprennent des faits publiés dans les analyses DCM Core ; chacun renvoie vers sa page source.',
            prov_4: 'Les prix indicatifs des crypto-actifs du bandeau se rafraîchissent toutes les 60 secondes lorsque le service de prix est joignable.',
            pal_ph: 'Saisissez un outil, un sujet ou une échéance…', pal_tools: 'Outils', pal_sections: 'Tableau de bord', pal_pubs: 'Recherche', pal_cal: 'Calendrier', pal_actions: 'Actions',
            pal_nav: 'naviguer', pal_open: 'ouvrir', pal_close: 'fermer', pal_none: 'Aucun résultat',
            toast_exported: 'Export téléchargé', toast_pinned: 'Ajouté à votre liste de suivi', toast_unpinned: 'Retiré de votre liste de suivi', toast_nodata: 'Rien à exporter pour l\'instant',
            min: 'min', h: 'h'
        }
    };
    const t = (k, vars) => {
        let s = (T[LANG][k] !== undefined ? T[LANG][k] : T.en[k]);
        if (s === undefined) return k;
        if (vars) Object.keys(vars).forEach(v => { s = s.split('{' + v + '}').join(vars[v]); });
        return s;
    };

    // ------------------------------------------------------------- helpers
    const $ = (sel, root) => (root || document).querySelector(sel);
    const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
    const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    const norm = (s) => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

    const store = {
        get(k, d) { try { const v = localStorage.getItem('dcm_dash_' + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
        set(k, v) { try { localStorage.setItem('dcm_dash_' + k, JSON.stringify(v)); } catch (e) { /* storage unavailable */ } }
    };
    const readLS = (k, d) => { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } };

    const parseDay = (s) => {
        if (!s) return null;
        if (/^\d{4}-\d{2}-\d{2}$/.test(s)) { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); }
        const d = new Date(s); return isNaN(d) ? null : d;
    };
    const startOfDay = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
    const dayDiff = (a, b) => Math.round((startOfDay(a) - startOfDay(b)) / 86400000);
    const fmtDate = (d, opts) => d ? new Intl.DateTimeFormat(LOCALE, opts || { day: 'numeric', month: 'short', year: 'numeric' }).format(d) : '—';
    const fmtDateTime = (d) => d ? new Intl.DateTimeFormat(LOCALE, { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }).format(d) : '—';
    const fmtNum = (n, max) => new Intl.NumberFormat(LOCALE, { maximumFractionDigits: max == null ? 1 : max }).format(n);
    const fmtBn = (n) => LANG === 'fr' ? fmtNum(n) + '\u00a0Md$' : '$' + fmtNum(n) + 'bn';
    const fmtDuration = (sec) => {
        const m = Math.round(sec / 60);
        if (m < 60) return m + '\u00a0' + t('min');
        return Math.floor(m / 60) + '\u00a0' + t('h') + '\u00a0' + String(m % 60).padStart(2, '0');
    };
    const ACRONYMS = { apy: 'APY', apr: 'APR', rwa: 'RWA', roi: 'ROI', tvl: 'TVL', ltv: 'LTV', mica: 'MiCA', dora: 'DORA', eth: 'ETH', btc: 'BTC' };
    const humanize = (k) => {
        let s = String(k).replace(/[_-]+/g, ' ').replace(/([a-z])([A-Z])/g, '$1 $2');
        if (s === s.toUpperCase() && s.length > 4) s = s.toLowerCase();
        s = s.split(' ').map(w => ACRONYMS[w.toLowerCase()] || w).join(' ');
        return s.replace(/^\w/, c => c.toUpperCase());
    };

    const download = (name, content, type) => {
        const blob = new Blob([content], { type });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url; a.download = name; document.body.appendChild(a); a.click();
        setTimeout(() => { URL.revokeObjectURL(url); a.remove(); }, 500);
    };
    const toCSV = (rows) => '\ufeff' + rows.map(r => r.map(v => {
        const s = v == null ? '' : String(v);
        return /[",\n;]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
    }).join(',')).join('\r\n');

    function toast(msg) {
        let box = $('.db-toasts');
        if (!box) { box = document.createElement('div'); box.className = 'db-toasts'; box.setAttribute('role', 'status'); box.setAttribute('aria-live', 'polite'); document.body.appendChild(box); }
        const el = document.createElement('div'); el.className = 'db-toast'; el.textContent = msg; box.appendChild(el);
        setTimeout(() => el.remove(), 3200);
    }

    const audit = (action, details) => {
        try { if (window.AuditLogger && window.supabase && window.supabase.auth) window.AuditLogger.log(action, state.tier, details || {}).catch(() => { }); } catch (e) { /* non-blocking */ }
    };

    // --------------------------------------------------------------- state
    const state = {
        profile: null, tier: 'free', source: 'account',
        quiz: [], sims: [], activity: [], localTime: 0,
        feed: null, period: '90', calMode: 'upcoming', calJur: 'all', resFilter: 'all', resLimit: 8,
        simQuery: '', simSortAsc: false, simLimit: 10,
        prevVisit: null, watchlist: store.get('watchlist', []), read: store.get('read', []),
        charts: {}
    };

    const LEVEL_NAMES = {
        en: { student: 'Foundations', pro: 'Professional', super: 'Expert', expert: 'Expert', '1': 'Level 1', '2': 'Level 2', '3': 'Level 3', '4': 'Level 4' },
        fr: { student: 'Fondamentaux', pro: 'Professionnel', super: 'Expert', expert: 'Expert', '1': 'Niveau 1', '2': 'Niveau 2', '3': 'Niveau 3', '4': 'Niveau 4' }
    };
    const levelName = (k) => LEVEL_NAMES[LANG][String(k).toLowerCase()] || humanize(k || '—');

    const TOOLS = [
        { id: 'mica', icon: 'fa-scale-balanced', href: 'mica-simulator.html', en: ['MiCA simulator', 'Check whether a token or service falls in MiCA scope'], fr: ['Simulateur MiCA', 'Vérifier si un jeton ou un service relève de MiCA'] },
        { id: 'dora', icon: 'fa-shield-halved', href: 'dora-risk-mapping.html', en: ['DORA risk mapping', 'Map ICT risks to DORA obligations'], fr: ['Cartographie DORA', 'Relier les risques TIC aux obligations DORA'] },
        { id: 'risk', icon: 'fa-shield-virus', href: 'risk-engine.html', en: ['Risk engine', 'Systemic risk layer for DLT exposures'], fr: ['Moteur de risque', 'Couche de risque systémique pour les expositions DLT'] },
        { id: 'yield', icon: 'fa-flask-vial', href: 'yield-mechanics.html', en: ['Yield Lab', 'APR vs APY modelling; save scenarios to your history'], fr: ['Yield Lab', 'Modélisation APR/APY ; enregistrez vos scénarios'] },
        { id: 'roi', icon: 'fa-calculator', href: 'roi-calculator.html', en: ['ROI calculator', 'Estimate the business case of a DLT project'], fr: ['Calculateur de ROI', 'Estimer le business case d\'un projet DLT'] },
        { id: 'compare', icon: 'fa-code-compare', href: LANG === 'fr' ? 'comparateur.html' : 'network-comparator.html', en: ['Network comparator', 'Compare blockchain networks side by side'], fr: ['Comparateur de réseaux', 'Comparer les réseaux blockchain'] },
        { id: 'ecb', icon: 'fa-landmark', href: 'ecb-dlt-trials.html', en: ['ECB DLT trials', 'European institutional use cases'], fr: ['Essais DLT de la BCE', 'Cas d\'usage institutionnels européens'] },
        { id: 'flux', icon: 'fa-diagram-project', href: 'flux-comparison.html', en: ['Settlement flows', 'Legacy versus DLT settlement, step by step'], fr: ['Flux de règlement', 'Règlement classique contre DLT, étape par étape'] },
        { id: 'obs', icon: 'fa-satellite-dish', href: 'observatory/index.html', en: ['Observatory', 'Trackers, registries and market updates'], fr: ['Observatoire', 'Suivis, registres et points de marché'] },
        { id: 'terminal', icon: 'fa-newspaper', href: 'research/terminal.html', en: ['Research terminal', 'Tokenization research overview'], fr: ['Terminal de recherche', 'Vue d\'ensemble de la recherche'] },
        { id: 'rwa', icon: 'fa-layer-group', href: 'rwa-analytics.html', feature: 'ORG_MANAGEMENT', en: ['RWA analytics', 'Real-world asset vertical'], fr: ['Analyse RWA', 'Verticale actifs du monde réel'] },
        { id: 'workflows', icon: 'fa-bolt', href: 'workflow-center.html', feature: 'ORG_MANAGEMENT', en: ['Workflows', 'Approval and review workflows'], fr: ['Workflows', 'Circuits de validation et de revue'] },
        { id: 'org', icon: 'fa-users-gear', href: 'org-settings.html', feature: 'ORG_MANAGEMENT', en: ['Organisation settings', 'Members, roles and access'], fr: ['Paramètres de l\'organisation', 'Membres, rôles et accès'] },
        { id: 'sandbox', icon: 'fa-terminal', href: 'sandbox.html', en: ['Developer sandbox', 'Try the data schemas and APIs'], fr: ['Sandbox développeur', 'Tester les schémas de données et API'] },
        { id: 'quiz', icon: 'fa-award', href: 'quiz.html', en: ['Certification exam', 'Assess your knowledge'], fr: ['Examen de certification', 'Évaluer vos connaissances'] },
        { id: 'review', icon: 'fa-clock-rotate-left', href: 'quiz-review.html', en: ['Assessment review', 'Review past answers'], fr: ['Revue des évaluations', 'Revoir vos réponses'] }
    ];

    const hasFeature = (feature) => {
        if (!feature) return true;
        if (state.profile && (state.profile.is_master || state.profile.admin_override)) return true;
        const f = window.DCM_CORE_FLAGS;
        return f ? f.checkFeature(state.tier, feature) : state.tier !== 'free';
    };
    const isPaid = () => state.tier === 'pro' || state.tier === 'enterprise';

    // ----------------------------------------------------------- data load
    async function loadUserData() {
        const sb = window.supabase && window.supabase.from ? window.supabase : null;
        const uid = state.profile && state.profile.id;
        let remoteOk = !!(sb && uid);

        const q = async (fn) => { try { const r = await fn(); if (r.error) { remoteOk = false; return null; } return r.data || []; } catch (e) { remoteOk = false; return null; } };

        const [quiz, sims, act] = remoteOk ? await Promise.all([
            q(() => sb.from('quiz_results').select('*').eq('user_id', uid).limit(500)),
            q(() => sb.from('simulations').select('id, scenario_name, simulation_type, results, created_at').eq('user_id', uid).order('created_at', { ascending: false }).limit(200)),
            q(() => sb.from('activity_logs').select('page_url, time_spent_seconds, session_date').eq('user_id', uid).order('session_date', { ascending: false }).limit(300))
        ]) : [null, null, null];

        state.quiz = (quiz || []).map(r => ({
            date: parseDay(r.completed_at || r.created_at),
            type: r.quiz_type || r.level || '—',
            score: Number(r.score_percent != null ? r.score_percent : r.score),
            passed: r.passed != null ? !!r.passed : Number(r.score_percent) >= PASS_MARK,
            duration: r.time_taken_seconds || null, local: false
        })).filter(r => r.date && !isNaN(r.score));

        // Assessments not yet synced (e.g. taken before sign-in) are kept on this device.
        if (!state.quiz.length) {
            const local = readLS('dcm_quiz_analytics', {});
            state.quiz = ((local && local.sessions) || []).map(s => ({
                date: parseDay(s.timestamp), type: s.level, score: Number(s.pct),
                passed: Number(s.pct) >= PASS_MARK, duration: s.duration, local: true
            })).filter(r => r.date && !isNaN(r.score));
        }
        state.quiz.sort((a, b) => a.date - b.date);

        state.sims = (sims || []).map(s => ({ id: s.id, date: parseDay(s.created_at), name: s.scenario_name || '—', type: s.simulation_type || '—', results: s.results, local: false }));
        readLS('dcm_simulations', []).forEach(s => state.sims.push({ id: s.id, date: parseDay(s.timestamp), name: s.name || '—', type: s.type || '—', results: s.results, local: true }));

        state.activity = (act || []).map(a => ({ page: a.page_url, seconds: Number(a.time_spent_seconds) || 0, date: parseDay(a.session_date) }));
        state.localTime = Number(readLS('dcm_total_time', 0)) || 0;
        state.source = remoteOk ? 'account' : 'local';
    }

    async function loadFeed() {
        try {
            const r = await fetch(FEED_URL, { cache: 'no-cache' });
            if (!r.ok) throw new Error(r.status);
            state.feed = await r.json();
        } catch (e) {
            state.feed = null;
        }
    }

    // ---------------------------------------------------------- rendering
    function applyStaticText() {
        $$('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n, { pm: PASS_MARK }); });
        $$('[data-i18n-ph]').forEach(el => { el.setAttribute('placeholder', t(el.dataset.i18nPh)); });
        $$('[data-i18n-label]').forEach(el => { el.setAttribute('aria-label', t(el.dataset.i18nLabel)); el.setAttribute('title', t(el.dataset.i18nLabel)); });
    }

    function renderHeader() {
        const p = state.profile || {};
        const hr = new Date().getHours();
        const greet = hr < 12 ? t('morning') : hr < 18 ? t('afternoon') : t('evening');
        const first = String(p.name || '').split(/[\s.@]/)[0];
        const name = first ? first.charAt(0).toUpperCase() + first.slice(1) : '';
        $('#db-greeting').textContent = name ? `${greet}, ${name}` : greet;
        const tierEl = $('#db-tier');
        tierEl.textContent = state.tier === 'enterprise' ? 'Enterprise' : state.tier === 'pro' ? 'Pro' : (LANG === 'fr' ? 'Gratuit' : 'Free');
        tierEl.className = 'db-tier ' + state.tier;
        const today = fmtDate(new Date(), { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
        const last = state.prevVisit ? `${t('last_visit')} : ${fmtDateTime(new Date(state.prevVisit))}`.replace(' :', LANG === 'fr' ? ' :' : ':') : t('first_visit');
        $('#db-subtitle').textContent = `${today.charAt(0).toUpperCase() + today.slice(1)} · ${last}`;
        document.title = `${t('title')} | DCM Core`;
    }

    function renderStatus() {
        const p = state.profile || {};
        const feed = state.feed;
        const parts = [];
        if (p.email) parts.push(`<span><span class="dot ok" aria-hidden="true"></span>${esc(t('st_account'))} ${esc(p.email)}</span>`);
        parts.push(state.source === 'account'
            ? `<span><span class="dot ok" aria-hidden="true"></span>${esc(t('st_synced'))}</span>`
            : `<span><span class="dot warn" aria-hidden="true"></span>${esc(t('st_local'))}</span>`);
        if (feed) {
            parts.push(`<span><a href="#market">${esc(t('st_market'))} ${esc(fmtDate(parseDay(feed.market.as_of)))}</a></span>`);
            parts.push(`<span>${esc(t('st_feed'))} ${esc(fmtDate(parseDay(feed._meta.generated)))}</span>`);
        }
        $('#db-status').innerHTML = parts.join('');
    }

    function kpi(id, { value, unit, meta, meter }) {
        const el = $('#' + id);
        el.querySelector('.db-kpi-value').innerHTML = value + (unit ? `<small>${unit}</small>` : '');
        el.querySelector('.db-kpi-meta').innerHTML = meta;
        const m = el.querySelector('.db-meter');
        if (m) { if (meter == null) m.hidden = true; else { m.hidden = false; m.firstElementChild.style.width = Math.max(0, Math.min(100, meter)) + '%'; } }
    }

    function renderKPIs() {
        const q = state.quiz;
        if (q.length) {
            const avg = q.reduce((s, r) => s + r.score, 0) / q.length;
            const best = Math.max(...q.map(r => r.score));
            kpi('k-avg', { value: fmtNum(avg, 0), unit: '%', meta: esc(t('k_avg_meta', { n: q.length, best: fmtNum(best, 0) })), meter: avg });
            const passed = q.filter(r => r.passed).length;
            kpi('k-pass', { value: passed, unit: '/ ' + q.length, meta: esc(t('k_pass_meta', { pm: PASS_MARK })), meter: passed / q.length * 100 });
        } else {
            const cta = `${esc(t('k_empty_quiz'))} <a href="quiz.html">${esc(t('k_go_quiz'))}</a>`;
            kpi('k-avg', { value: '—', meta: cta, meter: null });
            kpi('k-pass', { value: '—', meta: esc(t('k_pass_meta', { pm: PASS_MARK })), meter: null });
        }
        if (state.sims.length) {
            const last = state.sims.map(s => s.date).filter(Boolean).sort((a, b) => b - a)[0];
            kpi('k-sims', { value: state.sims.length, meta: last ? esc(t('k_sims_meta', { d: fmtDate(last) })) : '', meter: null });
        } else {
            kpi('k-sims', { value: '0', meta: `${esc(t('k_empty_sims'))} <a href="yield-mechanics.html">${esc(t('k_go_sims'))}</a>`, meter: null });
        }
        const remote = state.activity.reduce((s, a) => s + a.seconds, 0);
        const secs = Math.max(remote, state.localTime);
        const pages = new Set(state.activity.map(a => a.page)).size || Object.keys(readLS('dcm_page_history', {})).length;
        if (secs >= 60) kpi('k-time', { value: esc(fmtDuration(secs)), meta: esc(t('k_time_meta', { n: pages })), meter: null });
        else kpi('k-time', { value: '—', meta: esc(t('k_empty_time')), meter: null });
    }

    function latestPublication() {
        const pubs = (state.feed && state.feed.publications) || [];
        return pubs.find(p => ['research', 'observatory', 'insights', 'strategies'].includes(p.section)) || pubs[0];
    }

    function renderChecklist() {
        const latest = latestPublication();
        const items = [
            { done: state.quiz.length > 0, label: t('n_quiz'), sub: t('n_quiz_s'), href: 'quiz.html' },
            { done: state.quiz.some(r => r.passed), label: t('n_pass', { pm: PASS_MARK }), sub: t('n_pass_s'), href: 'quiz.html' },
            { done: state.sims.length > 0, label: t('n_sim'), sub: t('n_sim_s'), href: 'yield-mechanics.html' }
        ];
        if (latest) items.push({ done: state.read.includes(latest['url_' + LANG]), label: t('n_read'), sub: latest['title_' + LANG], href: latest['url_' + LANG], read: true });
        items.push({ done: state.watchlist.length > 0, label: t('n_watch'), sub: t('n_watch_s'), href: '#watchlist' });
        if (isPaid()) items.push({ done: !!store.get('report_opened', false), label: t('n_report'), sub: t('n_report_s'), href: 'report.html', report: true });
        else items.push({ done: !!store.get('pricing_seen', false), label: t('n_upgrade'), sub: t('n_upgrade_s'), href: 'pricing.html', pricing: true });

        const done = items.filter(i => i.done).length;
        const pct = Math.round(done / items.length * 100);
        $('#db-next-progress').innerHTML = `<span>${esc(t('done_of', { d: done, t: items.length }))}</span><strong>${pct}%</strong>`;
        $('#db-next-meter').style.width = pct + '%';
        $('#db-next-meter').parentElement.setAttribute('aria-valuenow', pct);
        $('#db-checklist').innerHTML = items.map(i => `
            <li class="${i.done ? 'done' : ''}">
                <a href="${esc(i.href)}" ${i.read ? 'data-read="' + esc(i.href) + '"' : ''} ${i.report ? 'data-report="1"' : ''} ${i.pricing ? 'data-pricing="1"' : ''}>
                    <span class="chk" aria-hidden="true"><i class="fas fa-check"></i></span>
                    <span class="lbl">${esc(i.label)}<small>${esc(i.sub || '')}</small></span>
                    <span class="sr-only">${i.done ? '✓' : ''}</span>
                    <i class="fas fa-chevron-right go" aria-hidden="true"></i>
                </a>
            </li>`).join('');
    }

    // Chart.js shared look
    const C = { grid: 'rgba(148,163,184,0.12)', tick: '#8392a8', text: '#e2e8f0', s1: '#338ced', s2: '#e76624', s3: '#00a888', s4: '#d28e05', thr: '#8392a8' };
    function chartBase() {
        return {
            responsive: true, maintainAspectRatio: false, animation: false,
            plugins: {
                legend: { display: false },
                tooltip: { backgroundColor: '#131d33', borderColor: 'rgba(148,163,184,0.3)', borderWidth: 1, titleColor: C.text, bodyColor: '#a9b6c9', padding: 10, cornerRadius: 8, displayColors: false, titleFont: { family: 'Urbanist', weight: '700' }, bodyFont: { family: 'Urbanist' } }
            }
        };
    }
    const chartReady = () => {
        if (typeof window.Chart !== 'function') return false;
        Chart.defaults.font.family = "'Urbanist', system-ui, sans-serif";
        Chart.defaults.color = '#8392a8';
        return true;
    };

    function renderProgress() {
        const days = state.period === 'all' ? Infinity : Number(state.period);
        const now = new Date();
        const rows = state.quiz.filter(r => dayDiff(now, r.date) <= days);
        const box = $('#db-prog-chart');
        const table = $('#db-prog-table');
        if (state.charts.prog) { state.charts.prog.destroy(); state.charts.prog = null; }
        if (!rows.length) {
            box.innerHTML = `<div class="db-empty"><i class="fas fa-chart-line big" aria-hidden="true"></i><span>${esc(state.quiz.length ? t('prog_empty') : t('prog_empty_all'))}</span>${state.quiz.length ? '' : `<a class="db-btn sm" href="quiz.html">${esc(t('k_go_quiz').replace(' →', ''))}</a>`}</div>`;
            table.innerHTML = '';
            table.closest('details').hidden = true;
            $('#db-prog-legend').hidden = true;
            return;
        }
        $('#db-prog-legend').hidden = false;
        table.closest('details').hidden = false;
        box.innerHTML = '<canvas aria-label="' + esc(t('prog_title')) + '" role="img"></canvas>';
        table.innerHTML = `<div class="db-table-wrap"><table class="db-table"><thead><tr><th>${esc(t('date'))}</th><th>${esc(t('module'))}</th><th class="num">${esc(t('score'))}</th><th>${esc(t('result'))}</th></tr></thead><tbody>${rows.slice().reverse().map(r => `<tr><td>${esc(fmtDate(r.date))}</td><td>${esc(levelName(r.type))}</td><td class="num">${fmtNum(r.score, 0)}%</td><td>${esc(r.passed ? t('passed') : t('failed'))}</td></tr>`).join('')}</tbody></table></div>`;
        if (!chartReady()) return;
        const labels = rows.map(r => fmtDate(r.date, { day: 'numeric', month: 'short' }));
        const opts = chartBase();
        opts.interaction = { mode: 'index', intersect: false };
        opts.scales = {
            x: { grid: { display: false }, ticks: { color: C.tick, font: { family: 'Urbanist', size: 11 }, maxRotation: 0, autoSkip: true, maxTicksLimit: 8 }, border: { color: C.grid } },
            y: { min: 0, max: 100, grid: { color: C.grid }, ticks: { color: C.tick, stepSize: 20, font: { family: 'Urbanist', size: 11 }, callback: v => v + '%' }, border: { display: false } }
        };
        opts.plugins.tooltip.callbacks = {
            title: (items) => fmtDate(rows[items[0].dataIndex].date),
            label: (ctx) => ctx.datasetIndex === 0 ? `${levelName(rows[ctx.dataIndex].type)} · ${fmtNum(ctx.raw, 0)}% · ${rows[ctx.dataIndex].passed ? t('passed') : t('failed')}` : null
        };
        state.charts.prog = new Chart(box.querySelector('canvas'), {
            type: 'line',
            data: {
                labels,
                datasets: [
                    { label: t('score'), data: rows.map(r => r.score), borderColor: C.s1, backgroundColor: C.s1, borderWidth: 2, pointRadius: 4, pointHoverRadius: 6, pointBorderColor: '#0f172a', pointBorderWidth: 2, tension: 0.25 },
                    { label: t('pass_line', { pm: PASS_MARK }), data: rows.map(() => PASS_MARK), borderColor: C.thr, borderDash: [4, 4], borderWidth: 1.5, pointRadius: 0, pointHoverRadius: 0 }
                ]
            },
            options: opts
        });
    }

    function renderCompetency() {
        const box = $('#db-comp-chart');
        if (state.charts.comp) { state.charts.comp.destroy(); state.charts.comp = null; }
        const groups = {};
        state.quiz.forEach(r => { const k = String(r.type); (groups[k] = groups[k] || []).push(r.score); });
        const keys = Object.keys(groups);
        if (!keys.length) {
            box.innerHTML = `<div class="db-empty"><i class="fas fa-layer-group big" aria-hidden="true"></i><span>${esc(t('comp_empty'))}</span></div>`;
            box.classList.remove('db-chart');
            $('#db-comp-table').innerHTML = '';
            $('#db-comp-table').closest('details').hidden = true;
            return;
        }
        const data = keys.map(k => ({ k, avg: groups[k].reduce((a, b) => a + b, 0) / groups[k].length, n: groups[k].length })).sort((a, b) => b.avg - a.avg);
        $('#db-comp-table').closest('details').hidden = false;
        box.classList.add('db-chart', 'sm');
        box.style.height = Math.max(150, data.length * 46 + 40) + 'px';
        box.innerHTML = '<canvas role="img" aria-label="' + esc(t('comp_title')) + '"></canvas>';
        $('#db-comp-table').innerHTML = `<div class="db-table-wrap"><table class="db-table"><thead><tr><th>${esc(t('module'))}</th><th class="num">${esc(t('score'))}</th><th class="num">n</th></tr></thead><tbody>${data.map(d => `<tr><td>${esc(levelName(d.k))}</td><td class="num">${fmtNum(d.avg, 0)}%</td><td class="num">${d.n}</td></tr>`).join('')}</tbody></table></div>`;
        if (!chartReady()) return;
        const opts = chartBase();
        opts.indexAxis = 'y';
        opts.scales = {
            x: { min: 0, max: 100, grid: { color: C.grid }, ticks: { color: C.tick, stepSize: 20, font: { family: 'Urbanist', size: 11 }, callback: v => v + '%' }, border: { display: false } },
            y: { grid: { display: false }, ticks: { color: '#a9b6c9', font: { family: 'Urbanist', size: 12, weight: '600' } }, border: { color: C.grid } }
        };
        opts.plugins.tooltip.callbacks = { label: (ctx) => `${fmtNum(ctx.raw, 0)}% · n = ${data[ctx.dataIndex].n}` };
        state.charts.comp = new Chart(box.querySelector('canvas'), {
            type: 'bar',
            data: { labels: data.map(d => levelName(d.k)), datasets: [{ data: data.map(d => d.avg), backgroundColor: C.s1, borderRadius: 4, borderSkipped: 'start', barThickness: 16 }] },
            options: opts
        });
    }

    // ----------------------------------------------------------- calendar
    const jurLabel = (j) => ({ EU: LANG === 'fr' ? 'UE' : 'EU', US: LANG === 'fr' ? 'É-U' : 'US', UK: LANG === 'fr' ? 'R-U' : 'UK', APAC: 'APAC' }[j] || j);
    const calId = (c) => 'cal:' + c.date + ':' + c.en.slice(0, 40);

    function calendarItems() {
        const cal = (state.feed && state.feed.calendar) || [];
        const now = new Date();
        let items = cal.map(c => ({ ...c, d: parseDay(c.date) })).filter(c => state.calJur === 'all' || c.jur === state.calJur);
        if (state.calMode === 'upcoming') items = items.filter(c => dayDiff(c.d, now) >= 0).sort((a, b) => a.d - b.d);
        else items = items.filter(c => dayDiff(c.d, now) < 0).sort((a, b) => b.d - a.d);
        return items.slice(0, 7);
    }

    function renderCalendar() {
        const list = $('#db-cal-list');
        if (!state.feed) { list.innerHTML = `<li><div class="db-empty">${esc(t('cal_empty'))}</div></li>`; return; }
        const now = new Date();
        const items = calendarItems();
        if (!items.length) { list.innerHTML = `<li><div class="db-empty"><i class="far fa-calendar big" aria-hidden="true"></i>${esc(t('cal_empty'))}</div></li>`; return; }
        list.innerHTML = items.map(c => {
            const diff = dayDiff(c.d, now);
            const cd = diff === 0 ? t('today') : diff > 0 ? t('in_d', { n: diff }) : t('ago_d', { n: -diff });
            const cls = diff < 0 ? 'past' : diff <= 30 ? 'soon' : '';
            const id = calId(c);
            const on = state.watchlist.some(w => w.id === id);
            const dateBox = c.approx
                ? `<div class="db-cal-date approx"><span class="d">${esc(c.approx)}</span><span class="m">${esc(t('target'))}</span></div>`
                : `<div class="db-cal-date"><span class="d">${c.d.getDate()}</span><span class="m">${esc(fmtDate(c.d, { month: 'short', year: '2-digit' }))}</span></div>`;
            return `<li class="db-cal-item">
                ${dateBox}
                <div class="db-cal-body">
                    <a href="${esc(c['url_' + LANG])}">${esc(c[LANG])}</a>
                    <div class="db-cal-meta"><span class="db-jur">${esc(jurLabel(c.jur))}</span><span class="db-countdown ${cls}">${c.approx ? '≈ ' : ''}${esc(cd)}</span></div>
                </div>
                <div style="display:flex;gap:2px">
                    ${c.approx ? '' : `<button class="db-icon-btn" type="button" data-ics="${esc(id)}" aria-label="${esc(t('add_cal'))}" title="${esc(t('add_cal'))}"><i class="far fa-calendar-plus"></i></button>`}
                    <button class="db-icon-btn ${on ? 'on' : ''}" type="button" data-pin="${esc(id)}" aria-pressed="${on}" aria-label="${esc(on ? t('unpin') : t('pin'))}" title="${esc(on ? t('unpin') : t('pin'))}"><i class="${on ? 'fas' : 'far'} fa-star"></i></button>
                </div>
            </li>`;
        }).join('');
    }

    function icsFor(items) {
        const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+Z$/, 'Z');
        const fold = (s) => s.replace(/[,;\\]/g, m => '\\' + m);
        const ev = items.filter(c => !c.approx).map(c => {
            const d = parseDay(c.date); const n = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1);
            const ymd = (x) => `${x.getFullYear()}${String(x.getMonth() + 1).padStart(2, '0')}${String(x.getDate()).padStart(2, '0')}`;
            return ['BEGIN:VEVENT', `UID:${ymd(d)}-${norm(c.en).replace(/[^a-z0-9]+/g, '-').slice(0, 40)}@dcmcore.com`, `DTSTAMP:${stamp}`,
                `DTSTART;VALUE=DATE:${ymd(d)}`, `DTEND;VALUE=DATE:${ymd(n)}`, `SUMMARY:${fold('[' + jurLabel(c.jur) + '] ' + c[LANG])}`,
                `URL:https://dcmcore.com${c['url_' + LANG]}`, `DESCRIPTION:${fold(t('source') + ': https://dcmcore.com' + c['url_' + LANG])}`, 'END:VEVENT'].join('\r\n');
        });
        return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//DCM Core//Dashboard//' + LANG.toUpperCase(), 'CALSCALE:GREGORIAN', ...ev, 'END:VCALENDAR'].join('\r\n');
    }

    // -------------------------------------------------------------- market
    function renderMarket() {
        const feed = state.feed;
        const stats = $('#db-mk-stats');
        if (!feed) { stats.innerHTML = ''; $('#db-mk-chart').innerHTML = ''; return; }
        const m = feed.market;
        stats.innerHTML = m.items.map(i => `<div class="db-stat"><div class="l">${esc(i[LANG])}</div><div class="v">${esc(fmtBn(i.value_usd_bn))}</div><div class="s">${esc(i.source)} · ${esc(t('as_of'))} ${esc(fmtDate(parseDay(i.as_of)))}</div></div>`).join('');
        const sc = m.stablecoin_split;
        $('#db-mk-stables').innerHTML = `<strong>${esc(t('mk_stables'))}</strong> : ${sc.items.map(i => `${esc(i.id)} ≈ ${esc(fmtBn(i.value_usd_bn))}`).join(' · ')} <span style="color:var(--db-text-3)">(${esc(sc.source)}, ${esc(fmtDate(parseDay(sc.as_of)))})</span> · <a href="${esc(sc['url_' + LANG])}">${esc(t('mk_tracker'))}</a>`.replace(' :', LANG === 'fr' ? ' :' : ':');

        const funds = (feed.treasuries.funds || []).filter(f => f.aum_usd).sort((a, b) => b.aum_usd - a.aum_usd);
        const box = $('#db-mk-chart');
        $('#db-mk-note').textContent = `* ${t('mk_pending')}. ${LANG === 'fr' ? t('mk_note') : (feed.treasuries.note || '')}`;
        $('#db-mk-table').innerHTML = `<div class="db-table-wrap"><table class="db-table"><thead><tr><th>Fund</th><th>${LANG === 'fr' ? 'Émetteur' : 'Issuer'}</th><th>${LANG === 'fr' ? 'Réseaux' : 'Networks'}</th><th class="num">AUM</th><th>${esc(t('as_of'))}</th></tr></thead><tbody>${funds.map(f => `<tr><td>${esc(f.ticker)}</td><td>${esc(f.issuer)}</td><td>${esc(f.blockchain)}</td><td class="num">${esc(fmtBn(f.aum_usd / 1e9))}</td><td>${esc(f.aum_as_of)}${f.aum_status ? ' *' : ''}</td></tr>`).join('')}</tbody></table></div>`;
        if (state.charts.mk) { state.charts.mk.destroy(); state.charts.mk = null; }
        box.innerHTML = '<canvas role="img" aria-label="' + esc(t('mk_funds')) + '"></canvas>';
        if (!chartReady()) return;
        const opts = chartBase();
        opts.indexAxis = 'y';
        opts.scales = {
            x: { beginAtZero: true, grid: { color: C.grid }, ticks: { color: C.tick, font: { family: 'Urbanist', size: 11 }, callback: v => fmtNum(v) }, border: { display: false } },
            y: { grid: { display: false }, ticks: { color: '#a9b6c9', font: { family: 'Urbanist', size: 12, weight: '600' } }, border: { color: C.grid } }
        };
        opts.plugins.tooltip.callbacks = {
            title: (it) => funds[it[0].dataIndex].name,
            label: (ctx) => `${fmtBn(ctx.raw)} · ${t('as_of')} ${funds[ctx.dataIndex].aum_as_of}${funds[ctx.dataIndex].aum_status ? ' (' + t('mk_pending') + ')' : ''}`
        };
        state.charts.mk = new Chart(box.querySelector('canvas'), {
            type: 'bar',
            data: {
                labels: funds.map(f => f.ticker + (f.aum_status ? ' *' : '')),
                datasets: [{ data: funds.map(f => f.aum_usd / 1e9), backgroundColor: funds.map(f => f.aum_status ? 'rgba(51,140,237,0.45)' : C.s1), borderRadius: 4, borderSkipped: 'start', barThickness: 16 }]
            },
            options: opts
        });
    }

    // ------------------------------------------------------------ research
    const SECTION_FILTER = { research: ['research', 'insights', 'strategies', 'case-studies', 'buidl', 'policy-briefs'], observatory: ['observatory'], learn: ['learn', 'glossary'] };
    const pubId = (p) => 'pub:' + p.url_en;

    function renderResearch() {
        const list = $('#db-res-list');
        const pubs = ((state.feed && state.feed.publications) || []).filter(p => !['about', 'site', 'methodology'].includes(p.section))
            .filter(p => state.resFilter === 'all' ? !SECTION_FILTER.learn.includes(p.section) : (SECTION_FILTER[state.resFilter] || []).includes(p.section));
        if (!pubs.length) { list.innerHTML = `<li><div class="db-empty">${esc(t('res_empty'))}</div></li>`; $('#db-res-more').hidden = true; return; }
        const since = state.prevVisit ? new Date(state.prevVisit) : new Date(Date.now() - 14 * 86400000);
        list.innerHTML = pubs.slice(0, state.resLimit).map(p => {
            const d = parseDay(p.date);
            const isNew = d && startOfDay(d) >= startOfDay(since) && !state.read.includes(p['url_' + LANG]);
            const on = state.watchlist.some(w => w.id === pubId(p));
            return `<li class="db-pub">
                <div class="db-pub-body">
                    <a href="${esc(p['url_' + LANG])}" data-read="${esc(p['url_' + LANG])}">${esc(p['title_' + LANG])}</a>
                    <div class="db-pub-meta">${isNew ? `<span class="db-new">${esc(t('new'))}</span>` : ''}<span>${esc(p['section_' + LANG])}</span><span aria-hidden="true">·</span><time datetime="${esc(p.date)}">${esc(fmtDate(d))}</time></div>
                </div>
                <button class="db-icon-btn ${on ? 'on' : ''}" type="button" data-pin="${esc(pubId(p))}" aria-pressed="${on}" aria-label="${esc(on ? t('unpin') : t('pin'))}" title="${esc(on ? t('unpin') : t('pin'))}"><i class="${on ? 'fas' : 'far'} fa-star"></i></button>
            </li>`;
        }).join('');
        $('#db-res-more').hidden = pubs.length <= state.resLimit;
    }

    // ----------------------------------------------------------- watchlist
    function findPinnable(id) {
        const feed = state.feed || {};
        if (id.startsWith('cal:')) {
            const c = (feed.calendar || []).find(x => calId(x) === id);
            return c && { id, kind: 'cal', title_en: c.en, title_fr: c.fr, url_en: c.url_en, url_fr: c.url_fr, date: c.date, approx: c.approx || null };
        }
        const p = (feed.publications || []).find(x => pubId(x) === id);
        return p && { id, kind: 'pub', title_en: p.title_en, title_fr: p.title_fr, url_en: p.url_en, url_fr: p.url_fr, date: p.date };
    }

    function togglePin(id) {
        const i = state.watchlist.findIndex(w => w.id === id);
        if (i >= 0) { state.watchlist.splice(i, 1); toast(t('toast_unpinned')); }
        else { const item = findPinnable(id); if (!item) return; state.watchlist.unshift(item); toast(t('toast_pinned')); }
        store.set('watchlist', state.watchlist);
        renderCalendar(); renderResearch(); renderWatchlist(); renderChecklist();
    }

    function renderWatchlist() {
        const list = $('#db-wl-list');
        if (!state.watchlist.length) { list.innerHTML = `<li><div class="db-empty"><i class="far fa-star big" aria-hidden="true"></i>${esc(t('wl_empty'))}</div></li>`; return; }
        const now = new Date();
        list.innerHTML = state.watchlist.map(w => {
            const d = parseDay(w.date);
            let meta = w.approx || fmtDate(d);
            if (w.kind === 'cal' && d) { const diff = dayDiff(d, now); meta += ' · ' + (diff === 0 ? t('today') : diff > 0 ? t('in_d', { n: diff }) : t('ago_d', { n: -diff })); }
            return `<li class="db-pub">
                <div class="db-act-ico" aria-hidden="true"><i class="${w.kind === 'cal' ? 'far fa-calendar' : 'far fa-file-lines'}"></i></div>
                <div class="db-pub-body"><a href="${esc(w['url_' + LANG])}">${esc(w['title_' + LANG])}</a><div class="db-pub-meta">${esc(meta)}</div></div>
                <button class="db-icon-btn on" type="button" data-pin="${esc(w.id)}" aria-label="${esc(t('unpin'))}" title="${esc(t('unpin'))}"><i class="fas fa-star"></i></button>
            </li>`;
        }).join('');
    }

    // ---------------------------------------------------------- simulations
    function summarizeResult(r) {
        if (r == null) return '—';
        if (typeof r === 'string') { try { r = JSON.parse(r); } catch (e) { return r.slice(0, 80); } }
        if (typeof r !== 'object') return String(r);
        const parts = [];
        for (const [k, v] of Object.entries(r)) {
            if (v == null || typeof v === 'object') continue;
            parts.push(`${humanize(k)}: ${typeof v === 'number' ? fmtNum(v, 2) : String(v).slice(0, 40)}`);
            if (parts.length === 2) break;
        }
        return parts.join(' · ') || '—';
    }

    function filteredSims() {
        const q = norm(state.simQuery);
        return state.sims.filter(s => !q || norm(s.name + ' ' + s.type).includes(q))
            .sort((a, b) => ((a.date || 0) - (b.date || 0)) * (state.simSortAsc ? 1 : -1));
    }

    function renderSims() {
        const body = $('#db-sim-body');
        const wrap = $('#db-sim-wrap');
        const empty = $('#db-sim-empty');
        if (!state.sims.length) { wrap.hidden = true; empty.hidden = false; $('#db-sim-tools').hidden = true; return; }
        wrap.hidden = false; empty.hidden = true; $('#db-sim-tools').hidden = false;
        const rows = filteredSims();
        $('#db-sim-sort').setAttribute('aria-sort', state.simSortAsc ? 'ascending' : 'descending');
        $('#db-sim-sort i').className = state.simSortAsc ? 'fas fa-arrow-up' : 'fas fa-arrow-down';
        body.innerHTML = rows.length ? rows.slice(0, state.simLimit).map(s => `<tr>
            <td style="white-space:nowrap">${esc(fmtDate(s.date))}</td>
            <td><strong style="font-weight:600">${esc(s.name)}</strong>${s.local ? ` <span class="db-jur">${esc(t('local_badge'))}</span>` : ''}</td>
            <td>${esc(humanize(s.type))}</td>
            <td style="color:var(--db-text-2)">${esc(summarizeResult(s.results))}</td>
        </tr>`).join('') : `<tr><td colspan="4" style="color:var(--db-text-3)">${esc(t('sim_none'))}</td></tr>`;
        $('#db-sim-more').hidden = rows.length <= state.simLimit;
    }

    // ------------------------------------------------------------- activity
    function pageTitle(url) {
        const file = String(url || '').split('/').pop().replace(/\.html$/, '');
        const tool = TOOLS.find(x => x.href.endsWith(file + '.html'));
        return tool ? tool[LANG][0] : humanize(file || 'index');
    }

    function renderActivity() {
        const ev = [];
        state.quiz.forEach(r => ev.push({ d: r.date, icon: 'fa-award', title: t('act_quiz'), sub: `${levelName(r.type)} · ${fmtNum(r.score, 0)}%` }));
        state.sims.forEach(s => s.date && ev.push({ d: s.date, icon: 'fa-flask-vial', title: t('act_sim'), sub: s.name }));
        state.activity.forEach(a => a.date && ev.push({ d: a.date, icon: 'fa-book-open', title: `${t('act_page')} : ${pageTitle(a.page)}`.replace(' :', LANG === 'fr' ? ' :' : ':'), sub: fmtDuration(a.seconds), day: true }));
        ev.sort((a, b) => b.d - a.d);
        const list = $('#db-act-list');
        if (!ev.length) { list.innerHTML = `<li><div class="db-empty"><i class="fas fa-wave-square big" aria-hidden="true"></i>${esc(t('act_empty'))}</div></li>`; return; }
        list.innerHTML = ev.slice(0, 14).map(e => `<li class="db-act"><div class="db-act-ico" aria-hidden="true"><i class="fas ${e.icon}"></i></div><div class="db-act-body">${esc(e.title)}<small>${esc(e.sub)} · ${esc(e.day ? fmtDate(e.d) : fmtDateTime(e.d))}</small></div></li>`).join('');
    }

    // ---------------------------------------------------------------- tools
    function renderTools() {
        $('#db-tools').innerHTML = TOOLS.map(tool => {
            const ok = hasFeature(tool.feature);
            const [name, desc] = tool[LANG];
            return `<a class="db-tool ${ok ? '' : 'locked'}" href="${ok ? esc(tool.href) : 'pricing.html'}">
                <span class="ico" aria-hidden="true"><i class="fas ${tool.icon}"></i></span>
                <span><strong>${esc(name)}</strong><small>${esc(ok ? desc : t('locked'))}</small></span>
                ${ok ? '' : `<i class="fas fa-lock lock" aria-label="${esc(t('locked'))}"></i>`}
            </a>`;
        }).join('');
    }

    // ------------------------------------------------------ reports / audit
    function renderReports() {
        const passed = state.quiz.some(r => r.passed);
        const paid = isPaid() || hasFeature('ORG_MANAGEMENT');
        const item = (href, icon, title, sub, ok, extra, lockedHref) => `<li><a href="${ok ? esc(href) : esc(lockedHref || 'pricing.html')}" ${extra || ''} class="db-tool ${ok ? '' : 'locked'}" style="min-height:0">
            <span class="ico" aria-hidden="true"><i class="fas ${icon}"></i></span><span><strong>${esc(title)}</strong><small>${esc(sub)}</small></span>${ok ? '' : '<i class="fas fa-lock lock" aria-hidden="true"></i>'}</a></li>`;
        $('#db-reports').innerHTML =
            item('report.html', 'fa-file-pdf', t('r_pdf'), paid ? t('r_pdf_s') : t('locked'), paid, 'data-report="1"') +
            item('report.html?mode=deck', 'fa-display', t('r_deck'), paid ? t('r_deck_s') : t('locked'), paid, 'data-report="1"') +
            item('certificate.html', 'fa-certificate', t('r_cert'), passed ? t('r_cert_ok') : t('r_cert_s'), passed || !!(state.profile && state.profile.is_master), '', 'quiz.html');
        $('#db-reports-lock').hidden = paid;
    }

    async function renderAudit() {
        const box = $('#db-audit');
        const lockBox = $('#db-audit-lock');
        const allowed = hasFeature('AUDIT_VIEW');
        $('#db-audit-actions').hidden = !allowed;
        if (!allowed) { box.innerHTML = ''; lockBox.hidden = false; return; }
        lockBox.hidden = true;
        let logs = [];
        try { logs = window.AuditLogger ? (await window.AuditLogger.getLogs(state.tier)) || [] : []; } catch (e) { logs = []; }
        state.auditLogs = logs;
        if (!logs.length) { box.innerHTML = `<div class="db-empty"><i class="fas fa-fingerprint big" aria-hidden="true"></i>${esc(t('aud_empty'))}</div>`; return; }
        box.innerHTML = `<div class="db-table-wrap db-scroll" style="max-height:300px"><table class="db-table"><thead><tr><th>${esc(t('date'))}</th><th>Action</th><th>Hash</th></tr></thead><tbody>${logs.slice(0, 25).map(l => `<tr><td style="white-space:nowrap">${esc(fmtDateTime(parseDay(l.timestamp)))}</td><td>${esc(humanize(String(l.action || '').toLowerCase()))}</td><td class="num" style="text-align:left">${esc(String(l.node_hash || '').slice(0, 12))}…</td></tr>`).join('')}</tbody></table></div>`;
    }

    // ---------------------------------------------------------------- exports
    function exportQuiz() {
        if (!state.quiz.length) return toast(t('toast_nodata'));
        download(`dcm-core-assessments-${new Date().toISOString().slice(0, 10)}.csv`, toCSV([[t('date'), t('module'), t('score') + ' (%)', t('result'), 'Duration (s)'], ...state.quiz.map(r => [r.date.toISOString().slice(0, 10), levelName(r.type), r.score, r.passed ? t('passed') : t('failed'), r.duration || ''])]), 'text/csv;charset=utf-8');
        toast(t('toast_exported')); audit('DATA_EXPORT', { kind: 'assessments' });
    }
    function exportSims() {
        if (!state.sims.length) return toast(t('toast_nodata'));
        download(`dcm-core-simulations-${new Date().toISOString().slice(0, 10)}.csv`, toCSV([[t('date'), t('scenario'), t('type'), t('result')], ...filteredSims().map(s => [s.date ? s.date.toISOString().slice(0, 10) : '', s.name, s.type, summarizeResult(s.results)])]), 'text/csv;charset=utf-8');
        toast(t('toast_exported')); audit('DATA_EXPORT', { kind: 'simulations' });
    }
    function exportCalendar() {
        const items = ((state.feed && state.feed.calendar) || []).filter(c => dayDiff(parseDay(c.date), new Date()) >= 0);
        if (!items.length) return toast(t('toast_nodata'));
        download('dcm-core-regulatory-calendar.ics', icsFor(items), 'text/calendar;charset=utf-8');
        toast(t('toast_exported'));
    }
    function exportAll() {
        const data = {
            exported_at: new Date().toISOString(), account: state.profile ? { email: state.profile.email, plan: state.tier } : null, source: state.source,
            assessments: state.quiz, simulations: state.sims, activity: state.activity, watchlist: state.watchlist, notes: store.get('notes', '')
        };
        download(`dcm-core-dashboard-${new Date().toISOString().slice(0, 10)}.json`, JSON.stringify(data, null, 2), 'application/json');
        toast(t('toast_exported')); audit('DATA_EXPORT', { kind: 'all' });
    }
    function exportAudit() {
        const logs = state.auditLogs || [];
        if (!logs.length) return toast(t('toast_nodata'));
        download(`dcm-core-audit-trail-${new Date().toISOString().slice(0, 10)}.csv`, toCSV([['timestamp', 'action', 'severity', 'node_hash', 'prev_hash'], ...logs.map(l => [l.timestamp, l.action, l.severity, l.node_hash, l.prev_hash])]), 'text/csv;charset=utf-8');
        toast(t('toast_exported'));
    }

    // -------------------------------------------------------- command palette
    const SECTIONS = [
        { id: 'overview', icon: 'fa-gauge', key: 'sec_overview' }, { id: 'progress', icon: 'fa-chart-line', key: 'prog_title' },
        { id: 'calendar', icon: 'fa-calendar', key: 'cal_title' }, { id: 'market', icon: 'fa-chart-bar', key: 'mk_title' },
        { id: 'research', icon: 'fa-newspaper', key: 'res_title' }, { id: 'watchlist', icon: 'fa-star', key: 'wl_title' },
        { id: 'simulations', icon: 'fa-table', key: 'sim_title' }, { id: 'tools', icon: 'fa-toolbox', key: 'tools_title' },
        { id: 'workspace', icon: 'fa-file-signature', key: 'sec_ws' }
    ];

    function paletteItems(query) {
        const q = norm(query).split(/\s+/).filter(Boolean);
        const match = (s) => q.every(w => norm(s).includes(w));
        const out = [];
        const actions = [
            { title: t('exp_all'), icon: 'fa-download', run: exportAll }, { title: t('exp_cal'), icon: 'fa-calendar-plus', run: exportCalendar },
            { title: t('exp_quiz'), icon: 'fa-file-csv', run: exportQuiz }, { title: t('exp_print'), icon: 'fa-print', run: () => window.print() }
        ];
        const add = (grp, arr, limit) => { const m = arr.filter(i => !q.length || match(i.title + ' ' + (i.hint || ''))).slice(0, limit); if (m.length) out.push({ grp }, ...m); };
        add(t('pal_sections'), SECTIONS.map(s => ({ title: t(s.key), icon: s.icon, href: '#' + s.id })), q.length ? 5 : 4);
        add(t('pal_tools'), TOOLS.filter(x => hasFeature(x.feature)).map(x => ({ title: x[LANG][0], hint: x[LANG][1], icon: x.icon, href: x.href })), q.length ? 8 : 5);
        add(t('pal_actions'), actions, 4);
        add(t('pal_cal'), ((state.feed && state.feed.calendar) || []).map(c => ({ title: c[LANG], hint: c.jur + ' ' + c.date, icon: 'fa-calendar', href: c['url_' + LANG], meta: c.approx || fmtDate(parseDay(c.date)) })), q.length ? 6 : 3);
        add(t('pal_pubs'), ((state.feed && state.feed.publications) || []).map(p => ({ title: p['title_' + LANG], hint: p.section, icon: 'fa-file-lines', href: p['url_' + LANG], meta: fmtDate(parseDay(p.date)) })), q.length ? 10 : 4);
        return out;
    }

    let palIndex = 0, palItems = [];
    function renderPalette() {
        const ul = $('#db-pal-list');
        palItems = paletteItems($('#db-pal-input').value);
        const sel = palItems.filter(i => !i.grp);
        palIndex = Math.min(palIndex, Math.max(0, sel.length - 1));
        if (!sel.length) { ul.innerHTML = `<li class="grp">${esc(t('pal_none'))}</li>`; return; }
        let k = -1;
        ul.innerHTML = palItems.map(i => {
            if (i.grp) return `<li class="grp" role="presentation">${esc(i.grp)}</li>`;
            k++;
            return `<li role="option" aria-selected="${k === palIndex}"><a href="${esc(i.href || '#')}" data-k="${k}" class="${k === palIndex ? 'active' : ''}" id="pal-opt-${k}"><i class="fas ${i.icon}" aria-hidden="true"></i><span>${esc(i.title)}</span>${i.meta ? `<small>${esc(i.meta)}</small>` : ''}</a></li>`;
        }).join('');
        $('#db-pal-input').setAttribute('aria-activedescendant', 'pal-opt-' + palIndex);
        const act = ul.querySelector('a.active'); if (act) act.scrollIntoView({ block: 'nearest' });
    }
    function openPalette() {
        const bd = $('#db-palette'); bd.classList.add('open'); bd.setAttribute('aria-hidden', 'false');
        const inp = $('#db-pal-input'); inp.value = ''; palIndex = 0; renderPalette(); setTimeout(() => inp.focus(), 10);
    }
    function closePalette() { const bd = $('#db-palette'); bd.classList.remove('open'); bd.setAttribute('aria-hidden', 'true'); $('#db-search').focus(); }
    function runPalette(k) {
        const item = palItems.filter(i => !i.grp)[k];
        if (!item) return;
        closePalette();
        if (item.run) return item.run();
        if (item.href.startsWith('#')) return focusSection(item.href.slice(1));
        window.location.href = item.href;
    }

    function focusSection(id) {
        const el = document.getElementById(id);
        if (!el) return;
        el.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
        const card = el.classList.contains('db-card') ? el : el.querySelector('.db-card');
        if (card) { card.classList.remove('flash'); void card.offsetWidth; card.classList.add('flash'); }
    }

    // -------------------------------------------------------------- events
    function bindEvents() {
        document.addEventListener('click', (e) => {
            const pin = e.target.closest('[data-pin]'); if (pin) { e.preventDefault(); togglePin(pin.dataset.pin); return; }
            const ics = e.target.closest('[data-ics]');
            if (ics) { const c = ((state.feed && state.feed.calendar) || []).find(x => calId(x) === ics.dataset.ics); if (c) { download('dcm-core-' + c.date + '.ics', icsFor([c]), 'text/calendar;charset=utf-8'); toast(t('toast_exported')); } return; }
            const read = e.target.closest('[data-read]'); if (read && !state.read.includes(read.dataset.read)) { state.read.push(read.dataset.read); store.set('read', state.read.slice(-300)); }
            if (e.target.closest('[data-report]')) store.set('report_opened', true);
            if (e.target.closest('[data-pricing]') || e.target.closest('a[href="pricing.html"]')) store.set('pricing_seen', true);
            const hashLink = e.target.closest('a[href^="#"]');
            if (hashLink && hashLink.getAttribute('href').length > 1 && !hashLink.closest('#db-palette')) { e.preventDefault(); focusSection(hashLink.getAttribute('href').slice(1)); }
            const menuBtn = e.target.closest('[data-menu]');
            $$('.db-menu-list.open').forEach(m => { if (!menuBtn || m.id !== menuBtn.dataset.menu) { m.classList.remove('open'); const b = $(`[data-menu="${m.id}"]`); if (b) b.setAttribute('aria-expanded', 'false'); } });
            if (menuBtn) { const m = document.getElementById(menuBtn.dataset.menu); const open = m.classList.toggle('open'); menuBtn.setAttribute('aria-expanded', String(open)); if (open) { const f = m.querySelector('a,button'); if (f) f.focus(); } }
        });

        $('#db-exp-quiz').addEventListener('click', exportQuiz);
        $('#db-exp-sims').addEventListener('click', exportSims);
        $('#db-exp-cal').addEventListener('click', exportCalendar);
        $('#db-exp-all').addEventListener('click', exportAll);
        $('#db-exp-print').addEventListener('click', () => window.print());
        $('#db-cal-ics').addEventListener('click', exportCalendar);
        $('#db-sim-csv').addEventListener('click', exportSims);
        $('#db-audit-csv').addEventListener('click', exportAudit);

        const seg = (sel, key, fn) => $$(sel + ' button').forEach(b => b.addEventListener('click', () => {
            $$(sel + ' button').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
            state[key] = b.dataset.v; store.set(key, b.dataset.v); fn();
        }));
        seg('#db-period', 'period', renderProgress);
        seg('#db-cal-mode', 'calMode', renderCalendar);
        seg('#db-cal-jur', 'calJur', renderCalendar);
        seg('#db-res-filter', 'resFilter', () => { state.resLimit = 8; renderResearch(); });
        seg('#db-wl-tabs', 'wlTab', () => { $('#db-wl-pane').hidden = state.wlTab === 'notes'; $('#db-notes-pane').hidden = state.wlTab !== 'notes'; });

        $('#db-res-more').addEventListener('click', () => { state.resLimit += 8; renderResearch(); });
        $('#db-sim-more').addEventListener('click', () => { state.simLimit += 10; renderSims(); });
        $('#db-sim-search').addEventListener('input', (e) => { state.simQuery = e.target.value; state.simLimit = 10; renderSims(); });
        $('#db-sim-sort').addEventListener('click', () => { state.simSortAsc = !state.simSortAsc; renderSims(); });

        const notes = $('#db-notes'); const status = $('#db-notes-status');
        notes.value = store.get('notes', '');
        let timer;
        notes.addEventListener('input', () => { status.textContent = t('notes_saving'); clearTimeout(timer); timer = setTimeout(() => { store.set('notes', notes.value); status.textContent = t('notes_saved'); }, 500); });

        // Palette
        $('#db-search').addEventListener('click', openPalette);
        $('#db-pal-input').addEventListener('input', () => { palIndex = 0; renderPalette(); });
        $('#db-pal-input').addEventListener('keydown', (e) => {
            const n = palItems.filter(i => !i.grp).length;
            if (e.key === 'ArrowDown') { e.preventDefault(); palIndex = (palIndex + 1) % Math.max(n, 1); renderPalette(); }
            else if (e.key === 'ArrowUp') { e.preventDefault(); palIndex = (palIndex - 1 + n) % Math.max(n, 1); renderPalette(); }
            else if (e.key === 'Enter') { e.preventDefault(); runPalette(palIndex); }
        });
        $('#db-pal-list').addEventListener('click', (e) => { const a = e.target.closest('a[data-k]'); if (a) { e.preventDefault(); runPalette(Number(a.dataset.k)); } });
        $('#db-palette').addEventListener('click', (e) => { if (e.target.id === 'db-palette') closePalette(); });
        document.addEventListener('keydown', (e) => {
            const typing = /input|textarea|select/i.test((document.activeElement || {}).tagName || '') || (document.activeElement && document.activeElement.isContentEditable);
            if ((e.key === 'k' && (e.metaKey || e.ctrlKey)) || (e.key === '/' && !typing)) { e.preventDefault(); openPalette(); }
            else if (e.key === 'Escape') {
                if ($('#db-palette').classList.contains('open')) closePalette();
                $$('.db-menu-list.open').forEach(m => m.classList.remove('open'));
                closeSidebar();
            }
        });

        // Mobile sidebar
        $('#db-menu-btn').addEventListener('click', () => { const sb = $('.sidebar'); const open = !sb.classList.contains('active'); sb.classList.toggle('active', open); $('#db-backdrop').classList.toggle('open', open); $('#db-menu-btn').setAttribute('aria-expanded', String(open)); });
        $('#db-backdrop').addEventListener('click', closeSidebar);
        let rt; window.addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => Object.values(state.charts).forEach(c => c && c.resize()), 150); });
    }
    function closeSidebar() { const sb = $('.sidebar'); if (sb) sb.classList.remove('active'); const bd = $('#db-backdrop'); if (bd) bd.classList.remove('open'); const b = $('#db-menu-btn'); if (b) b.setAttribute('aria-expanded', 'false'); }

    function restorePrefs() {
        const pick = (sel, key, def) => { const v = store.get(key, def); state[key] = v; $$(sel + ' button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.v === v))); };
        pick('#db-period', 'period', '90'); pick('#db-cal-mode', 'calMode', 'upcoming'); pick('#db-cal-jur', 'calJur', 'all'); pick('#db-res-filter', 'resFilter', 'all'); pick('#db-wl-tabs', 'wlTab', 'watchlist');
        $('#db-wl-pane').hidden = state.wlTab === 'notes'; $('#db-notes-pane').hidden = state.wlTab !== 'notes';
    }

    // Deep links from the sidebar (dashboard.html?tab=… and #anchors)
    const TAB_MAP = { admin: 'workspace', reports: 'workspace', validation: 'tools', audit: 'workspace', risk: 'calendar' };
    window.DashboardEngine = window.DashboardEngine || {
        __version: '5.0',
        applyRoleVisibility() { },
        handleTabSwitching(tab) { focusSection(TAB_MAP[tab] || tab); }
    };

    // ---------------------------------------------------------------- boot
    async function boot() {
        applyStaticText();
        bindEvents();
        restorePrefs();
        state.prevVisit = store.get('last_visit', null);

        const profile = window.DCM_AUTH ? await window.DCM_AUTH.catch(() => null) : (window.SessionManager && window.SessionManager.getCurrentUser());
        if (!profile) return; // the auth guard is redirecting to login
        state.profile = profile;
        const tier = String(profile.subscription_tier || 'free').toLowerCase();
        const paidActive = String(profile.subscription_status || 'active').toLowerCase() === 'active';
        state.tier = profile.is_master ? 'enterprise' : (['pro', 'enterprise'].includes(tier) && paidActive ? tier : 'free');
        document.body.dataset.tier = state.tier;

        renderHeader();
        await Promise.all([loadUserData(), loadFeed()]);
        renderStatus(); renderKPIs(); renderChecklist(); renderProgress(); renderCompetency();
        renderCalendar(); renderMarket(); renderResearch(); renderWatchlist(); renderSims(); renderActivity();
        renderTools(); renderReports(); renderAudit();
        $$('.db-skel-wrap').forEach(el => el.remove());
        document.body.classList.add('db-ready');

        const params = new URLSearchParams(location.search);
        const target = (params.get('tab') && (TAB_MAP[params.get('tab')] || params.get('tab'))) || location.hash.replace('#', '');
        if (target && document.getElementById(TAB_MAP[target] || target)) setTimeout(() => focusSection(TAB_MAP[target] || target), 200);

        store.set('last_visit', new Date().toISOString());
        if (window.MarketTicker && typeof window.MarketTicker.initTicker === 'function') window.MarketTicker.initTicker();
    }

    // Earlier dashboard versions tried to register a cache-first service worker under /en/ or /fr/.
    // Remove any such registration so members always receive the current dashboard.
    try {
        if ('serviceWorker' in navigator) {
            navigator.serviceWorker.getRegistrations().then(regs => regs.forEach(r => {
                if (/\/(en|fr)\/$/.test(new URL(r.scope).pathname)) r.unregister();
            })).catch(() => { });
        }
    } catch (e) { /* not supported */ }

    // The onboarding checklist replaces the generic welcome toast on this page.
    if (window.SessionManager) window.SessionManager.checkAndShowNotifications = function () { };

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
    else boot();
})();
