/**
 * DCM Core Institute - Market Snapshot Engine
 * Shows a short feed of dated, sourced market figures. Each item opens a side
 * panel with the figure, its date and its source. No live data, no generated
 * values: update the FACTS list when new figures are published.
 */

(function () {
    const isFR = document.documentElement.lang === 'fr' || window.location.pathname.includes('/fr/');
    const L = (en, fr) => (isFR ? fr : en);

    const RWA_UPDATE = isFR
        ? '/fr/observatory/rwa-mise-a-jour-marche-novembre-2026.html'
        : '/en/observatory/rwa-market-update-november-2026.html';
    const BERNSTEIN = 'https://www.theblock.co/news/markets/2026-06-22-tokenized-rwa-market-cap-rises-51-billion-industry-races-define-equity-tokenization-model-bernstein-405578';

    const FACTS = [
        {
            id: 'rwa-total',
            name: L('Tokenized RWA (excl. stablecoins)', 'RWA tokenisés (hors stablecoins)'),
            value: L('≈ $39.2B', '≈ 39,2 Md$'),
            date: L('Nov 2026', 'nov. 2026'),
            source: 'RWA.xyz',
            url: RWA_UPDATE,
            note: L('Market value of tokenized real-world assets tracked by RWA.xyz, excluding stablecoins.',
                    'Valeur de marché des actifs réels tokenisés suivis par RWA.xyz, hors stablecoins.')
        },
        {
            id: 'ust',
            name: L('Tokenized US Treasuries', 'Bons du Trésor US tokenisés'),
            value: L('≈ $14.1B', '≈ 14,1 Md$'),
            date: L('Nov 2026', 'nov. 2026'),
            source: 'RWA.xyz',
            url: RWA_UPDATE,
            note: L('Tokenized US Treasury and cash-equivalent products.',
                    'Produits tokenisés adossés à des bons du Trésor US et équivalents de trésorerie.')
        },
        {
            id: 'buidl',
            name: 'BlackRock BUIDL',
            value: L('$2.95B', '2,95 Md$'),
            date: L('Nov 2026', 'nov. 2026'),
            source: 'RWA.xyz',
            url: RWA_UPDATE,
            note: L('Tokenized money market fund issued with Securitize.',
                    'Fonds monétaire tokenisé émis avec Securitize.')
        },
        {
            id: 'stablecoins',
            name: L('Stablecoin supply', 'Offre de stablecoins'),
            value: L('≈ $281B', '≈ 281 Md$'),
            date: L('30 Nov 2026', '30 nov. 2026'),
            source: 'Stablecoin Beat',
            url: null,
            note: L('Total supply of stablecoins in circulation.',
                    'Offre totale de stablecoins en circulation.')
        },
        {
            id: 'stocks',
            name: L('Tokenized stocks', 'Actions tokenisées'),
            value: L('≈ $1.6B', '≈ 1,6 Md$'),
            date: L('June 2026', 'juin 2026'),
            source: 'Bernstein (via The Block)',
            url: BERNSTEIN,
            note: L('Market value of tokenized stocks, according to Bernstein.',
                    'Valeur de marché des actions tokenisées, selon Bernstein.')
        }
    ];

    const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

    class MarketSnapshotEngine {
        constructor() {
            this.database = FACTS;
            this.currentEventIndex = 0;
            this.panel = null;
            if (document.readyState === 'loading') {
                document.addEventListener('DOMContentLoaded', () => this.onReady());
            } else {
                this.onReady();
            }
        }

        onReady() {
            const feed = document.getElementById('market-activity-feed');
            if (!feed) return;
            this.renderFeed(feed);
            this.startCycling(feed);
        }

        renderFeed(feed) {
            feed.innerHTML = '';
            this.database.forEach((f, i) => {
                const el = document.createElement('div');
                el.className = 'activity-event' + (i === 0 ? ' active' : '');
                el.innerHTML = `
                    <div class="event-meta">
                        <span class="event-label">${L('KEY FIGURE', 'CHIFFRE CLÉ')}</span>
                        <span class="event-time">${esc(f.date)}</span>
                    </div>
                    <div class="event-content" role="button" tabindex="0">
                        <span class="event-asset">${esc(f.name)}</span>
                        <span class="event-divider">/</span>
                        <span class="event-value">${esc(f.value)}</span>
                        <span class="event-divider">/</span>
                        <span class="event-infra">${esc(f.source)}</span>
                        <i class="fas fa-arrow-right-long event-arrow"></i>
                    </div>`;
                const content = el.querySelector('.event-content');
                content.addEventListener('click', () => this.drillDown(f.id));
                content.addEventListener('keydown', (e) => { if (e.key === 'Enter') this.drillDown(f.id); });
                feed.appendChild(el);
            });
        }

        startCycling(feed) {
            const events = feed.querySelectorAll('.activity-event');
            if (events.length <= 1) return;
            setInterval(() => {
                events[this.currentEventIndex].classList.remove('active');
                this.currentEventIndex = (this.currentEventIndex + 1) % events.length;
                events[this.currentEventIndex].classList.add('active');
            }, 5000);
        }

        ensurePanel() {
            if (this.panel) return;
            this.panel = document.createElement('div');
            this.panel.id = 'terminal-side-panel';
            this.panel.className = 'terminal-panel';
            this.panel.innerHTML = `
                <div class="panel-header">
                    <span class="panel-mono">${L('KEY FIGURE', 'CHIFFRE CLÉ')}</span>
                    <button class="panel-close" aria-label="${L('Close', 'Fermer')}">&times;</button>
                </div>
                <div id="panel-content" class="panel-scroll-area"></div>`;
            this.panel.querySelector('.panel-close').addEventListener('click', () => this.closePanel());
            document.body.appendChild(this.panel);
        }

        drillDown(id) {
            const f = this.database.find((x) => x.id === id);
            if (!f) return;
            this.ensurePanel();
            if (window.gtag) window.gtag('event', 'key_figure_open', { figure_id: id });
            const source = f.url
                ? `<a href="${esc(f.url)}" ${f.url.startsWith('http') ? 'target="_blank" rel="noopener"' : ''} style="color:#93c5fd;">${esc(f.source)}</a>`
                : esc(f.source);
            this.panel.querySelector('#panel-content').innerHTML = `
                <h2 class="panel-title" style="color:#fff; font-size:24px; line-height:1.2;">${esc(f.name)}</h2>
                <p class="panel-subtitle" style="color:var(--accent-obs); font-weight:700; margin-top:10px;">${esc(f.note)}</p>
                <div class="panel-stats-grid" style="margin-top:20px;">
                    <div class="stat-box"><span class="stat-label">${L('VALUE', 'VALEUR')}</span><span class="stat-value highlight">${esc(f.value)}</span></div>
                    <div class="stat-box"><span class="stat-label">${L('AS OF', 'DATE')}</span><span class="stat-value">${esc(f.date)}</span></div>
                </div>
                <div class="panel-data-table">
                    <div class="table-row"><span>Source</span><span class="val">${source}</span></div>
                </div>
                <div style="margin-top:25px; display:grid; gap:10px;">
                    <a href="${isFR ? '/fr/observatory/tokenized-markets.html' : '/en/observatory/tokenized-markets.html'}" class="panel-btn-primary" style="text-align:center; text-decoration:none;">
                        <i class="fas fa-chart-bar"></i> ${L('Market Observatory', 'Observatoire du marché')}
                    </a>
                </div>`;
            this.panel.classList.add('open');
        }

        closePanel() {
            if (this.panel) this.panel.classList.remove('open');
        }
    }

    window.marketActivity = new MarketSnapshotEngine();
})();
