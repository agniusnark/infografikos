---
name: infographic
description: "Paverčia skaičius ir duomenis į vieną aiškią infografiką (PNG): parenka formą, paima tikrus duomenis su šaltiniu, nupiešia šviesią lietuvišką grafiką ir patikrina ją prieš atiduodant. Naudok, kai sakoma „infografika“, „paversk į diagramą“, „vizualizuok“, „padaryk grafiką“ ar „parodyk skaičius vaizdu“, ir kai reikia paaiškinti duomenis vaizdu, ne tekstu. Procesų, eigų ir architektūros schemoms netinka."
---

# Infografikų kūrimas

Tikslas: iš skaičių padaryti vieną infografiką, kuri perteikia vieną išvadą, remiasi tikrais duomenimis ir neturi nė vienos klaidos, kurią matytų skaitytojas: persidengusio teksto, nukirstos etiketės, sugadintos raidės, meluojančios ašies.

Čia sprendžiami **skaičiai ir duomenys**. Eigos, procesai, architektūra ir atsakomybių schemos yra kita užduotis: jos nepiešiamos šiuo įrankiu.

## Ką pakete rasi

- `references/playbook.md`: kompozicijos taisyklės (karkasas, dydžiai, šaltinio juosta, spalva, anotacijos, diagramų teisingumas, tikrinimo sąrašas). **Perskaityk pirmiausia.**
- `references/formos.md`: kokią formą rinktis pagal tai, ką nori pasakyti, ir šviesios paletės su šriftais.
- `assets/engine.html`: variklis, 15 veikiančių pavyzdžių, kurių duomenys tikri (Lietuvos oficialioji statistika).
- `assets/freeze-timeseries.py`: parsisiunčia viešus rodiklius ir sušaldo į `data.json`.
- `assets/render.mjs`: nupiešia PNG per Chrome fone, be lango ir pasako, jei kuris nors tekstas rodomas sisteminiu šriftu vietoj pasirinktojo.
- `assets/data.json`: paruošti duomenys, kad pavyzdžius galima nupiešti iškart. Paimta 2026-12-05.

## Ko reikia

- Node 22 ar naujesnis (be jokių npm paketų), Chrome ar Chromium, Python 3 (tik duomenų paėmimui), internetas (šriftai iš „Google Fonts“ ir viešas duomenų šaltinis).
- Chrome kelias aptinkamas pats (macOS, Linux, Windows). Kitoks kelias: `CHROME_PATH="/kelias/iki/chrome"`.

Žemiau `SKILL` yra šio įgūdžio aplankas (įdiegus, `~/.claude/skills/infographic`). Greita patikra, kad viskas veikia:

```
SKILL=~/.claude/skills/infographic
node $SKILL/assets/render.mjs --dir $SKILL/assets --styles 7 --out /tmp/infografika
```

Turi atsirasti `s07.png` ir eilutė „baigta, šriftų įspėjimų nėra“.

## 0. Mastelis

- **Viena grafika:** formos pasirinkimas, statymas, tikrinimas.
- **Rinkinys ar daug grafikų vienam užsakovui:** visa eiga žemiau ir nepriklausomas peržiūrėtojas prieš atiduodant.

Praleidai žingsnį, pasakyk, kurį ir kodėl.

## 1. Žinutė pirma, ne diagrama

- **Viena grafika, viena išvada.** Antraštė yra ta išvada, ne temos pavadinimas: „Nedarbas nukrito nuo 2023-ųjų piko“, ne „Nedarbo statistika“.
- **Antraštė turi atlaikyti diagramą.** Jokių melagingų aukščiausiojo laipsnio žodžių. Sakai „rekordinis“, „auga“ ar „krenta“, grafikas turi tai rodyti. Ypač saugokis sezoniškumo: nominalus ketvirtinis BVP pirmą ketvirtį visada žemiausias, o tai dar ne nuosmukis, o ketvirtą aukščiausias, o tai dar ne rekordas. Lygink tuos pačius ketvirčius.
- Antraštės skaičių imk iš duomenų, ne iš galvos. Variklio pavyzdžiuose antraštės yra šablonai (`${fmt(y.pct,1)}`), ne įrašyti skaičiai.

## 2. Forma

Atidaryk `references/formos.md`, parašyk vieną sakinį, ką grafika turi įrodyti, ir pagal jį rink formą (laike: linija ar stulpeliai; dalis nuo visumos: spurga ar plotas; skirtumas nuo nulio: divergentiniai stulpeliai; skaičius daiktais: izotipas). Prieš statydamas pažiūrėk į savo srities geras infografikas ir pasižiūrėk, kaip išdėstytas viršus, etiketės ir poraštė; kopijuok kompoziciją, ne turinį.

## 3. Tikri duomenys

- **API geriau nei puslapio nuskaitymas.** Daug portalų po puslapiu turi viešą JSON ar REST. Lietuvos oficialiosios statistikos portalo „Pagrindiniai šalies rodikliai“ yra viešas ArcGIS FeatureServer, raktų nereikia (adresas `assets/freeze-timeseries.py` viršuje).
- **Periodiškumo spąstai.** Tas pats rodiklis gali laikyti mėnesines, ketvirtines ir metines reikšmes po vienu vardu. Filtruok į vieną periodiškumą, kitaip metinės sumos atrodo kaip 12 kartų didesni šuoliai. Imk naujausią reikšmę, kuri nėra tuščia (`NaN`).
- **Išvestinius skaičius** (procentus, skirtumus) perskaičiuok ir sutikrink su šaltiniu.
- Neturi duomenų, neišgalvok: pasakyk, ko trūksta.

Paėmimas:

```
mkdir darbas && cd darbas                         # savo darbo aplankas, ne įgūdžio
cp $SKILL/assets/engine.html .
python3 $SKILL/assets/freeze-timeseries.py           # rašo data.json (ir osp-data.json talpyklą)
python3 $SKILL/assets/freeze-timeseries.py --list    # visų rodiklių sąrašas
python3 $SKILL/assets/freeze-timeseries.py --refresh # priverstinai parsisiųsti iš naujo
```

Savo duomenys: parašyk `data.json` tokios formos (arba pakeisk `SPEC` skripte):

```json
{
  "source": {"name": "Šaltinio pavadinimas", "url": "svetaine.lt", "producer": "Institucija"},
  "fetched": "2026-12-05",
  "indicators": [
    {"id": "mano", "label": "Pavadinimas", "unit": "EUR", "decimals": 0, "freq": "M",
     "latest": {"t": "2026M10", "v": 120.5},
     "series": [{"t": "2026M09", "v": 118.0}, {"t": "2026M10", "v": 120.5}]}
  ]
}
```

Laikotarpio žymės: `2026M10` (mėnuo), `2026K3` (ketvirtis), `2026` (metai).

## 4. Statymas su matuojamų zonų varikliu

Pradėk nuo `assets/engine.html`: nukopijuok artimiausią iš 15 stilių (`STYLES[n]`), pakeisk duomenis ir tekstą, pridėk naują numerį. Variklio savybės:

- **Maketas yra CSS tinklelis `antraštė / laukas / poraštė`,** todėl tekstas fiziškai negali persidengti su grafiku. Paskutinio taško etiketė dedama lauko viduje, kad dešinysis kraštas jos nenukirstų.
- **Stulpeliai ir lazdelės su tikru nulio pagrindu** (`scaleY(..., 'exact')`). Plotas po linija piešiamas tik su nuliu; kitaip piešiama tik linija ir užrašoma „Vertikali ašis nepradedama nuo nulio“.
- **Pirma ašies žymė** prasideda nuo kairės, o jei sekanti metų žymė per arti, pirma išmetama, kad „2021 2022“ nesusilietų.
- **Šaltinio juosta** poraštėje imama iš `data.json` (`source`, `fetched`), todėl negali būti užmiršta.
- Funkcijos: `lineArea`, `columns`, `diverging`, `ridgeline`, `dualArea`, `lollipop`, `dualBars`, `donutShare`, `isotype`.

## 5. Lietuviškas turinys ir šviesi tema

- **Tik šviesi tema.** Jokių tamsių fonų, jokio `prefers-color-scheme: dark`. Įvairovę kuria skirtingos šviesios paletės, šriftai ir formos (`references/formos.md`).
- **Tekstas lietuviškai:** jokių ilgųjų brūkšnelių, tik kablelis, dvitaškis, taškas; kabutės „ “; lietuviški skaičiai (`2 886`, `7,2 %`, `20 292`, tūkstančiai skiriami nelaužomu tarpu); teisingi diakritikai.
- **Šriftas turi turėti visas lietuviškas raides.** Jei neturi, naršyklė tyliai ima kitą šriftą ir raidė atrodo svetima ar dingsta (kadaise Fraunces numesdavo „Ū“). `render.mjs` tai ir tikrina: po kiekvieno kadro išveda `ĮSPĖJIMAS`, jei kuris nors tekstas rodomas sisteminiu šriftu vietoj pasirinktojo. Įspėjimas reiškia, kad kadras netinka.
- **Šaltinio juosta su data** apačioje visada.

## 6. Tikrinimas: matuok, ne „atrodo“

```
node $SKILL/assets/render.mjs --dir . --styles 16 --out shots           # 1080 × 1350
node $SKILL/assets/render.mjs --dir . --styles 16 --scale 2 --out shots # ryškesnis, 2160 × 2700
node $SKILL/assets/render.mjs --dir . --styles all --out shots          # visi 15 pavyzdžių
```

- Pasižiūrėk **kiekvieną** kadrą ir ieškok: persidengimų, nukirstų etikečių, proporcijų, lietuviškų raidžių. Daug kadrų sudėk į vieną lapą (contact sheet), įtartiną žiūrėk visu dydžiu.
- Pirma mašina, tada akys: automatinė šriftų patikra, plotų santykis, bendra suma, „ar antraštė tiesa“.
- **Kūrėjas ≠ tikrintojas.** Rinkiniui paleisk nepriklausomą peržiūrėtoją (kitas agentas ar žmogus): duok jam kadrus, duomenis ir `references/playbook.md` tikrinimo sąrašą. Pataisyk prieš atiduodamas. Šis žingsnis realiai sugauna melagingą „rekordinį“, numestą raidę ir nukirstą etiketę.
- Pataisius kadrą, jis yra naujas: tikrink iš naujo.

## 7. Atiduok

- Vienas PNG tinka įkelti į ataskaitą, skaidrę ar socialinį tinklą. Skaidrėms įdėk PNG į savo skaidrių įrankį.
- Dalinamas rinkinys: parodyk kaip statinį puslapį (aplankas su HTML ir PNG) ir patikrink nuorodą atsijungęs: puslapis atsidaro, šriftai ir paveikslėliai matomi.
- Publikuoti ar siųsti tik gavus užsakovo žodį.

## Santrauka

1 grafika = 1 išvada · antraštė atlaiko diagramą · forma pagal tai, ką sakai · tikri duomenys su vienu periodiškumu · matuojamos zonos, nulis persidengimų · tikras nulis stulpeliams ir plotui · šviesi tema ir lietuviškos raidės · šaltinis su data · kūrėjas nėra tikrintojas.
