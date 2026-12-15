// DCM Core Institute — API prototype (gtsr-api)
//
// Every response is sample data compiled by hand from the sources cited in it.
// Nothing here is live, audited or complete. Values that have no published
// source are null. Update DATA_AS_OF and the figures together.

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-api-key",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
};

const API_VERSION = "1.1.0-prototype";
const DATA_AS_OF = "2026-11-30";
const NOTICE =
  "Prototype. Sample data compiled by hand from the sources cited; not live, audited or complete. " +
  "Do not use for investment, risk or compliance decisions. Null means no published figure.";

const SOURCES = {
  rwaxyz: { name: "RWA.xyz market data (Nov 2026), via DCM Core market update", url: "https://dcmcore.com/en/observatory/rwa-market-update-november-2026.html" },
  stablecoinBeat: { name: "Stablecoin Beat (30 Nov 2026)", url: null },
  eib: { name: "European Investment Bank press release (Nov 2022)", url: "https://www.eib.org/en/press/all/2022-448-eib-innovates-further-with-project-venus-the-first-euro-denominated-digital-bond-on-a-private-blockchain" },
  mica: { name: "Regulation (EU) 2023/1114 (MiCA)", url: "https://eur-lex.europa.eu/eli/reg/2023/1114/oj" },
  pilot: { name: "Regulation (EU) 2022/858 (DLT Pilot Regime)", url: "https://eur-lex.europa.eu/eli/reg/2022/858/oj" },
};

// ── Sample registry ──────────────────────────────────────────────────────────
// sample_id values are illustrative identifiers, not registered codes.
const ASSETS = [
  {
    sample_id: "SAMPLE-FUND-001",
    name: "BlackRock USD Institutional Digital Liquidity Fund (BUIDL)",
    issuer: "BlackRock (tokenized with Securitize)",
    asset_class: "Tokenized money market fund",
    jurisdiction: "United States",
    aum_usd: 2950000000,
    as_of: "2026-11",
    isin: null,
    source: SOURCES.rwaxyz,
  },
  {
    sample_id: "SAMPLE-FUND-002",
    name: "Franklin OnChain U.S. Government Money Fund (FOBXX / BENJI)",
    issuer: "Franklin Templeton",
    asset_class: "Tokenized money market fund",
    jurisdiction: "United States",
    aum_usd: 2550000000,
    as_of: "2026-11",
    isin: null,
    source: SOURCES.rwaxyz,
  },
  {
    sample_id: "SAMPLE-BOND-001",
    name: "EIB euro digital bond (Project Venus)",
    issuer: "European Investment Bank",
    asset_class: "Digital bond",
    jurisdiction: "Luxembourg (EU)",
    issue_size_eur: 100000000,
    infrastructure: "Goldman Sachs tokenization platform (GS DAP), private blockchain",
    as_of: "2022-11",
    isin: null,
    source: SOURCES.eib,
  },
  {
    sample_id: "SAMPLE-EMT-001",
    name: "EUR CoinVertible (EURCV)",
    issuer: "Societe Generale-FORGE",
    asset_class: "E-money token (MiCA)",
    jurisdiction: "France (EU)",
    aum_usd: null,
    as_of: null,
    isin: null,
    source: SOURCES.mica,
  },
];

const STABLECOINS = {
  total_supply_usd: 281000000000,
  total_supply_display: "≈ $281B",
  as_of: "2026-11-30",
  source: SOURCES.stablecoinBeat,
  coins: [
    { symbol: "USDT", issuer: "Tether", mica_status: "Not authorised as an e-money token under MiCA", market_cap_usd: null },
    { symbol: "USDC", issuer: "Circle", mica_status: "E-money token issued under MiCA by Circle's EU entity (France)", market_cap_usd: null },
    { symbol: "EURC", issuer: "Circle", mica_status: "E-money token issued under MiCA by Circle's EU entity (France)", market_cap_usd: null },
  ],
};

const MICA = {
  regulation: "Regulation (EU) 2023/1114 on markets in crypto-assets (MiCA)",
  application: [
    { scope: "Asset-referenced tokens and e-money tokens (Titles III and IV)", applies_from: "2024-06-30" },
    { scope: "All other provisions, including crypto-asset service providers", applies_from: "2024-12-30" },
  ],
  supervision: "National competent authorities, with ESMA and the EBA",
  related: [
    { regulation: "Regulation (EU) 2022/858 (DLT Pilot Regime)", applies_from: "2023-03-23", source: SOURCES.pilot },
  ],
  national_competent_authorities_examples: [
    { jurisdiction: "France", authority: "AMF" },
    { jurisdiction: "Germany", authority: "BaFin" },
    { jurisdiction: "Luxembourg", authority: "CSSF" },
    { jurisdiction: "Netherlands", authority: "AFM" },
    { jurisdiction: "Italy", authority: "CONSOB" },
    { jurisdiction: "Spain", authority: "CNMV" },
  ],
  source: SOURCES.mica,
};

const ENDPOINTS = [
  "GET /v1/registry/assets",
  "GET /v1/registry/asset?id={SAMPLE_ID}",
  "GET /v1/market/stablecoins",
  "GET /v1/compliance/mica-status",
  "GET /v1/system/status",
];

const envelope = (endpoint: string, data: unknown, extra: Record<string, unknown> = {}) => ({
  api_version: API_VERSION,
  endpoint,
  notice: NOTICE,
  data_as_of: DATA_AS_OF,
  generated_at: new Date().toISOString(),
  ...extra,
  data,
});

// ── Route handlers ───────────────────────────────────────────────────────────

function handleRegistryAssets(url: URL) {
  const jurisdiction = url.searchParams.get("jurisdiction");
  const asset_class = url.searchParams.get("asset_class");
  let rows = [...ASSETS];
  if (jurisdiction) rows = rows.filter((a) => a.jurisdiction.toLowerCase().includes(jurisdiction.toLowerCase()));
  if (asset_class) rows = rows.filter((a) => a.asset_class.toLowerCase().includes(asset_class.toLowerCase()));
  return envelope("GET /v1/registry/assets", rows, {
    filters_applied: { jurisdiction, asset_class },
    summary: { sample_records: rows.length },
  });
}

function handleRegistryAsset(url: URL) {
  const id = url.searchParams.get("id") || url.searchParams.get("tfin");
  if (!id) return { error: "Missing required parameter: `id`", code: "MISSING_PARAMETER" };
  const asset = ASSETS.find((a) => a.sample_id === id);
  if (!asset) return { error: `Sample record not found: ${id}`, code: "NOT_FOUND", available_ids: ASSETS.map((a) => a.sample_id) };
  return envelope("GET /v1/registry/asset", asset);
}

function handleSystemStatus() {
  return envelope("GET /v1/system/status", {
    status: "PROTOTYPE",
    service_level: "None. No uptime or latency commitment, no API keys, no paid plan.",
    endpoints: ENDPOINTS,
    sample_records: ASSETS.length,
  });
}

// ── Router ───────────────────────────────────────────────────────────────────

export function route(req: Request): { status: number; body: unknown } {
  const url = new URL(req.url);
  const path = url.pathname.replace(/^\/functions\/v1\/gtsr-api/, "").replace(/^\/gtsr-api/, "") || "/";
  switch (path) {
    case "/":
    case "/v1/registry/assets":
      return { status: 200, body: handleRegistryAssets(url) };
    case "/v1/registry/asset": {
      const body = handleRegistryAsset(url) as { code?: string };
      const status = body.code === "NOT_FOUND" ? 404 : body.code === "MISSING_PARAMETER" ? 400 : 200;
      return { status, body };
    }
    case "/v1/market/stablecoins":
      return { status: 200, body: envelope("GET /v1/market/stablecoins", STABLECOINS) };
    case "/v1/compliance/mica-status":
      return { status: 200, body: envelope("GET /v1/compliance/mica-status", MICA) };
    case "/v1/system/status":
      return { status: 200, body: handleSystemStatus() };
    default:
      return { status: 404, body: { error: "Endpoint not found", code: "NOT_FOUND", available_endpoints: ENDPOINTS } };
  }
}

export function handler(req: Request): Response {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  let status = 500;
  let body: unknown = { error: "Internal server error" };
  try {
    ({ status, body } = route(req));
  } catch (err) {
    body = { error: "Internal server error", message: (err as Error).message };
  }
  return new Response(JSON.stringify(body, null, 2), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json", "Cache-Control": "public, max-age=300", "X-DCM-Version": API_VERSION },
  });
}

if (import.meta.main) Deno.serve(handler);
