import os
import re

FR_NAVBAR_TEMPLATE = """    <nav class="navbar-pro">
        <a class="nav-brand" href="/fr/">
            <div class="logo-orb"></div>
            <div class="logo-text">DCM <span>Core Institute</span></div>
        </a>

        <div class="nav-pillars">
            <!-- Dimension 1: Research Programs -->
            <div class="pillar-item">
                <a href="/fr/research-programs/" class="pillar-link">Programmes de Recherche</a>
                <div class="mega-dropdown" style="width: 560px;">
                    <div class="dropdown-header">Frameworks & Protocoles</div>
                    <a href="/fr/research/programmable-capital-markets/" class="dropdown-link">
                        <div class="link-icon"><i class="fas fa-microchip" style="color:#3b82f6;"></i></div>
                        <div class="link-text"><span class="link-title">Programmable Capital Markets (PCM)</span><span
                                class="link-desc">Framework conceptuel & Architecture technique</span></div>
                    </a>
                    <a href="/fr/research/digital-debt-capital-markets/" class="dropdown-link">
                        <div class="link-icon"><i class="fas fa-file-contract" style="color:#10b981;"></i></div>
                        <div class="link-text"><span class="link-title">Digital Debt Capital Markets (DDCM)</span><span
                                class="link-desc">Standardisation des émissions obligataires</span></div>
                    </a>
                    <a href="/fr/research/state-of-tokenization-2025.html" class="dropdown-link">
                        <div class="link-icon"><i class="fas fa-file-alt" style="color:#f59e0b;"></i></div>
                        <div class="link-text"><span class="link-title">State of Finance 2025</span><span
                                class="link-desc">Rapport annuel prospectif</span></div>
                    </a>
                    <a href="/fr/research/cryptographic-key-infrastructure.html" class="dropdown-link">
                        <div class="link-icon"><i class="fas fa-key" style="color:#a855f7;"></i></div>
                        <div class="link-text"><span class="link-title">Infrastructure de Clés</span><span
                                class="link-desc">Modèles de garde, HSM/MPC & gouvernance</span></div>
                    </a>

                    <div class="dropdown-header">Programmes Thématiques</div>
                    <a href="/fr/research-programs/cbdc-monetary-architecture.html" class="dropdown-link">
                        <div class="link-icon"><i class="fas fa-university" style="color:#3b82f6;"></i></div>
                        <div class="link-text"><span class="link-title">Monnaie Souveraine & MNBC</span><span
                                class="link-desc">Analyses de gros/détail & géopolitique</span></div>
                    </a>
                    <a href="/fr/research-programs/tokenization-infrastructure.html" class="dropdown-link">
                        <div class="link-icon"><i class="fas fa-link" style="color:#10b981;"></i></div>
                        <div class="link-text"><span class="link-title">Tokenisation & Infrastructure</span><span
                                class="link-desc">Actifs RWA & règlement atomique</span></div>
                    </a>
                    <a href="/fr/research-programs/digital-asset-regulation.html" class="dropdown-link">
                        <div class="link-icon"><i class="fas fa-gavel" style="color:#f59e0b;"></i></div>
                        <div class="link-text"><span class="link-title">Régulation & Conformité</span><span
                                class="link-desc">Analyses MiCA, DORA & LBC/FT</span></div>
                    </a>
                    <a href="/fr/research-programs/programmable-finance.html" class="dropdown-link">
                        <div class="link-icon"><i class="fas fa-code" style="color:#a855f7;"></i></div>
                        <div class="link-text"><span class="link-title">Finance Programmable & DeFi</span><span
                                class="link-desc">Mécanismes de rendement & AMM</span></div>
                    </a>
                    <a href="/fr/research-programs/systemic-crypto-risk.html" class="dropdown-link">
                        <div class="link-icon"><i class="fas fa-exclamation-triangle" style="color:#ef4444;"></i></div>
                        <div class="link-text"><span class="link-title">Risque Systémique & Contagion</span><span
                                class="link-desc">Indice GDARI & stress de liquidité</span></div>
                    </a>
                    <a href="/fr/research-programs/global-tokenization-summit.html" class="dropdown-link">
                        <div class="link-icon"><i class="fas fa-users" style="color:#6366f1;"></i></div>
                        <div class="link-text"><span class="link-title">Sommet de la Tokenisation</span><span
                                class="link-desc">Sommet annuel de l'écosystème</span></div>
                    </a>
                </div>
            </div>

            <!-- Dimension 2: Ecosystem Maps -->
            <div class="pillar-item">
                <a href="#" class="pillar-link">Écosystème</a>
                <div class="mega-dropdown">
                    <div class="dropdown-header">Cartographie Mondiale</div>
                    <a href="/fr/research/ecosystem-map.html" class="dropdown-link">
                        <div class="link-icon"><i class="fas fa-project-diagram" style="color:#8b5cf6;"></i></div>
                        <div class="link-text"><span class="link-title">Institutional Framework Map</span><span
                                class="link-desc">Institutions, régulateurs & initiatives</span></div>
                    </a>
                    <a href="/fr/research/global-map.html" class="dropdown-link">
                        <div class="link-icon"><i class="fas fa-globe-europe" style="color:#6366f1;"></i></div>
                        <div class="link-text"><span class="link-title">Global Tokenized Map</span><span
                                class="link-desc">Acteurs, protocoles & actifs RWA</span></div>
                    </a>
                </div>
            </div>

            <!-- Dimension 3: Standards -->
            <div class="pillar-item">
                <a href="/fr/standards/" class="pillar-link">Standards</a>
                <div class="mega-dropdown">
                    <div class="dropdown-header">Standards Techniques Globaux</div>
                    <a href="/fr/research/programmable-capital-markets/tfic-classification.html" class="dropdown-link">
                        <div class="link-icon"><i class="fas fa-tags" style="color:#8b5cf6;"></i></div>
                        <div class="link-text"><span class="link-title">Classification TFIC</span><span
                                class="link-desc">Classification technique des instruments financiers</span></div>
                    </a>
                    <a href="/fr/standards/tfin-id.html" class="dropdown-link">
                        <div class="link-icon"><i class="fas fa-id-card" style="color:#a78bfa;"></i></div>
                        <div class="link-text"><span class="link-title">Standard TFIN ID</span><span
                                class="link-desc">Spécification du Tokenized Financial Instrument Number</span></div>
                    </a>
                    <div class="dropdown-header">Outils Institutionnels</div>
                    <a href="/fr/standards/blueprints/" class="dropdown-link">
                        <div class="link-icon"><i class="fas fa-layer-group" style="color:#10b981;"></i></div>
                        <div class="link-text"><span class="link-title">Galerie de Blueprints</span><span
                                class="link-desc">Implémentations de référence validées</span></div>
                    </a>
                </div>
            </div>

            <!-- Dimension 4: Observatory -->
            <div class="pillar-item">
                <a href="/fr/observatory/tokenized-markets.html" class="pillar-link">Observatoire</a>
                <div class="mega-dropdown">
                    <div class="dropdown-header">Market Intelligence</div>
                    <a href="/fr/observatory/tokenized-markets.html" class="dropdown-link">
                        <div class="link-icon"><i class="fas fa-chart-line" style="color:#3b82f6;"></i></div>
                        <div class="link-text"><span class="link-title">Markets Observatory</span><span
                                class="link-desc">Monitor de capitalisation & tendances</span></div>
                    </a>
                    <a href="/fr/indices/" class="dropdown-link">
                        <div class="link-icon"><i class="fas fa-compass" style="color:#10b981;"></i></div>
                        <div class="link-text"><span class="link-title">Indices & Benchmarks</span><span
                                class="link-desc">GDARI & Risk Intelligence</span></div>
                    </a>
                    <a href="/fr/observatory/digital-euro-infrastructure.html" class="dropdown-link">
                        <div class="link-icon"><i class="fas fa-euro-sign" style="color:#3b82f6;"></i></div>
                        <div class="link-text"><span class="link-title">Règlements de Gros & Cash</span><span
                                class="link-desc">Trigger Solution, RTGS & rails de règlement DLT</span></div>
                    </a>
                    <a href="/fr/observatory/registre-reglements.html" class="dropdown-link">
                        <div class="link-icon"><i class="fas fa-list-ul" style="color:#10b981;"></i></div>
                        <div class="link-text"><span class="link-title">Registre des Règlements</span><span
                                class="link-desc">Journal de dénouement DLT & cash leg</span></div>
                    </a>
                    <a href="/fr/insights/risk/model-risk-management-blockchain.html" class="dropdown-link">
                        <div class="link-icon"><i class="fas fa-shield-alt" style="color:#ef4444;"></i></div>
                        <div class="link-text"><span class="link-title">Model Risk Management (MRM)</span><span
                                class="link-desc">Gestion du risque de modèle blockchain</span></div>
                    </a>
                </div>
            </div>

            <!-- Dimension 5: Knowledge -->
            <div class="pillar-item">
                <a href="/fr/knowledge/" class="pillar-link">Savoir</a>
                <div class="mega-dropdown">
                    <div class="dropdown-header">Encyclopédie Institutionnelle</div>
                    <a href="/fr/knowledge/" class="dropdown-link">
                        <div class="link-icon"><i class="fas fa-book-open" style="color:#f59e0b;"></i></div>
                        <div class="link-text"><span class="link-title">Knowledge Base</span><span
                                class="link-desc">Glossaire avancé & Concepts clés</span></div>
                    </a>
                    <a href="/fr/methodology/" class="dropdown-link">
                        <div class="link-icon"><i class="fas fa-microscope" style="color:#94a3b8;"></i></div>
                        <div class="link-text"><span class="link-title">Méthodologie</span><span
                                class="link-desc">Standards de recherche DCM</span></div>
                    </a>
                    <a href="/fr/academy/" class="dropdown-link">
                        <div class="link-icon"><i class="fas fa-graduation-cap" style="color:#3b82f6;"></i></div>
                        <div class="link-text"><span class="link-title">Academy</span><span
                                class="link-desc">Formation institutionnelle</span></div>
                    </a>
                    <a href="/fr/policy-briefs/" class="dropdown-link">
                        <div class="link-icon"><i class="fas fa-file-alt" style="color:#10b981;"></i></div>
                        <div class="link-text"><span class="link-title">Policy Briefs</span><span
                                class="link-desc">Briefings réglementaires & notes stratégiques</span></div>
                    </a>
                </div>
            </div>

            <!-- Dimension 6: Network & Institute -->
            <div class="pillar-item">
                <a href="/fr/about.html" class="pillar-link">Institut & Réseau</a>
                <div class="mega-dropdown">
                    <div class="dropdown-header">Organisation & Impact</div>
                    <a href="/fr/about.html" class="dropdown-link">
                        <div class="link-icon"><i class="fas fa-university" style="color:#94a3b8;"></i></div>
                        <div class="link-text"><span class="link-title">À propos du DCM Core</span><span
                                class="link-desc">Mission, Gouvernance & Éthique</span></div>
                    </a>
                    <a href="/fr/a-propos/charte-editoriale.html" class="dropdown-link">
                        <div class="link-icon"><i class="fas fa-scroll" style="color:#94a3b8;"></i></div>
                        <div class="link-text"><span class="link-title">Charte Éditoriale</span><span
                                class="link-desc">Rigueur méthodologique & sourcing</span></div>
                    </a>
                    <a href="/fr/a-propos/carte-architecture.html" class="dropdown-link">
                        <div class="link-icon"><i class="fas fa-sitemap" style="color:#94a3b8;"></i></div>
                        <div class="link-text"><span class="link-title">Carte de l'Architecture</span><span
                                class="link-desc">Index conceptuel des couches de la plateforme</span></div>
                    </a>
                    <a href="/fr/global-forum/" class="dropdown-link">
                        <div class="link-icon"><i class="fas fa-users" style="color:#94a3b8;"></i></div>
                        <div class="link-text"><span class="link-title">Espace Dialogue</span><span
                                class="link-desc">Forum Mondial, Roundtables & Événements</span></div>
                    </a>
                    <a href="/fr/fellowships/" class="dropdown-link">
                        <div class="link-icon"><i class="fas fa-graduation-cap" style="color:#94a3b8;"></i></div>
                        <div class="link-text"><span class="link-title">Communauté</span><span
                                class="link-desc">Fellowships & Alliances stratégiques</span></div>
                    </a>
                </div>
            </div>
        </div>
        <div class="nav-actions">
            <div class="lang-switcher">
                <a href="{self_link}" class="lang-link active" title="Français">🇫🇷 FR</a>
                <a href="{other_link}" class="lang-link" title="English">🇬🇧 EN</a>
            </div>
            <a href="/fr/login.html" class="auth-btn">Auth</a>
            <button class="connect-btn">Connect</button>
        </div>
    </nav>"""

EN_NAVBAR_TEMPLATE = """    <nav class="navbar-pro">
        <a class="nav-brand" href="/en/">
            <div class="logo-orb"></div>
            <div class="logo-text">DCM <span>Core Institute</span></div>
        </a>

        <div class="nav-pillars">
            <!-- Dimension 1: Research Programs -->
            <div class="pillar-item">
                <a href="/en/research-programs/" class="pillar-link">Research Programs</a>
                <div class="mega-dropdown" style="width: 560px;">
                    <div class="dropdown-header">Frameworks & Protocols</div>
                    <a href="/en/research/programmable-capital-markets/" class="dropdown-link">
                        <div class="link-icon"><i class="fas fa-microchip" style="color:#3b82f6;"></i></div>
                        <div class="link-text"><span class="link-title">Programmable Capital Markets (PCM)</span><span
                                class="link-desc">Conceptual framework & technical architecture</span></div>
                    </a>
                    <a href="/en/research/digital-debt-capital-markets/" class="dropdown-link">
                        <div class="link-icon"><i class="fas fa-file-contract" style="color:#10b981;"></i></div>
                        <div class="link-text"><span class="link-title">Digital Debt Capital Markets (DDCM)</span><span
                                class="link-desc">Standardization of digital bond issuance</span></div>
                    </a>
                    <a href="/en/research/state-of-tokenization-2025.html" class="dropdown-link">
                        <div class="link-icon"><i class="fas fa-file-alt" style="color:#f59e0b;"></i></div>
                        <div class="link-text"><span class="link-title">State of Finance 2025</span><span
                                class="link-desc">Annual strategic report</span></div>
                    </a>
                    <a href="/en/research/cryptographic-key-infrastructure.html" class="dropdown-link">
                        <div class="link-icon"><i class="fas fa-key" style="color:#a855f7;"></i></div>
                        <div class="link-text"><span class="link-title">Key Infrastructure</span><span
                                class="link-desc">Custody models, HSM/MPC & signing governance</span></div>
                    </a>

                    <div class="dropdown-header">Thematic Programs</div>
                    <a href="/en/research-programs/cbdc-monetary-architecture.html" class="dropdown-link">
                        <div class="link-icon"><i class="fas fa-university" style="color:#3b82f6;"></i></div>
                        <div class="link-text"><span class="link-title">CBDC & Sovereign Money</span><span
                                class="link-desc">Wholesale/retail models & geopolitics</span></div>
                    </a>
                    <a href="/en/research-programs/tokenization-infrastructure.html" class="dropdown-link">
                        <div class="link-icon"><i class="fas fa-link" style="color:#10b981;"></i></div>
                        <div class="link-text"><span class="link-title">Tokenization & Infrastructure</span><span
                                class="link-desc">RWA assets & atomic settlement</span></div>
                    </a>
                    <a href="/en/research-programs/digital-asset-regulation.html" class="dropdown-link">
                        <div class="link-icon"><i class="fas fa-gavel" style="color:#f59e0b;"></i></div>
                        <div class="link-text"><span class="link-title">Regulation & Compliance</span><span
                                class="link-desc">MiCA, DORA & AML/CFT travel rule</span></div>
                    </a>
                    <a href="/en/research-programs/programmable-finance.html" class="dropdown-link">
                        <div class="link-icon"><i class="fas fa-code" style="color:#a855f7;"></i></div>
                        <div class="link-text"><span class="link-title">Programmable Finance & DeFi</span><span
                                class="link-desc">Yield mechanics & AMM reliability</span></div>
                    </a>
                    <a href="/en/research-programs/systemic-crypto-risk.html" class="dropdown-link">
                        <div class="link-icon"><i class="fas fa-exclamation-triangle" style="color:#ef4444;"></i></div>
                        <div class="link-text"><span class="link-title">Systemic Risk & Contagion</span><span
                                class="link-desc">GDARI index & liquidity stress testing</span></div>
                    </a>
                    <a href="/en/research-programs/global-tokenization-summit.html" class="dropdown-link">
                        <div class="link-icon"><i class="fas fa-users" style="color:#6366f1;"></i></div>
                        <div class="link-text"><span class="link-title">Tokenization Summit</span><span
                                class="link-desc">Annual flagship ecosystem event</span></div>
                    </a>
                </div>
            </div>

            <!-- Dimension 2: Ecosystem Maps -->
            <div class="pillar-item">
                <a href="#" class="pillar-link">Ecosystem</a>
                <div class="mega-dropdown">
                    <div class="dropdown-header">Global Cartography</div>
                    <a href="/en/research/ecosystem-map.html" class="dropdown-link">
                        <div class="link-icon"><i class="fas fa-project-diagram" style="color:#8b5cf6;"></i></div>
                        <div class="link-text"><span class="link-title">Institutional Framework Map</span><span
                                class="link-desc">Global institutions, regulators & initiatives</span></div>
                    </a>
                    <a href="/en/research/global-map.html" class="dropdown-link">
                        <div class="link-icon"><i class="fas fa-globe-americas" style="color:#6366f1;"></i></div>
                        <div class="link-text"><span class="link-title">Global Tokenized Map</span><span
                                class="link-desc">Actors, protocols & RWA assets</span></div>
                    </a>
                </div>
            </div>

            <!-- Dimension 3: Standards -->
            <div class="pillar-item">
                <a href="/en/standards/" class="pillar-link">Standards</a>
                <div class="mega-dropdown">
                    <div class="dropdown-header">Global Technical Standards</div>
                    <a href="/en/research/programmable-capital-markets/tfic-classification.html" class="dropdown-link">
                        <div class="link-icon"><i class="fas fa-tags" style="color:#8b5cf6;"></i></div>
                        <div class="link-text"><span class="link-title">TFIC Classification</span><span
                                class="link-desc">Technical Financial Instrument Classification</span></div>
                    </a>
                    <a href="/en/standards/tfin-id.html" class="dropdown-link">
                        <div class="link-icon"><i class="fas fa-id-card" style="color:#a78bfa;"></i></div>
                        <div class="link-text"><span class="link-title">TFIN ID Standard</span><span
                                class="link-desc">The Tokenized Financial Instrument Number specification</span></div>
                    </a>
                    <div class="dropdown-header">Institutional Toolkits</div>
                    <a href="/en/standards/blueprints/" class="dropdown-link">
                        <div class="link-icon"><i class="fas fa-layer-group" style="color:#10b981;"></i></div>
                        <div class="link-text"><span class="link-title">Blueprint Gallery</span><span
                                class="link-desc">Validated Reference Implementations</span></div>
                    </a>
                </div>
            </div>

            <!-- Dimension 4: Observatory -->
            <div class="pillar-item">
                <a href="/en/observatory/tokenized-markets.html" class="pillar-link">Observatory</a>
                <div class="mega-dropdown">
                    <div class="dropdown-header">Market Intelligence</div>
                    <a href="/en/observatory/tokenized-markets.html" class="dropdown-link">
                        <div class="link-icon"><i class="fas fa-chart-line" style="color:#3b82f6;"></i></div>
                        <div class="link-text"><span class="link-title">Markets Observatory</span><span
                                class="link-desc">Market cap monitor & trends</span></div>
                    </a>
                    <a href="/en/indices/" class="dropdown-link">
                        <div class="link-icon"><i class="fas fa-compass" style="color:#10b981;"></i></div>
                        <div class="link-text"><span class="link-title">Indices & Benchmarks</span><span
                                class="link-desc">GDARI & Risk Intelligence</span></div>
                    </a>
                    <a href="/en/observatory/digital-euro-infrastructure.html" class="dropdown-link">
                        <div class="link-icon"><i class="fas fa-euro-sign" style="color:#3b82f6;"></i></div>
                        <div class="link-text"><span class="link-title">Wholesale & Tokenized Cash</span><span
                                class="link-desc">Trigger Solution, RTGS & DLT settlement rails</span></div>
                    </a>
                    <a href="/en/observatory/settlement-registry.html" class="dropdown-link">
                        <div class="link-icon"><i class="fas fa-list-ul" style="color:#10b981;"></i></div>
                        <div class="link-text"><span class="link-title">Settlement Event Registry</span><span
                                class="link-desc">On-chain clearance & payment desk logs</span></div>
                    </a>
                    <a href="/en/insights/risk/model-risk-management-blockchain.html" class="dropdown-link">
                        <div class="link-icon"><i class="fas fa-shield-alt" style="color:#ef4444;"></i></div>
                        <div class="link-text"><span class="link-title">Model Risk Management (MRM)</span><span
                                class="link-desc">Blockchain model risk assessment framework</span></div>
                    </a>
                </div>
            </div>

            <!-- Dimension 5: Knowledge -->
            <div class="pillar-item">
                <a href="/en/knowledge/" class="pillar-link">Knowledge</a>
                <div class="mega-dropdown">
                    <div class="dropdown-header">Institutional Encyclopedia</div>
                    <a href="/en/knowledge/" class="dropdown-link">
                        <div class="link-icon"><i class="fas fa-book-open" style="color:#f59e0b;"></i></div>
                        <div class="link-text"><span class="link-title">Knowledge Base</span><span
                                class="link-desc">Advanced glossary & key concepts</span></div>
                    </a>
                    <a href="/en/methodology/" class="dropdown-link">
                        <div class="link-icon"><i class="fas fa-microscope" style="color:#94a3b8;"></i></div>
                        <div class="link-text"><span class="link-title">Methodology</span><span
                                class="link-desc">DCM research standards</span></div>
                    </a>
                    <a href="/en/academy/" class="dropdown-link">
                        <div class="link-icon"><i class="fas fa-graduation-cap" style="color:#3b82f6;"></i></div>
                        <div class="link-text"><span class="link-title">Academy</span><span
                                class="link-desc">Institutional Certification</span></div>
                    </a>
                    <a href="/en/policy-briefs/" class="dropdown-link">
                        <div class="link-icon"><i class="fas fa-file-alt" style="color:#10b981;"></i></div>
                        <div class="link-text"><span class="link-title">Policy Briefs</span><span
                                class="link-desc">Regulatory briefings & strategic memos</span></div>
                    </a>
                </div>
            </div>

            <!-- Dimension 6: Network & Institute -->
            <div class="pillar-item">
                <a href="/en/about.html" class="pillar-link">Network & Institute</a>
                <div class="mega-dropdown">
                    <div class="dropdown-header">Organization & Impact</div>
                    <a href="/en/about.html" class="dropdown-link">
                        <div class="link-icon"><i class="fas fa-university" style="color:#94a3b8;"></i></div>
                        <div class="link-text"><span class="link-title">About DCM Core</span><span
                                class="link-desc">Mission, Governance & Ethics</span></div>
                    </a>
                    <a href="/en/about/editorial-standards.html" class="dropdown-link">
                        <div class="link-icon"><i class="fas fa-scroll" style="color:#94a3b8;"></i></div>
                        <div class="link-text"><span class="link-title">Editorial Standards</span><span
                                class="link-desc">Methodological rigor & sourcing</span></div>
                    </a>
                    <a href="/en/about/architecture-map.html" class="dropdown-link">
                        <div class="link-icon"><i class="fas fa-sitemap" style="color:#94a3b8;"></i></div>
                        <div class="link-text"><span class="link-title">Architecture Map</span><span
                                class="link-desc">Conceptual blueprint of platform layers</span></div>
                    </a>
                    <a href="/en/global-forum/" class="dropdown-link">
                        <div class="link-icon"><i class="fas fa-users" style="color:#94a3b8;"></i></div>
                        <div class="link-text"><span class="link-title">Dialogue Space</span><span
                                class="link-desc">Global Forum, Roundtables & Events</span></div>
                    </a>
                    <a href="/en/fellowships/" class="dropdown-link">
                        <div class="link-icon"><i class="fas fa-graduation-cap" style="color:#94a3b8;"></i></div>
                        <div class="link-text"><span class="link-title">Community</span><span
                                class="link-desc">Fellowships & Strategic alliances</span></div>
                    </a>
                </div>
            </div>
        </div>

        <div class="nav-actions">
            <div class="lang-switcher">
                <a href="{self_link}" class="lang-link active" title="English">🇬🇧 EN</a>
                <a href="{other_link}" class="lang-link" title="Français">🇫🇷 FR</a>
            </div>
            <a href="/en/login.html" class="auth-btn">Auth</a>
            <button class="connect-btn">Connect</button>
        </div>
    </nav>"""

FR_FOOTER_TEMPLATE = """    <footer class="super-footer">
        <div class="footer-content">
            <div class="footer-grid">
                <div class="footer-brand">
                    <div class="logo-orb"></div>
                    <p>L'infrastructure de recherche indépendante pour la finance programmable.</p>
                </div>
                <div class="footer-col">
                    <h4>Recherche</h4>
                    <ul class="footer-links">
                        <li><a href="/fr/research-programs/">Programmes</a></li>
                        <li><a href="/fr/research-papers/">Working Papers</a></li>
                        <li><a href="/fr/methodology/">Méthodologie</a></li>
                    </ul>
                </div>
                <div class="footer-col">
                    <h4>Données</h4>
                    <ul class="footer-links">
                        <li><a href="/fr/observatory/tokenized-markets.html">Observatoire</a></li>
                        <li><a href="/fr/indices/">Indices & GDARI</a></li>
                        <li><a href="/fr/observatory/registre-reglements.html">Registre Règlements</a></li>
                    </ul>
                </div>
                <div class="footer-col">
                    <h4>Institution</h4>
                    <ul class="footer-links">
                        <li><a href="/fr/about.html">À propos</a></li>
                        <li><a href="/fr/a-propos/charte-editoriale.html">Charte Éditoriale</a></li>
                        <li><a href="/fr/a-propos/carte-architecture.html">Carte Architecture</a></li>
                        <li><a href="/fr/global-forum/">Global Forum</a></li>
                        <li><a href="/fr/fellowships/">Fellowships</a></li>
                    </ul>
                </div>
            </div>
            <div class="footer-disclaimer">
                <strong>Avertissement Institutionnel :</strong> Les analyses publiées par le DCM Core Institute sont destinées à des fins de recherche académique et d'intelligence de marché. Elles ne constituent en aucun cas des conseils d'investissement ou des recommandations de conformité.
            </div>
            <div class="footer-bottom">
                <div class="footer-bottom-content">
                    <div class="copyright">© 2026 DCM Core Institute</div>
                    <div class="legal-links">
                        <a href="/fr/mentions-legales.html">Mentions Légales</a>
                        <a href="/fr/cgu.html">CGU</a>
                        <a href="/fr/privacy.html">Confidentialité</a>
                        <a href="/fr/cookies.html">Cookies</a>
                        <a href="/fr/support-it.html">Support IT</a>
                    </div>
                </div>
            </div>
        </div>
    </footer>"""

EN_FOOTER_TEMPLATE = """    <footer class="super-footer">
        <div class="footer-content">
            <div class="footer-grid">
                <div class="footer-brand">
                    <div class="logo-orb"></div>
                    <p>The independent research infrastructure for programmable finance.</p>
                </div>
                <div class="footer-col">
                    <h4>Research</h4>
                    <ul class="footer-links">
                        <li><a href="/en/research-programs/">Programs</a></li>
                        <li><a href="/en/research-papers/">Working Papers</a></li>
                        <li><a href="/en/methodology/">Methodology</a></li>
                    </ul>
                </div>
                <div class="footer-col">
                    <h4>Data</h4>
                    <ul class="footer-links">
                        <li><a href="/en/observatory/tokenized-markets.html">Observatory</a></li>
                        <li><a href="/en/indices/">Indices & GDARI</a></li>
                        <li><a href="/en/observatory/settlement-registry.html">Settlement Registry</a></li>
                    </ul>
                </div>
                <div class="footer-col">
                    <h4>Institution</h4>
                    <ul class="footer-links">
                        <li><a href="/en/about.html">About</a></li>
                        <li><a href="/en/about/editorial-standards.html">Editorial Standards</a></li>
                        <li><a href="/en/about/architecture-map.html">Architecture Map</a></li>
                        <li><a href="/en/global-forum/">Global Forum</a></li>
                        <li><a href="/en/fellowships/">Fellowships</a></li>
                    </ul>
                </div>
            </div>
            <div class="footer-disclaimer">
                <strong>Institutional Disclaimer:</strong> Analyses published by DCM Core Institute are intended for academic research and market intelligence purposes. They do not constitute investment advice or compliance recommendations.
            </div>
            <div class="footer-bottom">
                <div class="footer-bottom-content">
                    <div class="copyright">© 2026 DCM Core Institute</div>
                    <div class="legal-links">
                        <a href="/en/legal-mentions.html">Legal Mentions</a>
                        <a href="/en/terms-of-use.html">Terms of Use</a>
                        <a href="/en/privacy.html">Privacy Policy</a>
                        <a href="/en/cookies.html">Cookie Policy</a>
                        <a href="/en/support-it.html">IT Support</a>
                    </div>
                </div>
            </div>
        </div>
    </footer>"""

TARGET_DIRS = ['RESEARCH-PROGRAMS', 'RESEARCH', 'OBSERVATORY', 'INDICES', 'KNOWLEDGE', 'METHODOLOGY', 'FELLOWSHIPS', 'GLOBAL-FORUM', 'FR', 'EN']

def process_file(filepath):
    print(f"Processing: {filepath}")
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()

    # Detect language
    is_fr = '/fr/' in filepath
    is_en = '/en/' in filepath
    
    if not (is_fr or is_en):
        # Fallback to subdirectory check if full path doesn't have it
        parts = filepath.split('/')
        if 'fr' in parts: is_fr = True
        elif 'en' in parts: is_en = True

    if is_fr:
        template = FR_NAVBAR_TEMPLATE
        self_prefix = '/fr/'
        other_prefix = '/en/'
    elif is_en:
        template = EN_NAVBAR_TEMPLATE
        self_prefix = '/en/'
        other_prefix = '/fr/'
    else:
        print(f"   Skipping (Unknown language): {filepath}")
        return

    # Determine relative path to other version
    relative_path = filepath
    # Strip base directory if needed
    if relative_path.startswith('./'): relative_path = relative_path[2:]
    
    # Custom asymmetric path mapping to handle language switcher correctly
    asymmetric_mappings = {
        'en/media/index.html': 'fr/media/index.html',
        'fr/media/index.html': 'en/media/index.html',
        'en/institute/governance.html': 'fr/institute/governance.html',
        'fr/institute/governance.html': 'en/institute/governance.html',
        'en/people/index.html': 'fr/people/index.html',
        'fr/people/index.html': 'en/people/index.html',
        'en/guides/rwa-tokenization.html': 'fr/guides/guide-tokenisation-rwa.html',
        'fr/guides/guide-tokenisation-rwa.html': 'en/guides/rwa-tokenization.html',
        'en/insights/mica/dora-compliance-yield-providers.html': 'fr/insights/mica/conformite-dora-fournisseurs-rendement.html',
        'fr/insights/mica/conformite-dora-fournisseurs-rendement.html': 'en/insights/mica/dora-compliance-yield-providers.html',
        'en/research/covered-vs-digital-bonds.html': 'fr/research/obligations-securisees-vs-numeriques.html',
        'fr/research/obligations-securisees-vs-numeriques.html': 'en/research/covered-vs-digital-bonds.html',
        'en/research/digital-bond-framework-2026.html': 'fr/research/cadre-obligations-numeriques-2026.html',
        'fr/research/cadre-obligations-numeriques-2026.html': 'en/research/digital-bond-framework-2026.html',
        'en/research/mica-compliance-stablecoins-2026.html': 'fr/research/conformite-mica-stablecoins-2026.html',
        'fr/research/conformite-mica-stablecoins-2026.html': 'en/research/mica-compliance-stablecoins-2026.html',
        'en/research/rwa-tokenization-explained.html': 'fr/research/tokenisation-rwa-expliquee.html',
        'fr/research/tokenisation-rwa-expliquee.html': 'en/research/rwa-tokenization-explained.html',
        'en/strategies/covered-call-strategy-2026.html': 'fr/strategies/strategie-covered-call-2026.html',
        'fr/strategies/strategie-covered-call-2026.html': 'en/strategies/covered-call-strategy-2026.html',
        'en/strategies/covered-calls-vs-dividends.html': 'fr/strategies/covered-calls-vs-dividendes.html',
        'fr/strategies/covered-calls-vs-dividendes.html': 'en/strategies/covered-calls-vs-dividends.html',
        'en/strategies/defi-yield-vs-traditional-finance.html': 'fr/strategies/defi-rendement-vs-finance-traditionnelle.html',
        'fr/strategies/defi-rendement-vs-finance-traditionnelle.html': 'en/strategies/defi-yield-vs-traditional-finance.html',
        'en/strategies/monthly-income-dlt-funds.html': 'fr/strategies/revenus-mensuels-fonds-dlt.html',
        'fr/strategies/revenus-mensuels-fonds-dlt.html': 'en/strategies/monthly-income-dlt-funds.html',
        'en/dora-risk-mapping.html': 'fr/dora-risk-mapping.html',
        'fr/dora-risk-mapping.html': 'en/dora-risk-mapping.html',
        'en/fatf-travel-rule.html': 'fr/gafi-travel-rule.html',
        'fr/gafi-travel-rule.html': 'en/fatf-travel-rule.html',
        'en/insights/whitepaper-governance.html': 'fr/insights/whitepaper-governance.html',
        'fr/insights/whitepaper-governance.html': 'en/insights/whitepaper-governance.html',
        'en/institutional-collaborations/index.html': 'fr/institutional-collaborations/index.html',
        'fr/institutional-collaborations/index.html': 'en/institutional-collaborations/index.html',
        'en/mica-guide-casp.html': 'fr/mica-guide-casp.html',
        'fr/mica-guide-casp.html': 'en/mica-guide-casp.html',
        'en/pdf/dora-briefing.html': 'fr/pdf/dora-briefing.html',
        'fr/pdf/dora-briefing.html': 'en/pdf/dora-briefing.html',
        'en/pdf/fatf-briefing.html': 'fr/pdf/gafi-briefing.html',
        'fr/pdf/gafi-briefing.html': 'en/pdf/fatf-briefing.html',
        'en/pdf/mica-briefing.html': 'fr/pdf/mica-briefing.html',
        'fr/pdf/mica-briefing.html': 'en/pdf/mica-briefing.html',
        'en/research/note-01-digital-asset-liquidity-2026.html': 'fr/research/note-01-liquidite-actifs-numeriques-2026.html',
        'fr/research/note-01-liquidite-actifs-numeriques-2026.html': 'en/research/note-01-digital-asset-liquidity-2026.html',
        'en/research/note-02-systemic-risk-contagion.html': 'fr/research/note-02-contagion-risque-systemique.html',
        'fr/research/note-02-contagion-risque-systemique.html': 'en/research/note-02-systemic-risk-contagion.html',
        # English to French mappings
        'en/about/advisory-board.html': 'fr/about/conseil-consultatif.html',
        'en/about/architecture-map.html': 'fr/a-propos/carte-architecture.html',
        'en/about/editorial-board.html': 'fr/about/comite-editorial.html',
        'en/about/editorial-standards.html': 'fr/a-propos/charte-editoriale.html',
        'en/about/joan-lyczak.html': 'fr/a-propos/joan-lyczak.html',
        'en/about/press.html': 'fr/about/presse.html',
        'en/about/strategy.html': 'fr/about/strategie.html',
        'en/data-sources.html': 'fr/sources-donnees.html',
        'en/data/tokenized-securities-dataset.html': 'fr/data/jeu-de-donnees-actifs-tokenises.html',
        'en/glossary/index.html': 'fr/glossaire/index.html',
        'en/glossary/what-is-buidl.html': 'fr/glossaire/qu-est-ce-que-le-fonds-buidl.html',
        'en/glossary/what-is-dlt-pilot-regime.html': 'fr/glossaire/qu-est-ce-que-le-regime-pilote-dlt.html',
        'en/glossary/what-is-institutional-defi.html': 'fr/glossaire/qu-est-ce-que-la-defi-institutionnelle.html',
        'en/glossary/what-is-programmable-cash.html': 'fr/glossaire/qu-est-ce-que-le-cash-programmable.html',
        'en/glossary/what-is-tokenized-treasury.html': 'fr/glossaire/qu-est-ce-que-la-tresorerie-tokenisee.html',
        'en/glossary/what-is-unified-ledger.html': 'fr/glossaire/qu-est-ce-que-le-unified-ledger.html',
        'en/insights/mica/digital-assets-governance-eu.html': 'fr/insights/mica/gouvernance-actifs-numeriques-ue.html',
        'en/insights/mica/dora-blockchain-resilience.html': 'fr/insights/mica/dora-cadre-risque-blockchain.html',
        'en/insights/mica/mica-compliance-banks.html': 'fr/insights/mica/conformite-mica-banques.html',
        'en/insights/mica/mica-compliance-guide-2026.html': 'fr/insights/mica/entree-en-vigueur-mica-juillet2026.html',
        'en/insights/mica/mica-enforcement-july2026.html': 'fr/insights/mica/entree-en-vigueur-mica-juillet2026.html',
        'en/insights/mica/mrm-under-mica.html': 'fr/insights/mica/mrm-sous-mica.html',
        'en/intelligence/signals.html': 'fr/intelligence/signaux.html',
        'en/knowledge/glossary.html': 'fr/glossaire/index.html',
        'en/learn/cbdc-explained.html': 'fr/learn/mnbc-explique.html',
        'en/learn/defi-explained.html': 'fr/learn/defi-explique.html',
        'en/learn/fundamentals.html': 'fr/learn/fondamentaux.html',
        'en/learn/nft-explained.html': 'fr/learn/nft-explique.html',
        'en/learn/tokenization-rwa.html': 'fr/learn/tokenisation-rwa.html',
        'en/learn/web3-ecosystem.html': 'fr/learn/ecosysteme-web3.html',
        'en/learn/what-is-a-token.html': 'fr/learn/qu-est-ce-qu-un-token.html',
        'en/legal-mentions.html': 'fr/mentions-legales.html',
        'en/methodology/governance.html': 'fr/methodology/gouvernance.html',
        'en/network-comparator.html': 'fr/comparateur.html',
        'en/observatory/registry-methodology.html': 'fr/observatory/methodologie-registre.html',
        'en/observatory/settlement-registry.html': 'fr/observatory/registre-reglements.html',
        'en/observatory/stablecoins-institutional.html': 'fr/observatory/stablecoins-institutionnels.html',
        'en/observatory/submit-security.html': 'fr/observatory/soumission-actif.html',
        'en/observatory/tokenized-securities-registry.html': 'fr/observatory/registre-titres-tokenises.html',
        'en/research/cite-and-integrate.html': 'fr/research/citer-et-integrer.html',
        'en/research/dtcc-tokenized-securities-2026.html': 'fr/research/dtcc-securites-tokenisees-2026.html',
        'en/research/eu-dlt-pilot-regime-guide.html': 'fr/research/regime-pilote-dlt-guide-complet.html',
        'en/research/european-stablecoin-market-structure-2026.html': 'fr/research/structure-marche-stablecoins-europeens-2026.html',
        'en/research/global-tokenization-report.html': 'fr/research/rapport-mondial-tokenisation-2026.html',
        'en/research/lcr-collateral-velocity.html': 'fr/research/lcr-velocite-collateral.html',
        'en/research/sepa-instant-explained.html': 'fr/research/sepa-instant-explique.html',
        'en/research/stablecoin-market-structure-2026.html': 'fr/research/structure-marche-stablecoins-2026.html',
        'en/research/target2-explained.html': 'fr/research/target2-explique.html',
        'en/research/the-emergence-of-tokenized-capital-markets.html': 'fr/research/l-emergence-des-marches-de-capitaux-tokenises.html',
        'en/research/tokenized-capital-markets-report-2026.html': 'fr/research/rapport-mondial-tokenisation-2026.html',
        'en/research/tokenized-sepa-integration.html': 'fr/research/integration-sepa-tokenise.html',
        'en/solutions/digital-asset-governance.html': 'fr/solutions/gouvernance-actifs-numeriques.html',
        'en/standards/blueprints/digital-bond.html': 'fr/standards/blueprints/obligation-numerique.html',
        'en/standards/blueprints/programmable-money.html': 'fr/standards/blueprints/monnaie-programmable.html',
        'en/strategies/algorithmic-yield-optimization.html': 'fr/strategies/optimisation-algorithmique-yield.html',
        'en/strategies/best-yield-etf-2026.html': 'fr/strategies/meilleur-etf-rendement-2026.html',
        'en/strategies/covered-call-etf.html': 'fr/strategies/etf-covered-call.html',
        'en/strategies/institutional-yield-strategy.html': 'fr/strategies/strategie-rendement-institutionnel.html',
        'en/strategies/usyc-tokenized-treasury.html': 'fr/strategies/usyc-tresor-tokenise.html',
        'en/terms-of-use.html': 'fr/cgu.html',

        # French to English mappings
        'fr/about/conseil-consultatif.html': 'en/about/advisory-board.html',
        'fr/a-propos/carte-architecture.html': 'en/about/architecture-map.html',
        'fr/about/comite-editorial.html': 'en/about/editorial-board.html',
        'fr/a-propos/charte-editoriale.html': 'en/about/editorial-standards.html',
        'fr/a-propos/joan-lyczak.html': 'en/about/joan-lyczak.html',
        'fr/about/presse.html': 'en/about/press.html',
        'fr/about/strategie.html': 'en/about/strategy.html',
        'fr/sources-donnees.html': 'en/data-sources.html',
        'fr/data/jeu-de-donnees-actifs-tokenises.html': 'en/data/tokenized-securities-dataset.html',
        'fr/glossaire/index.html': 'en/glossary/index.html',
        'fr/glossaire/qu-est-ce-que-le-fonds-buidl.html': 'en/glossary/what-is-buidl.html',
        'fr/glossaire/qu-est-ce-que-le-regime-pilote-dlt.html': 'en/glossary/what-is-dlt-pilot-regime.html',
        'fr/glossaire/qu-est-ce-que-la-defi-institutionnelle.html': 'en/glossary/what-is-institutional-defi.html',
        'fr/glossaire/qu-est-ce-que-le-cash-programmable.html': 'en/glossary/what-is-programmable-cash.html',
        'fr/glossaire/qu-est-ce-que-la-tresorerie-tokenisee.html': 'en/glossary/what-is-tokenized-treasury.html',
        'fr/glossaire/qu-est-ce-que-le-unified-ledger.html': 'en/glossary/what-is-unified-ledger.html',
        'fr/insights/mica/gouvernance-actifs-numeriques-ue.html': 'en/insights/mica/digital-assets-governance-eu.html',
        'fr/insights/mica/dora-cadre-risque-blockchain.html': 'en/insights/mica/dora-blockchain-resilience.html',
        'fr/insights/mica/conformite-mica-banques.html': 'en/insights/mica/mica-compliance-banks.html',
        'fr/insights/mica/entree-en-vigueur-mica-juillet2026.html': 'en/insights/mica/mica-compliance-guide-2026.html',
        'fr/insights/mica/mrm-sous-mica.html': 'en/insights/mica/mrm-under-mica.html',
        'fr/intelligence/signaux.html': 'en/intelligence/signals.html',
        'fr/learn/mnbc-explique.html': 'en/learn/cbdc-explained.html',
        'fr/learn/defi-explique.html': 'en/learn/defi-explained.html',
        'fr/learn/fondamentaux.html': 'en/learn/fundamentals.html',
        'fr/learn/nft-explique.html': 'en/learn/nft-explained.html',
        'fr/learn/tokenisation-rwa.html': 'en/learn/tokenization-rwa.html',
        'fr/learn/ecosysteme-web3.html': 'en/learn/web3-ecosystem.html',
        'fr/learn/qu-est-ce-qu-un-token.html': 'en/learn/what-is-a-token.html',
        'fr/mentions-legales.html': 'en/legal-mentions.html',
        'fr/methodology/gouvernance.html': 'en/methodology/governance.html',
        'fr/comparateur.html': 'en/network-comparator.html',
        'fr/observatory/methodologie-registre.html': 'en/observatory/registry-methodology.html',
        'fr/observatory/registre-reglements.html': 'en/observatory/settlement-registry.html',
        'fr/observatory/stablecoins-institutionnels.html': 'en/observatory/stablecoins-institutional.html',
        'fr/observatory/soumission-actif.html': 'en/observatory/submit-security.html',
        'fr/observatory/registre-titres-tokenises.html': 'en/observatory/tokenized-securities-registry.html',
        'fr/research/citer-et-integrer.html': 'en/research/cite-and-integrate.html',
        'fr/research/dtcc-securites-tokenisees-2026.html': 'en/research/dtcc-tokenized-securities-2026.html',
        'fr/research/regime-pilote-dlt-guide-complet.html': 'en/research/eu-dlt-pilot-regime-guide.html',
        'fr/research/structure-marche-stablecoins-europeens-2026.html': 'en/research/european-stablecoin-market-structure-2026.html',
        'fr/research/rapport-mondial-tokenisation-2026.html': 'en/research/global-tokenization-report.html',
        'fr/research/lcr-velocite-collateral.html': 'en/research/lcr-collateral-velocity.html',
        'fr/research/sepa-instant-explique.html': 'en/research/sepa-instant-explained.html',
        'fr/research/structure-marche-stablecoins-2026.html': 'en/research/stablecoin-market-structure-2026.html',
        'fr/research/target2-explique.html': 'en/research/target2-explained.html',
        'fr/research/l-emergence-des-marches-de-capitaux-tokenises.html': 'en/research/the-emergence-of-tokenized-capital-markets.html',
        'fr/research/rapport-mondial-tokenisation-2026.html': 'en/research/tokenized-capital-markets-report-2026.html',
        'fr/research/integration-sepa-tokenise.html': 'en/research/tokenized-sepa-integration.html',
        'fr/solutions/gouvernance-actifs-numeriques.html': 'en/solutions/digital-asset-governance.html',
        'fr/standards/blueprints/obligation-numerique.html': 'en/standards/blueprints/digital-bond.html',
        'fr/standards/blueprints/monnaie-programmable.html': 'en/standards/blueprints/programmable-money.html',
        'fr/strategies/optimisation-algorithmique-yield.html': 'en/strategies/algorithmic-yield-optimization.html',
        'fr/strategies/meilleur-etf-rendement-2026.html': 'en/strategies/best-yield-etf-2026.html',
        'fr/strategies/etf-covered-call.html': 'en/strategies/covered-call-etf.html',
        'fr/strategies/strategie-rendement-institutionnel.html': 'en/strategies/institutional-yield-strategy.html',
        'fr/strategies/usyc-tresor-tokenise.html': 'en/strategies/usyc-tokenized-treasury.html',
        'fr/cgu.html': 'en/terms-of-use.html',

        # September 2026 research sprint
        'en/research/ecb-pontes-wholesale-cbdc-2026.html': 'fr/research/bce-pontes-cbdc-wholesale-2026.html',
        'fr/research/bce-pontes-cbdc-wholesale-2026.html': 'en/research/ecb-pontes-wholesale-cbdc-2026.html',
        'en/research/clarity-act-senate-failure-september-2026.html': 'fr/research/echec-clarity-act-senat-2026.html',
        'fr/research/echec-clarity-act-senat-2026.html': 'en/research/clarity-act-senate-failure-september-2026.html',
        'en/research/south-korea-tokenization-roadmap-2026.html': 'fr/research/coree-du-sud-roadmap-tokenisation-2026.html',
        'fr/research/coree-du-sud-roadmap-tokenisation-2026.html': 'en/research/south-korea-tokenization-roadmap-2026.html',
        'en/research/india-sebi-demat2-tokenized-bonds-2026.html': 'fr/research/inde-sebi-demat2-obligations-tokenisees-2026.html',
        'fr/research/inde-sebi-demat2-obligations-tokenisees-2026.html': 'en/research/india-sebi-demat2-tokenized-bonds-2026.html',
        'en/observatory/rwa-market-update-september-2026.html': 'fr/observatory/rwa-mise-a-jour-marche-septembre-2026.html',
        'fr/observatory/rwa-mise-a-jour-marche-septembre-2026.html': 'en/observatory/rwa-market-update-september-2026.html',

        # October 2026 research sprint
        'en/research/dtcc-full-launch-october-2026.html': 'fr/research/dtcc-lancement-commercial-octobre-2026.html',
        'fr/research/dtcc-lancement-commercial-octobre-2026.html': 'en/research/dtcc-full-launch-october-2026.html',
        'en/research/sec-innovation-exemption-tsv-2026.html': 'fr/research/exemption-innovation-sec-tsv-2026.html',
        'fr/research/exemption-innovation-sec-tsv-2026.html': 'en/research/sec-innovation-exemption-tsv-2026.html',
        'en/research/tokenized-equity-market-update-october-2026.html': 'fr/research/actions-tokenisees-mise-a-jour-octobre-2026.html',
        'fr/research/actions-tokenisees-mise-a-jour-octobre-2026.html': 'en/research/tokenized-equity-market-update-october-2026.html',
        'en/research/us-uk-transatlantic-tokenization-alignment.html': 'fr/research/alignement-transatlantique-us-uk-tokenisation.html',
        'fr/research/alignement-transatlantique-us-uk-tokenisation.html': 'en/research/us-uk-transatlantic-tokenization-alignment.html',
        'en/research/uk-digit-digital-gilt-instrument-2027.html': 'fr/research/uk-digit-gilt-numerique-2027.html',
        'fr/research/uk-digit-gilt-numerique-2027.html': 'en/research/uk-digit-digital-gilt-instrument-2027.html',
        # November 2026 sprint
        'en/research/dtcc-dts-participants-november-2026.html': 'fr/research/dtcc-dts-participants-novembre-2026.html',
        'fr/research/dtcc-dts-participants-novembre-2026.html': 'en/research/dtcc-dts-participants-november-2026.html',
        'en/research/us-midterms-crypto-regulation-2027.html': 'fr/research/midterms-us-reglementation-crypto-2027.html',
        'fr/research/midterms-us-reglementation-crypto-2027.html': 'en/research/us-midterms-crypto-regulation-2027.html',
        'en/research/schroders-solana-emerging-market-bonds-2026.html': 'fr/research/schroders-solana-obligations-marches-emergents-2026.html',
        'fr/research/schroders-solana-obligations-marches-emergents-2026.html': 'en/research/schroders-solana-emerging-market-bonds-2026.html',
        'en/observatory/rwa-market-update-november-2026.html': 'fr/observatory/rwa-mise-a-jour-marche-novembre-2026.html',
        'fr/observatory/rwa-mise-a-jour-marche-novembre-2026.html': 'en/observatory/rwa-market-update-november-2026.html',
        'en/research/philippines-sec-rwa-tokenization-2026.html': 'fr/research/philippines-sec-tokenisation-rwa-2026.html',
        'fr/research/philippines-sec-tokenisation-rwa-2026.html': 'en/research/philippines-sec-rwa-tokenization-2026.html',
        'en/research/board-note-november-2026.html': 'fr/research/note-conseil-administration-novembre-2026.html',
        'fr/research/note-conseil-administration-novembre-2026.html': 'en/research/board-note-november-2026.html',
        # November 2026 sprint (18 Nov)
        'en/research/european-tokenisation-standards-group-etsg-2026.html': 'fr/research/groupe-europeen-normes-tokenisation-etsg-2026.html',
        'fr/research/groupe-europeen-normes-tokenisation-etsg-2026.html': 'en/research/european-tokenisation-standards-group-etsg-2026.html',
        'en/research/dtcc-tokenization-service-solana-2027.html': 'fr/research/dtcc-service-tokenisation-solana-2027.html',
        'fr/research/dtcc-service-tokenisation-solana-2027.html': 'en/research/dtcc-tokenization-service-solana-2027.html',
        'en/observatory/digital-bond-tracker.html': 'fr/observatory/suivi-obligations-numeriques.html',
        'fr/observatory/suivi-obligations-numeriques.html': 'en/observatory/digital-bond-tracker.html',
        'en/observatory/stablecoin-regulation-tracker.html': 'fr/observatory/suivi-reglementation-stablecoins.html',
        'fr/observatory/suivi-reglementation-stablecoins.html': 'en/observatory/stablecoin-regulation-tracker.html',
        'en/research/weekly-signals/signal-02.html': 'fr/research/weekly-signals/signal-02.html',
        'fr/research/weekly-signals/signal-02.html': 'en/research/weekly-signals/signal-02.html',
        # December 2026 sprint (14 Dec)
        'en/research/digital-euro-political-agreement-2026.html': 'fr/research/accord-politique-euro-numerique-2026.html',
        'fr/research/accord-politique-euro-numerique-2026.html': 'en/research/digital-euro-political-agreement-2026.html',
        'en/research/uk-tokenisation-roadmap-fca-boe-2026.html': 'fr/research/feuille-de-route-tokenisation-royaume-uni-2026.html',
        'fr/research/feuille-de-route-tokenisation-royaume-uni-2026.html': 'en/research/uk-tokenisation-roadmap-fca-boe-2026.html',
        'en/research/us-tokenized-equities-december-2026.html': 'fr/research/actions-tokenisees-etats-unis-decembre-2026.html',
        'fr/research/actions-tokenisees-etats-unis-decembre-2026.html': 'en/research/us-tokenized-equities-december-2026.html',
        'en/research/weekly-signals/signal-03.html': 'fr/research/weekly-signals/signal-03.html',
        'fr/research/weekly-signals/signal-03.html': 'en/research/weekly-signals/signal-03.html',
        # December 2026 sprint (21 Dec)
        'en/research/digital-euro-pilot-progress-report-2026.html': 'fr/research/euro-numerique-rapport-avancement-pilote-2026.html',
        'fr/research/euro-numerique-rapport-avancement-pilote-2026.html': 'en/research/digital-euro-pilot-progress-report-2026.html',
        'en/research/occ-genius-act-licensing-december-2026.html': 'fr/research/occ-genius-act-agrement-decembre-2026.html',
        'fr/research/occ-genius-act-agrement-decembre-2026.html': 'en/research/occ-genius-act-licensing-december-2026.html',
        'en/research/sec-onchain-lending-pools-statement-2026.html': 'fr/research/sec-pools-pret-onchain-2026.html',
        'fr/research/sec-pools-pret-onchain-2026.html': 'en/research/sec-onchain-lending-pools-statement-2026.html',
        'en/research/canton-native-usdc-december-2026.html': 'fr/research/usdc-natif-canton-decembre-2026.html',
        'fr/research/usdc-natif-canton-decembre-2026.html': 'en/research/canton-native-usdc-december-2026.html',
        'en/observatory/rwa-market-update-december-2026.html': 'fr/observatory/rwa-mise-a-jour-marche-decembre-2026.html',
        'fr/observatory/rwa-mise-a-jour-marche-decembre-2026.html': 'en/observatory/rwa-market-update-december-2026.html',
        'en/research/weekly-signals/signal-04.html': 'fr/research/weekly-signals/signal-04.html',
        'fr/research/weekly-signals/signal-04.html': 'en/research/weekly-signals/signal-04.html',
        # December 2026 sprint (29 Dec)
        'en/research/bank-of-england-systemic-stablecoin-regime-2026.html': 'fr/research/banque-angleterre-regime-stablecoins-systemiques-2026.html',
        'fr/research/banque-angleterre-regime-stablecoins-systemiques-2026.html': 'en/research/bank-of-england-systemic-stablecoin-regime-2026.html',
        'en/research/treasury-genius-act-state-regimes-safe-harbor-2026.html': 'fr/research/tresor-genius-act-regimes-etats-2026.html',
        'fr/research/tresor-genius-act-regimes-etats-2026.html': 'en/research/treasury-genius-act-state-regimes-safe-harbor-2026.html',
        'en/research/tokenized-money-market-funds-stablecoin-reserves-2026.html': 'fr/research/fonds-monetaires-tokenises-reserves-stablecoins-2026.html',
        'fr/research/fonds-monetaires-tokenises-reserves-stablecoins-2026.html': 'en/research/tokenized-money-market-funds-stablecoin-reserves-2026.html',
        'en/research/weekly-signals/signal-05.html': 'fr/research/weekly-signals/signal-05.html',
        'fr/research/weekly-signals/signal-05.html': 'en/research/weekly-signals/signal-05.html',
    }

    if relative_path in asymmetric_mappings:
        other_version_path = '/' + asymmetric_mappings[relative_path]
        self_link = '/' + relative_path
        other_link = other_version_path
    else:
        # Try to find the other version
        path_suffix = relative_path[relative_path.find(self_prefix) + 4:]
        other_version_path = other_prefix + path_suffix
        self_link = self_prefix + path_suffix
        other_link = other_version_path
    
    # Link to canonical directory URLs ("/x/") rather than "/x/index.html"
    if self_link.endswith("/index.html"):
        self_link = self_link[:-len("index.html")]
    if other_link.endswith("/index.html"):
        other_link = other_link[:-len("index.html")]

    formatted_nav = template.format(self_link=self_link, other_link=other_link)
    
    # CSS Management: Ensure styles-megamenu.css is present and styles-navigation.css is removed
    # Find the language root folder (fr or en)
    parts = filepath.split(os.sep)
    if 'fr' in parts:
        lang_root_idx = parts.index('fr')
    elif 'en' in parts:
        lang_root_idx = parts.index('en')
    else:
        print(f"   Skipping (No lang root found in path): {filepath}")
        return

    # Calculate levels to go up to reach lang root
    levels_up = len(parts) - lang_root_idx - 2
    rel_to_lang_root = "../" * levels_up if levels_up > 0 else "./"

    megamenu_path = f"{rel_to_lang_root}styles-megamenu.css"
    footer_css_path = f"{rel_to_lang_root}styles-footer.css"
    
    # Head detection and CSS injection
    head_match = re.search(r'<head(.*?)>(.*?)</head>', content, flags=re.DOTALL | re.IGNORECASE)
    if head_match:
        opening_tag = f'<head{head_match.group(1)}>'
        head_content = head_match.group(2)
        
        # Add megamenu if missing
        if "styles-megamenu.css" not in head_content:
            css_link = f'\n    <link href="{megamenu_path}" rel="stylesheet" />'
            content = content.replace('</head>', f'{css_link}\n</head>')
        else:
            # Update existing link if path is wrong
            content = re.sub(r'<link [^>]*href="[^"]*styles-megamenu\.css"[^>]*>', f'<link href="{megamenu_path}" rel="stylesheet" />', content)
            
        # Add footer styles if missing
        if "styles-footer.css" not in head_content:
            css_link = f'\n    <link href="{footer_css_path}" rel="stylesheet" />'
            content = content.replace('</head>', f'{css_link}\n</head>')
        else:
            content = re.sub(r'<link [^>]*href="[^"]*styles-footer\.css"[^>]*>', f'<link href="{footer_css_path}" rel="stylesheet" />', content)

        # Remove styles-navigation.css if present to avoid conflicts
        content = re.sub(r'<link [^>]*href="[^"]*styles-navigation\.css"[^>]*>', '', content)

    # Replacement logic for Navbar
    new_content = re.sub(r'<nav class="navbar-pro">.*?</nav>', formatted_nav, content, flags=re.DOTALL)
    if new_content == content:
        new_content = re.sub(r'<header class="app-header simplified-header">.*?</header>', formatted_nav, content, flags=re.DOTALL)
    if new_content == content:
        # Broaden regex for quiz-nav to handle style attributes
        new_content = re.sub(r'<nav class="quiz-nav".*?>.*?</nav>', formatted_nav, new_content, flags=re.DOTALL)

    # Dark Theme Injection for Working Papers (wp-*.html)
    if re.search(r'wp-\d{4}-\d{2}\.html', filepath):
        if "var(--bg-dark)" not in new_content:
            print(f"   Applying Dark Theme to document: {filepath}")
            dark_theme_styles = """
    <style>
        :root { --inst-blue: #3b82f6; --bg-dark: #020617; --card-dark: #0f172a; --border: rgba(255,255,255,0.1); }
        body { background-color: var(--bg-dark); color: #e2e8f0; }
        .paper-container { background: var(--card-dark) !important; color: #e2e8f0 !important; border: 1px solid var(--border); box-shadow: 0 20px 50px rgba(0,0,0,0.5); }
        .paper-header { border-bottom-color: var(--border) !important; }
        .paper-title { color: #fff !important; }
        .paper-author { color: #94a3b8 !important; }
        .paper-abstract { background: rgba(59, 130, 246, 0.05) !important; border-left-color: var(--inst-blue) !important; color: #cbd5e1 !important; }
        .paper-content { color: #cbd5e1 !important; }
        .paper-content h3 { color: #fff !important; }
        .paper-content p { color: #94a3b8 !important; }
        .navbar-pro { backdrop-filter: blur(10px); background: rgba(2, 6, 23, 0.8) !important; }
    </style>"""
            if '</head>' in new_content:
                new_content = new_content.replace('</head>', f'{dark_theme_styles}\n</head>')

    # Replacement logic for Footer
    footer_template = FR_FOOTER_TEMPLATE if is_fr else EN_FOOTER_TEMPLATE
    rel_root = ("../" * (len(parts) - lang_root_idx - 1)) if (len(parts) - lang_root_idx - 1) > 0 else "./"
    formatted_footer = footer_template.replace('href="/fr/', f'href="{rel_root}fr/').replace('href="/en/', f'href="{rel_root}en/')
    
    if '<footer class="super-footer">' in new_content:
        new_content = re.sub(r'<footer class="super-footer">.*?</footer>', formatted_footer, new_content, flags=re.DOTALL)
    else:
        # Insert before </body> if missing
        print(f"   Inserting missing footer in {filepath}")
        if '</body>' in new_content:
            new_content = new_content.replace('</body>', f'\n{formatted_footer}\n</body>')
        else:
            new_content += f'\n{formatted_footer}'
    
    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(new_content)
    print(f"   Success: {filepath}")

def main():
    root_dir = '.'
    for dirpath, dirnames, filenames in os.walk(root_dir):
        # Filter for target directories
        dir_name_up = dirpath.upper()
        if any(target in dir_name_up for target in TARGET_DIRS):
            for filename in filenames:
                if filename.endswith('.html'):
                    filepath = os.path.join(dirpath, filename)
                    process_file(filepath)
    
    # Also handle root level about.html if it exists in fr/ and en/
    fr_about = './fr/about.html'
    en_about = './en/about.html'
    if os.path.exists(fr_about): process_file(fr_about)
    if os.path.exists(en_about): process_file(en_about)

if __name__ == "__main__":
    main()
