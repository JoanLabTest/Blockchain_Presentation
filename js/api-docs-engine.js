/**
 * DCM Core API Documentation Engine (Phase 112)
 * Handles interactivity, code snippets, and 'Try It Out' simulations.
 */

const ApiDocsEngine = {
    // Sample responses generated from supabase/functions/gtsr-api/index.ts
    MOCKS: {
        "/v1/registry/assets": {
            "api_version": "1.1.0-prototype",
            "endpoint": "GET /v1/registry/assets",
            "notice": "Prototype. Sample data compiled by hand from the sources cited; not live, audited or complete. Do not use for investment, risk or compliance decisions. Null means no published figure.",
            "data_as_of": "2026-11-30",
            "generated_at": "2026-12-15T00:00:00Z",
            "filters_applied": {
                "jurisdiction": null,
                "asset_class": null
            },
            "summary": {
                "sample_records": 4
            },
            "data": [
                {
                    "sample_id": "SAMPLE-FUND-001",
                    "name": "BlackRock USD Institutional Digital Liquidity Fund (BUIDL)",
                    "issuer": "BlackRock (tokenized with Securitize)",
                    "asset_class": "Tokenized money market fund",
                    "jurisdiction": "United States",
                    "aum_usd": 2950000000,
                    "as_of": "2026-11",
                    "isin": null,
                    "source": {
                        "name": "RWA.xyz market data (Nov 2026), via DCM Core market update",
                        "url": "https://dcmcore.com/en/observatory/rwa-market-update-november-2026.html"
                    }
                },
                {
                    "sample_id": "SAMPLE-FUND-002",
                    "name": "Franklin OnChain U.S. Government Money Fund (FOBXX / BENJI)",
                    "issuer": "Franklin Templeton",
                    "asset_class": "Tokenized money market fund",
                    "jurisdiction": "United States",
                    "aum_usd": 2550000000,
                    "as_of": "2026-11",
                    "isin": null,
                    "source": {
                        "name": "RWA.xyz market data (Nov 2026), via DCM Core market update",
                        "url": "https://dcmcore.com/en/observatory/rwa-market-update-november-2026.html"
                    }
                },
                {
                    "sample_id": "SAMPLE-BOND-001",
                    "name": "EIB euro digital bond (Project Venus)",
                    "issuer": "European Investment Bank",
                    "asset_class": "Digital bond",
                    "jurisdiction": "Luxembourg (EU)",
                    "issue_size_eur": 100000000,
                    "infrastructure": "Goldman Sachs tokenization platform (GS DAP), private blockchain",
                    "as_of": "2022-11",
                    "isin": null,
                    "source": {
                        "name": "European Investment Bank press release (Nov 2022)",
                        "url": "https://www.eib.org/en/press/all/2022-448-eib-innovates-further-with-project-venus-the-first-euro-denominated-digital-bond-on-a-private-blockchain"
                    }
                },
                {
                    "sample_id": "SAMPLE-EMT-001",
                    "name": "EUR CoinVertible (EURCV)",
                    "issuer": "Societe Generale-FORGE",
                    "asset_class": "E-money token (MiCA)",
                    "jurisdiction": "France (EU)",
                    "aum_usd": null,
                    "as_of": null,
                    "isin": null,
                    "source": {
                        "name": "Regulation (EU) 2023/1114 (MiCA)",
                        "url": "https://eur-lex.europa.eu/eli/reg/2023/1114/oj"
                    }
                }
            ]
        },
        "/v1/registry/asset?id=SAMPLE-FUND-001": {
            "api_version": "1.1.0-prototype",
            "endpoint": "GET /v1/registry/asset",
            "notice": "Prototype. Sample data compiled by hand from the sources cited; not live, audited or complete. Do not use for investment, risk or compliance decisions. Null means no published figure.",
            "data_as_of": "2026-11-30",
            "generated_at": "2026-12-15T00:00:00Z",
            "data": {
                "sample_id": "SAMPLE-FUND-001",
                "name": "BlackRock USD Institutional Digital Liquidity Fund (BUIDL)",
                "issuer": "BlackRock (tokenized with Securitize)",
                "asset_class": "Tokenized money market fund",
                "jurisdiction": "United States",
                "aum_usd": 2950000000,
                "as_of": "2026-11",
                "isin": null,
                "source": {
                    "name": "RWA.xyz market data (Nov 2026), via DCM Core market update",
                    "url": "https://dcmcore.com/en/observatory/rwa-market-update-november-2026.html"
                }
            }
        },
        "/v1/market/stablecoins": {
            "api_version": "1.1.0-prototype",
            "endpoint": "GET /v1/market/stablecoins",
            "notice": "Prototype. Sample data compiled by hand from the sources cited; not live, audited or complete. Do not use for investment, risk or compliance decisions. Null means no published figure.",
            "data_as_of": "2026-11-30",
            "generated_at": "2026-12-15T00:00:00Z",
            "data": {
                "total_supply_usd": 281000000000,
                "total_supply_display": "≈ $281B",
                "as_of": "2026-11-30",
                "source": {
                    "name": "Stablecoin Beat (30 Nov 2026)",
                    "url": null
                },
                "coins": [
                    {
                        "symbol": "USDT",
                        "issuer": "Tether",
                        "mica_status": "Not authorised as an e-money token under MiCA",
                        "market_cap_usd": null
                    },
                    {
                        "symbol": "USDC",
                        "issuer": "Circle",
                        "mica_status": "E-money token issued under MiCA by Circle's EU entity (France)",
                        "market_cap_usd": null
                    },
                    {
                        "symbol": "EURC",
                        "issuer": "Circle",
                        "mica_status": "E-money token issued under MiCA by Circle's EU entity (France)",
                        "market_cap_usd": null
                    }
                ]
            }
        },
        "/v1/compliance/mica-status": {
            "api_version": "1.1.0-prototype",
            "endpoint": "GET /v1/compliance/mica-status",
            "notice": "Prototype. Sample data compiled by hand from the sources cited; not live, audited or complete. Do not use for investment, risk or compliance decisions. Null means no published figure.",
            "data_as_of": "2026-11-30",
            "generated_at": "2026-12-15T00:00:00Z",
            "data": {
                "regulation": "Regulation (EU) 2023/1114 on markets in crypto-assets (MiCA)",
                "application": [
                    {
                        "scope": "Asset-referenced tokens and e-money tokens (Titles III and IV)",
                        "applies_from": "2024-06-30"
                    },
                    {
                        "scope": "All other provisions, including crypto-asset service providers",
                        "applies_from": "2024-12-30"
                    }
                ],
                "supervision": "National competent authorities, with ESMA and the EBA",
                "related": [
                    {
                        "regulation": "Regulation (EU) 2022/858 (DLT Pilot Regime)",
                        "applies_from": "2023-03-23",
                        "source": {
                            "name": "Regulation (EU) 2022/858 (DLT Pilot Regime)",
                            "url": "https://eur-lex.europa.eu/eli/reg/2022/858/oj"
                        }
                    }
                ],
                "national_competent_authorities_examples": [
                    {
                        "jurisdiction": "France",
                        "authority": "AMF"
                    },
                    {
                        "jurisdiction": "Germany",
                        "authority": "BaFin"
                    },
                    {
                        "jurisdiction": "Luxembourg",
                        "authority": "CSSF"
                    },
                    {
                        "jurisdiction": "Netherlands",
                        "authority": "AFM"
                    },
                    {
                        "jurisdiction": "Italy",
                        "authority": "CONSOB"
                    },
                    {
                        "jurisdiction": "Spain",
                        "authority": "CNMV"
                    }
                ],
                "source": {
                    "name": "Regulation (EU) 2023/1114 (MiCA)",
                    "url": "https://eur-lex.europa.eu/eli/reg/2023/1114/oj"
                }
            }
        },
        "/v1/system/status": {
            "api_version": "1.1.0-prototype",
            "endpoint": "GET /v1/system/status",
            "notice": "Prototype. Sample data compiled by hand from the sources cited; not live, audited or complete. Do not use for investment, risk or compliance decisions. Null means no published figure.",
            "data_as_of": "2026-11-30",
            "generated_at": "2026-12-15T00:00:00Z",
            "data": {
                "status": "PROTOTYPE",
                "service_level": "None. No uptime or latency commitment, no API keys, no paid plan.",
                "endpoints": [
                    "GET /v1/registry/assets",
                    "GET /v1/registry/asset?id={SAMPLE_ID}",
                    "GET /v1/market/stablecoins",
                    "GET /v1/compliance/mica-status",
                    "GET /v1/system/status"
                ],
                "sample_records": 4
            }
        }
    },

    init: function() {
        console.log("🚀 DCM API Docs Engine Initialized");
        this.setupTabSwitching();
        this.setupTryItOut();
        this.setupSidebarSpy();
    },

    setupTabSwitching: function() {
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const container = e.target.closest('.endpoint-body');
                const lang = e.target.getAttribute('data-lang');

                // Update buttons
                container.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');

                // Update snippets
                container.querySelectorAll('.snippet-block').forEach(block => {
                    block.style.display = block.getAttribute('data-lang') === lang ? 'block' : 'none';
                });
            });
        });
    },

    setupTryItOut: function() {
        document.querySelectorAll('.btn-try-it').forEach(btn => {
            btn.addEventListener('click', async (e) => {
                const endpoint = e.target.getAttribute('data-endpoint');
                const resConsole = e.target.nextElementSibling; // console-res

                // Loading state
                e.target.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Executing...';
                e.target.disabled = true;

                // Simulate Network Latency
                await new Promise(r => setTimeout(r, 800));

                const mock = this.MOCKS[endpoint] 
                    ? { _note: "Prototype sample response — not live or verified data", ...this.MOCKS[endpoint] }
                    : { status: 404, error: "Endpoint not found in sandbox" };

                // Render JSON with highlighting
                resConsole.innerHTML = this.syntaxHighlight(mock);
                resConsole.style.display = 'block';

                // Reset button
                e.target.innerHTML = '<i class="fas fa-play"></i> Try It Out';
                e.target.disabled = false;
            });
        });
    },

    syntaxHighlight: function(json) {
        if (typeof json != 'string') {
            json = JSON.stringify(json, undefined, 2);
        }
        json = json.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
        return json.replace(/("(\\u[a-zA-Z0-9]{4}|\\[^u]|[^\\"])*"(\s*:)?|\b(true|false|null)\b|-?\d+(?:\.\d*)?(?:[eE][+\-]?\d+)?)/g, function (match) {
            let cls = 'num';
            if (/^"/.test(match)) {
                if (/:$/.test(match)) {
                    cls = 'key';
                } else {
                    cls = 'str';
                }
            } else if (/true|false/.test(match)) {
                cls = 'bool';
            } else if (/null/.test(match)) {
                cls = 'null';
            }
            return '<span class="' + cls + '">' + match + '</span>';
        });
    },

    setupSidebarSpy: function() {
        // Basic intersection observer for active link highlighting
        const options = { threshold: 0.5 };
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const id = entry.target.getAttribute('id');
                    if (id) {
                        document.querySelectorAll('.sidebar-link').forEach(link => {
                            link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
                        });
                    }
                }
            });
        }, options);

        document.querySelectorAll('[id]').forEach(section => observer.observe(section));
    }
};

// Start logic
document.addEventListener('DOMContentLoaded', () => ApiDocsEngine.init());
