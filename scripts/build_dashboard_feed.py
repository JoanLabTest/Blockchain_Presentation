#!/usr/bin/env python3
"""Build data/dashboard-feed.json for the member dashboard (/en|fr/dashboard.html).

The feed holds only facts already published on dcmcore.com:
  - publications: every EN page carrying a JSON-LD datePublished, with its FR
    counterpart (hreflang alternate) and FR title when the FR file exists;
  - calendar: regulatory milestones, each tied to the site page that sources it;
  - market: dated snapshot KPIs copied from data/monitor-feed.json and the
    stablecoin regulation tracker (never presented as live data).

Run from the repository root:  python3 scripts/build_dashboard_feed.py
"""
import html
import json
import os
import re
from datetime import date

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SECTIONS = {
    'research': ('Research', 'Recherche'),
    'observatory': ('Observatory', 'Observatoire'),
    'intelligence': ('Intelligence', 'Intelligence'),
    'insights': ('Insights', 'Analyses'),
    'case-studies': ('Case study', 'Étude de cas'),
    'policy-briefs': ('Policy brief', 'Note de politique'),
    'strategies': ('Strategy', 'Stratégie'),
    'frameworks': ('Framework', 'Cadre'),
    'networks': ('Networks', 'Réseaux'),
    'standards': ('Standards', 'Standards'),
    'learn': ('Learn', 'Apprendre'),
    'glossary': ('Glossary', 'Glossaire'),
    'buidl': ('Case study', 'Étude de cas'),
}


def read(path):
    with open(path, encoding='utf-8', errors='replace') as f:
        return f.read()


def title_of(src):
    m = re.search(r'<meta property="og:title" content="([^"]+)"', src) or re.search(r'<title>(.*?)</title>', src, re.S)
    if not m:
        return None
    t = html.unescape(m.group(1)).strip()
    t = re.sub(r'\s*[|–—-]\s*DCM Core.*$', '', t).strip()
    return re.sub(r'\s+', ' ', t)


def build_publications():
    pubs = []
    en_root = os.path.join(ROOT, 'en')
    for dirpath, _, files in os.walk(en_root):
        for fn in files:
            if not fn.endswith('.html'):
                continue
            path = os.path.join(dirpath, fn)
            rel = os.path.relpath(path, ROOT).replace(os.sep, '/')
            src = read(path)
            if 'http-equiv="refresh"' in src or 'location.replace(' in src[:4000]:
                continue
            # Withdrawn pages keep their URL but are not publications any more.
            if 'Withdrawn content' in src:
                continue
            m = re.search(r'"datePublished"\s*:\s*"(\d{4}-\d{2}-\d{2})', src)
            if not m:
                continue
            title = title_of(src)
            if not title:
                continue
            parts = rel.split('/')
            section = parts[1] if len(parts) > 2 else 'site'
            label_en, label_fr = SECTIONS.get(section, ('Publication', 'Publication'))
            fr_url = None
            fr_title = None
            fm = re.search(r'hreflang="fr" href="https://dcmcore\.com(/fr/[^"]+)"', src)
            if fm:
                fr_url = fm.group(1)
                fr_path = os.path.join(ROOT, fr_url.lstrip('/'))
                if os.path.isfile(fr_path):
                    fr_title = title_of(read(fr_path))
                else:
                    fr_url = None
            mod = re.search(r'"dateModified"\s*:\s*"(\d{4}-\d{2}-\d{2})', src)
            pubs.append({
                'date': m.group(1),
                'modified': mod.group(1) if mod else None,
                'section': section,
                'section_en': label_en,
                'section_fr': label_fr,
                'title_en': title,
                'title_fr': fr_title or title,
                'url_en': '/' + rel,
                'url_fr': fr_url or '/' + rel,
            })
    pubs.sort(key=lambda p: (p['date'], p['modified'] or ''), reverse=True)
    return pubs[:120]


TRACKER_EN = '/en/observatory/stablecoin-regulation-tracker.html'
TRACKER_FR = '/fr/observatory/suivi-reglementation-stablecoins.html'

# Each milestone restates a fact already published on the linked page.
CALENDAR = [
    {'date': '2024-06-30', 'jur': 'EU', 'type': 'in_force',
     'en': 'MiCA: stablecoin rules (Titles III and IV) apply', 'fr': 'MiCA : règles stablecoins (titres III et IV) applicables',
     'url_en': '/en/mica-guide-casp.html', 'url_fr': '/fr/mica-guide-casp.html'},
    {'date': '2024-12-30', 'jur': 'EU', 'type': 'in_force',
     'en': 'MiCA fully applicable; Transfer of Funds Regulation (Travel Rule) applies', 'fr': 'MiCA pleinement applicable ; règlement TFR (Travel Rule) applicable',
     'url_en': '/en/fatf-travel-rule.html', 'url_fr': '/fr/gafi-travel-rule.html'},
    {'date': '2025-01-17', 'jur': 'EU', 'type': 'in_force',
     'en': 'DORA applies to financial entities, CASPs and DLT market infrastructures', 'fr': 'DORA s\'applique aux entités financières, PSAN/CASP et infrastructures DLT',
     'url_en': '/en/research/dora-compliance-guide.html', 'url_fr': '/fr/research/dora-compliance-guide.html'},
    {'date': '2026-07-01', 'jur': 'EU', 'type': 'deadline',
     'en': 'MiCA: national transitional periods for existing service providers end', 'fr': 'MiCA : fin des périodes transitoires nationales pour les prestataires existants',
     'url_en': '/en/mica-guide-casp.html', 'url_fr': '/fr/mica-guide-casp.html'},
    {'date': '2026-10-14', 'jur': 'EU', 'type': 'decision',
     'en': 'USDC designated the EU\'s first significant e-money token', 'fr': 'USDC désigné premier jeton de monnaie électronique significatif de l\'UE',
     'url_en': TRACKER_EN, 'url_fr': TRACKER_FR},
    {'date': '2026-11-12', 'jur': 'EU', 'type': 'in_force',
     'en': 'EBA direct supervision of USDC (significant EMT) begins', 'fr': 'Début de la supervision directe de l\'ABE sur USDC (EMT significatif)',
     'url_en': TRACKER_EN, 'url_fr': TRACKER_FR},
    {'date': '2026-12-10', 'jur': 'EU', 'type': 'decision',
     'en': 'Political agreement on the digital euro (pilot planned H2 2027)', 'fr': 'Accord politique sur l\'euro numérique (pilote prévu au S2 2027)',
     'url_en': '/en/research/digital-euro-political-agreement-2026.html', 'url_fr': '/fr/research/accord-politique-euro-numerique-2026.html'},
    {'date': '2026-12-10', 'jur': 'US', 'type': 'decision',
     'en': 'FDIC approves its final GENIUS Act rule', 'fr': 'La FDIC adopte sa règle finale GENIUS Act',
     'url_en': TRACKER_EN, 'url_fr': TRACKER_FR},
    {'date': '2027-01-18', 'jur': 'US', 'type': 'deadline',
     'en': 'GENIUS Act takes effect; FDIC rule effective; OCC waiver decisions targeted', 'fr': 'Entrée en vigueur du GENIUS Act ; règle FDIC applicable ; décisions de dérogation OCC visées',
     'url_en': TRACKER_EN, 'url_fr': TRACKER_FR},
    {'date': '2027-03-31', 'approx': 'Q1 2027', 'jur': 'APAC', 'type': 'vote',
     'en': 'South Korea: vote targeted on the Digital Asset Basic Act', 'fr': 'Corée du Sud : vote visé sur le Digital Asset Basic Act',
     'url_en': TRACKER_EN, 'url_fr': TRACKER_FR},
    {'date': '2027-03-31', 'approx': 'Q1 2027', 'jur': 'EU', 'type': 'market',
     'en': 'Qivalis: public listings of the EURqi euro stablecoin planned', 'fr': 'Qivalis : cotations publiques du stablecoin euro EURqi prévues',
     'url_en': TRACKER_EN, 'url_fr': TRACKER_FR},
    {'date': '2027-07-01', 'approx': 'H2 2027', 'jur': 'EU', 'type': 'pilot',
     'en': 'Digital euro pilot expected to start', 'fr': 'Démarrage attendu du pilote de l\'euro numérique',
     'url_en': '/en/research/digital-euro-political-agreement-2026.html', 'url_fr': '/fr/research/accord-politique-euro-numerique-2026.html'},
    {'date': '2027-10-01', 'approx': 'Oct 2027', 'jur': 'UK', 'type': 'deadline',
     'en': 'UK stablecoin regimes take effect (reported)', 'fr': 'Entrée en vigueur des régimes stablecoins britanniques (annoncée)',
     'url_en': TRACKER_EN, 'url_fr': TRACKER_FR},
]

MARKET = {
    'as_of': '2026-11-30',
    'items': [
        {'id': 'rwa_total', 'value_usd_bn': 39.2, 'as_of': '2026-11-30', 'source': 'RWA.xyz',
         'en': 'Tokenized RWA market', 'fr': 'Marché des RWA tokenisés'},
        {'id': 'treasuries', 'value_usd_bn': 14.1, 'as_of': '2026-11-30', 'source': 'RWA.xyz',
         'en': 'Tokenized treasuries', 'fr': 'Bons du Trésor tokenisés'},
        {'id': 'stablecoins', 'value_usd_bn': 281.0, 'as_of': '2026-11-30', 'source': 'Stablecoin Beat',
         'en': 'Stablecoin supply', 'fr': 'Offre de stablecoins'},
    ],
    'stablecoin_split': {
        'as_of': '2026-12-21', 'source': 'DefiLlama',
        'total_usd_bn': 281.0, 'total_as_of': '2026-11-30', 'total_source': 'Stablecoin Beat',
        'items': [{'id': 'USDT', 'value_usd_bn': 170.0}, {'id': 'USDC', 'value_usd_bn': 69.0}],
        'url_en': TRACKER_EN, 'url_fr': TRACKER_FR,
    },
}


def main():
    for item in CALENDAR:
        for key in ('url_en', 'url_fr'):
            if not os.path.isfile(os.path.join(ROOT, item[key].lstrip('/'))):
                raise SystemExit('Missing calendar source page: ' + item[key])
    pubs = build_publications()
    with open(os.path.join(ROOT, 'data', 'tokenized-treasuries.json'), encoding='utf-8') as f:
        treasuries = json.load(f)
    feed = {
        '_meta': {
            'schema': 'DCM-DASHBOARD-FEED-V1',
            'generated': date.today().isoformat(),
            'notice': 'Built by scripts/build_dashboard_feed.py from pages published on dcmcore.com. Dated snapshots, not live data.',
        },
        'publications': pubs,
        'calendar': sorted(CALENDAR, key=lambda c: c['date']),
        'market': MARKET,
        'treasuries': {
            'as_of': treasuries['summary'].get('as_of'),
            'note': treasuries.get('methodology_note'),
            'funds': [
                {k: fund.get(k) for k in ('name', 'ticker', 'issuer', 'blockchain', 'aum_usd', 'current_yield_approx', 'aum_as_of', 'aum_status', 'source')}
                for fund in treasuries['funds']
            ],
        },
    }
    out = os.path.join(ROOT, 'data', 'dashboard-feed.json')
    with open(out, 'w', encoding='utf-8') as f:
        json.dump(feed, f, ensure_ascii=False, indent=1)
    print('wrote', os.path.relpath(out, ROOT), len(pubs), 'publications,', len(CALENDAR), 'calendar items')


if __name__ == '__main__':
    main()
