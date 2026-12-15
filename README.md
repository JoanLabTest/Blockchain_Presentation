# DCM Core — static reference files (`/api/v1/`)

dcmcore.com is a static research site. The JSON files under `/api/v1/` are published with the site.
They are **not** a live feed: there is no telemetry, no real-time data and no SLA.
Every figure in these files carries its own date and source.

## Files

| File | Content |
|------|---------|
| `metadata.json` | Catalog of the files below |
| `registry.json` | Sample records of tokenized instruments (prototype) |
| `stablecoins.json` | Stablecoin supply snapshot, dated and sourced (prototype) |
| `mica-status.json` | MiCA application dates and status notes (prototype) |
| `lcr-velocity.json` | Basel III LCR haircuts and caps (BCBS 238 reference values) |
| `tfin-schema.json` | JSON Schema for the TFIN ID draft proposal (not an adopted standard) |
| `signals.json` | Editorial signals (not peer-reviewed, not investment advice) |
| `entities.json`, `narratives.json`, `research.json`, `system.json` | Navigation entries used by the site search |

## Validation

```bash
python3 tests/contract_test.py
```

The test checks that each file is valid JSON, states a source or notice, and that every search entry points to an existing page.
