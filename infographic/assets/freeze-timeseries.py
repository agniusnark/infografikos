#!/usr/bin/env python3
"""Paima viešus Lietuvos oficialiosios statistikos rodiklius ir sušaldo juos į data.json.

Šaltinis: Oficialiosios statistikos portalo (OSP) „Pagrindiniai šalies rodikliai“,
viešas ArcGIS FeatureServer, raktų nereikia.

Naudojimas:
  python3 freeze-timeseries.py            # parsisiunčia (jei nėra osp-data.json) ir rašo data.json
  python3 freeze-timeseries.py --refresh  # priverstinai parsisiunčia iš naujo
  python3 freeze-timeseries.py --list     # išveda visų rodiklių pavadinimus ir periodiškumus

Periodiškumo spąstas: tas pats rodiklio vardas gali laikyti mėnesines, ketvirtines ir metines
reikšmes kartu. Todėl kiekviena eilutė filtruojama į VIENĄ formatą (M, K arba Y),
o paskutinės NaN reikšmės praleidžiamos.
"""
import json, math, collections, re, sys, os, datetime, urllib.request, urllib.parse

HERE = os.getcwd()
RAW = os.path.join(HERE, 'osp-data.json')
API = ('https://osp-sdg.stat.gov.lt/arcgis/rest/services/'
       'pagrindiniai_rodikliai_2024/FeatureServer/0/query')


def download():
    rows, off = [], 0
    while True:
        q = urllib.parse.urlencode({'where': '1=1', 'outFields': '*', 'f': 'json',
                                    'resultOffset': off, 'resultRecordCount': 2000})
        with urllib.request.urlopen(API + '?' + q, timeout=60) as r:
            d = json.load(r)
        feats = d.get('features', [])
        rows += [f['attributes'] for f in feats]
        if not feats or not d.get('exceededTransferLimit'):
            break
        off += len(feats)
    with open(RAW, 'w', encoding='utf-8') as f:
        json.dump(rows, f, ensure_ascii=False)
    return rows


if '--refresh' in sys.argv or not os.path.exists(RAW):
    rows = download()
else:
    rows = json.load(open(RAW, encoding='utf-8'))


def valid(v):
    if v is None:
        return False
    try:
        return not math.isnan(float(v))
    except Exception:
        return False


byname = collections.defaultdict(list)
for a in rows:
    byname[a['rodiklio_pavadinimas']].append(a)

FREQ = {'M': lambda t: re.match(r'^\d{4}M\d{2}$', t),
        'K': lambda t: re.match(r'^\d{4}K\d$', t),
        'Y': lambda t: re.match(r'^\d{4}$', t)}

if '--list' in sys.argv:
    for name, rs in sorted(byname.items()):
        kinds = sorted({k for k, fn in FREQ.items() for r in rs if fn(str(r.get('data')))})
        print(f"{''.join(kinds):4} {name}")
    sys.exit()


def find(substr):
    for name in byname:
        if substr in name:
            return name
    raise KeyError(substr)


def series(name, freq='M', last=None):
    keep = FREQ[freq]
    recs = [r for r in byname[name] if valid(r.get('rodiklio_reiksme')) and keep(str(r.get('data')))]
    recs.sort(key=lambda r: str(r.get('data')))
    pts = [{'t': r['data'], 'v': float(r['rodiklio_reiksme'])} for r in recs]
    return pts[-last:] if last else pts


# id: (ieškoma pavadinimo dalis, trumpas LT pavadinimas, vienetas, ženklai po kablelio, periodiškumas, taškų skaičius, tema)
SPEC = [
    ('pop',      'Nuolatinių gyventojų skaičius laikotarpio pradžioje', 'Gyventojų skaičius', 'tūkst.', 0, 'M', 60, 'Gyventojai'),
    ('unemp',    'Nedarbo lygis (15–74 metų), %', 'Nedarbo lygis', '%', 1, 'M', 60, 'Darbo rinka'),
    ('emp',      'Užimtų gyventojų skaičius, tūkst.', 'Užimti gyventojai', 'tūkst.', 1, 'K', 28, 'Darbo rinka'),
    ('wage_gr',  'vidutinis mėnesinis bruto darbo užmokestis', 'Vidutinis bruto atlyginimas', 'EUR', 0, 'K', 28, 'Darbo rinka'),
    ('wage_net', 'vidutinis mėnesinis neto darbo užmokestis', 'Vidutinis neto atlyginimas', 'EUR', 0, 'K', 28, 'Darbo rinka'),
    ('pension',  'vidutinė mėnesinė senatvės pensija', 'Vidutinė senatvės pensija', 'EUR', 0, 'K', 28, 'Darbo rinka'),
    ('infl',     'Vartotojų kainų pokyčiai, palyginti su praėjusių metų atitinkamu laikotarpiu, %', 'Metinė infliacija', '%', 1, 'M', 60, 'Kainos'),
    ('gdp',      'Bendrasis vidaus produktas to meto kainomis, mln. EUR', 'BVP (ketvirtinis)', 'mln. EUR', 0, 'K', 28, 'Ekonomika'),
    ('gdp_gr',   'Bendrojo vidaus produkto pokyčiai, palyginti su ankstesniais metais, pašalinus sezono ir darbo dienų skaičiaus įtaką, %', 'BVP augimas', '%', 1, 'K', 28, 'Ekonomika'),
    ('gdp_pc',   'Bendrasis vidaus produktas, tenkantis vienam gyventojui', 'BVP vienam gyventojui', 'EUR', 0, 'K', 28, 'Ekonomika'),
    ('rnd',      'Išlaidos MTEP, palyginti su BVP, %', 'Išlaidos MTEP (nuo BVP)', '%', 2, 'Y', 15, 'Ekonomika'),
    ('exp',      'Prekių eksportas, mln. EUR', 'Prekių eksportas', 'mln. EUR', 0, 'M', 60, 'Prekyba'),
    ('imp',      'Prekių importas, mln. EUR', 'Prekių importas', 'mln. EUR', 0, 'M', 60, 'Prekyba'),
    ('retail',   'Mažmeninės prekybos įmonių, išskyrus variklinių transporto priemonių ir motociklų prekybą, apyvarta be PVM to meto kainomis, mln. EUR', 'Mažmeninės prekybos apyvarta', 'mln. EUR', 0, 'M', 60, 'Vartojimas'),
    ('port',     'Perkrauta krovinių Klaipėdos', 'Klaipėdos uostas (perkrauta)', 'mln. t', 1, 'M', 60, 'Logistika'),
]

out = {'source': {'name': 'Oficialiosios statistikos portalas · Pagrindiniai šalies rodikliai',
                  'url': 'osp.stat.gov.lt',
                  'producer': 'Valstybės duomenų agentūra'},
       'fetched': datetime.date.today().isoformat(),
       'indicators': []}
for iid, sub, label, unit, dec, freq, slen, theme in SPEC:
    name = find(sub)
    s = series(name, freq, slen)
    out['indicators'].append({'id': iid, 'label': label, 'unit': unit, 'decimals': dec, 'theme': theme,
                              'freq': freq, 'full_name': name, 'latest': s[-1], 'series': s})

json.dump(out, open(os.path.join(HERE, 'data.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('sušaldyta rodiklių:', len(out['indicators']))
for ind in out['indicators']:
    lv = ind['latest']
    print(f"  {ind['id']:9} {ind['label'][:34]:34} = {lv['v']:>10}  {ind['unit']:8} ({lv['t']})  [{len(ind['series'])} taškų]")
