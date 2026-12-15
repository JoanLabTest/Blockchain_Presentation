/**
 * DCM Core Institute - Narrative Engine
 * Transforms GTSR quantitative data into a continuous sequence of Bloomberg-style market insights.
 */

class NarrativeEngine {
    constructor() {
        this.containerId = 'market-narrative-strip';
        this.container = document.getElementById(this.containerId);
        
        // Wait for container to be ready if called in head
        if (!this.container) {
            window.addEventListener('DOMContentLoaded', () => this.init());
        } else {
            this.init();
        }
    }

    init() {
        this.container = document.getElementById(this.containerId);
        if (!this.container) return;

        this.renderStrip();
    }

    generatePhrases() {
        // Dated, sourced facts only (updated 15 Dec 2026). No generated claims.
        const fr = (document.documentElement.lang || '').toLowerCase().startsWith('fr');
        return fr ? [
            "RWA TOKENISÉS ≈ 39,2 MD$ HORS STABLECOINS (NOV. 2026, RWA.XYZ)",
            "BONS DU TRÉSOR US TOKENISÉS ≈ 14,1 MD$ (NOV. 2026, RWA.XYZ)",
            "OFFRE DE STABLECOINS ≈ 281 MD$ (30 NOV. 2026, STABLECOIN BEAT)",
            "ACTIONS TOKENISÉES ≈ 1,6 MD$ (JUIN 2026, BERNSTEIN)",
            "MICA PLEINEMENT APPLICABLE DEPUIS LE 30 DÉC. 2024",
            "SEC : EXEMPTION INNOVATION POUR LES ACTIONS TOKENISÉES (17 SEPT. 2026)",
            "UE : RÈGLEMENT-LIVRAISON EN T+1 LE 11 OCT. 2027"
        ] : [
            "TOKENIZED RWA ≈ $39.2B EXCL. STABLECOINS (NOV 2026, RWA.XYZ)",
            "TOKENIZED US TREASURIES ≈ $14.1B (NOV 2026, RWA.XYZ)",
            "STABLECOIN SUPPLY ≈ $281B (30 NOV 2026, STABLECOIN BEAT)",
            "TOKENIZED STOCKS ≈ $1.6B (JUNE 2026, BERNSTEIN)",
            "MICA FULLY APPLICABLE SINCE 30 DEC 2024",
            "SEC INNOVATION EXEMPTION FOR TOKENIZED STOCKS (17 SEP 2026)",
            "EU MOVES TO T+1 SETTLEMENT ON 11 OCT 2027"
        ];
    }

    renderStrip() {
        const phrases = this.generatePhrases();
        
        // Construct the CSS animation content
        // We duplicate the phrases to create a seamless infinite scroll loop
        const innerHTML = phrases.map(p => `
            <div class="narrative-item">
                <span class="narrative-bullet">■</span>
                <span class="narrative-text">${p}</span>
            </div>
        `).join('') + phrases.map(p => `
            <div class="narrative-item" aria-hidden="true">
                <span class="narrative-bullet">■</span>
                <span class="narrative-text">${p}</span>
            </div>
        `).join('');

        this.container.innerHTML = `
            <div class="narrative-track">
                ${innerHTML}
            </div>
        `;

        this.applyStyles();
    }

    applyStyles() {
        if (document.getElementById('narrative-engine-styles')) return;

        const style = document.createElement('style');
        style.id = 'narrative-engine-styles';
        style.innerHTML = `
            .narrative-strip {
                background: #020617;
                border-bottom: 1px solid rgba(59, 130, 246, 0.3);
                border-top: 1px solid rgba(59, 130, 246, 0.3);
                height: 40px;
                width: 100%;
                overflow: hidden;
                position: relative;
                display: flex;
                align-items: center;
                white-space: nowrap;
                z-index: 9998;
            }

            .narrative-strip::before,
            .narrative-strip::after {
                content: '';
                position: absolute;
                top: 0;
                width: 150px;
                height: 100%;
                z-index: 2;
                pointer-events: none;
            }

            .narrative-strip::before {
                left: 0;
                background: linear-gradient(to right, #020617, transparent);
            }

            .narrative-strip::after {
                right: 0;
                background: linear-gradient(to left, #020617, transparent);
            }

            .narrative-track {
                display: inline-flex;
                animation: narrative-scroll 60s linear infinite;
            }
            
            .narrative-track:hover {
                animation-play-state: paused;
            }

            .narrative-item {
                display: inline-flex;
                align-items: center;
                padding: 0 40px;
                font-family: 'JetBrains Mono', monospace;
                font-size: 11px;
                font-weight: 700;
                letter-spacing: 1px;
                color: #e2e8f0;
            }

            .narrative-bullet {
                color: #10b981; /* Neon green signaling */
                margin-right: 15px;
                font-size: 8px;
                animation: blink-soft 2s infinite;
            }

            .narrative-text {
                text-shadow: 0 0 10px rgba(59, 130, 246, 0.2);
            }

            @keyframes narrative-scroll {
                0% { transform: translateX(0); }
                100% { transform: translateX(-50%); }
            }

            @keyframes blink-soft {
                0%, 100% { opacity: 1; text-shadow: 0 0 8px #10b981; }
                50% { opacity: 0.4; text-shadow: none; }
            }
        `;
        document.head.appendChild(style);
    }
}

// Instantiate globally
window.narrativeEngine = new NarrativeEngine();
