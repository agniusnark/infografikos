# Formos pasirinkimas ir paletės

Pirma nusprendi, ką nori pasakyti, tik tada renkiesi formą. Forma yra pasakymo būdas, ne puošmena.

## 1. Kokį klausimą sprendžia grafika

| Nori pasakyti | Forma | Variklio funkcija |
|---|---|---|
| Kaip kas keitėsi laike | linija, plotas | `lineArea` |
| Kiek kartų didesnis ar mažesnis, kelių laikotarpių palyginimas | stulpeliai | `columns` |
| Kas virš ir kas po nuliu (augimas, skirtumas) | divergentiniai stulpeliai | `diverging` |
| Du dydžiai ir tarpas tarp jų | dvi juostos su skliaustu | `dualBars` |
| Dvi serijos laike ir jų skirtumas | du sutapę plotai | `dualArea` |
| Keli metai su tiksliomis reikšmėmis | lazdelės (lollipop) | `lollipop` |
| Dalis nuo visumos, viena dalis | spurga | `donutShare` |
| Skaičius, kurį žmogus gali „suskaičiuoti“ | piktogramos (izotipas) | `isotype` |
| Smailė ir nuopuolis vienoje serijoje | užpildyta linija su pažymėtu piku | `ridgeline` |

Kitų formų (2 skyrius) variklis neturi: reikia arba rašyti naują funkciją, arba imti kitą įrankį.

## 2. Pilnas formų žodynas

Kiekviena forma sako kitą dalyką. Pasirink pagal paskirtį, ne pagal tai, kas gražiau atrodo.

| Forma | Ką sako | Kada tinka | Pavojus |
|---|---|---|---|
| **Medžio žemėlapis** (treemap) | visuma, sudalyta į proporcingas dalis | nuo 20 iki 50 pozicijų, kategorijos aiškios | plotas turi būti proporcingas vertei, viena bendra skalė; per mažose plytelėse netelpa etiketės |
| **Organinė (Voronoi) mozaika** | dalis nuo visumos, daug mažų vienetų | įspūdinga tema, kur svarbi bendra forma | lengvai nuklysti nuo proporcijų; tikrink plotą |
| **Rikiuotos juostos** | griežta tvarka, tikslus palyginimas | „didžiausi 10“, kai svarbi vieta sąraše | sunku sugadinti; neperkrauk iliustracijomis |
| **Divergentinės ar dvipusės juostos** | kas yra į vieną ir į kitą pusę nuo vidurio | pokytis, balansas, dvi grupės | nulis turi būti pusiaukelėje, mastelis vienodas abiem pusėms |
| **Linija, laiko serija** | kaip keitėsi | ilgas laikotarpis | viena periodiškumo rūšis; ypatingų taškų etiketės |
| **Plotas** | kaip keitėsi ir kiek susikaupė | tik kai ašis prasideda nuo nulio | nukirsta ašis išpučia pokytį |
| **Sukrautas plotas, srautinė diagrama** | kaip keičiasi kategorijų sudėtis | kelios kategorijos ilgą laiką | vidurinės kategorijos sunkiai lyginamos |
| **Sankey (srautai)** | iš kur ateina ir kur nueina, su nuostoliu | biudžetas, energija, konversija | daug panašaus storio juostų virsta makaronais |
| **Žemėlapis su spalva** (choropleth) | vieta lemia reikšmę | kategorijos iki 12, nuosekli spalvų skalė | didelis plotas ≠ didelė reikšmė; normalizuok pagal gyventojus |
| **Kartograma** (plytelės žemėlapyje) | geografija, bet dydis yra metrika | kai žemėlapio plotas klaidina | plytelių išdėstymas turi priminti žemėlapį |
| **Srautų žemėlapis** | judėjimas tarp vietų | migracija, prekyba | rodyklės persidengia, rodyk tik didžiausias |
| **Burbulai ir pakavimas** | dydžių palyginimas apytiksliai | nuo 10 iki 30 pozicijų, žaismingai | tikslios reikšmės neįskaitomos; skaičiai ant burbulų |
| **Vienas didelis skaičius** | „štai kas svarbiausia“ | viena žinutė, daug oro | be konteksto skaičius nieko nesako |
| **Spurga, žiedas** | viena dalis nuo visumos | nuo 2 iki 4 dalių | kai dalių daugiau nei 4, diagrama neįskaitoma; geriau juostos |
| **Izotipas, piktogramos** | skaičius, išreikštas daiktais | „1 figūra = N“, aiški vienetų reikšmė | vienetas turi būti sveikas; paskutinė figūra dalinė skaičiuojama aiškiai |
| **Piktogramos masteliu** | dydžiai kaip siluetai vienas šalia kito | kontrastingi dydžiai (pastatas, žmogus) | tikslus santykis, ne dekoracija |
| **Mažos serijos** (small multiples) | ta pati diagrama daug kartų | viena metrika daugeliui objektų | vienoda skalė visuose langeliuose |
| **Burbulai burbuluose** | hierarchija | du lygiai | trečias lygis nebeįskaitomas |
| **Šešiakampių plytelės** | lygiaverčiai vienetai žemėlapyje | valstijos, apskritys | vienodas plytelės dydis; tai ne ploto matas |
| **Padalinta koncepcija** | ryškus palyginimas kūrybine forma | du poliai, kontrastas | forma neturi iškreipti proporcijų |

## 3. Pasirinkimo tvarka

1. Parašyk vieną sakinį: ką grafika turi įrodyti.
2. Pagal sakinį rask eilutę lentelėse. Jei tinka dvi, imk paprastesnę.
3. Pažiūrėk, ar variklis turi tinkamą funkciją (1 lentelė). Jei turi, imk jos stilių ir keisk duomenis. Jei ne, nuspręsk: pridėti naują funkciją ar parinkti artimiausią.
4. Prieš statydamas surask nuo 3 iki 4 savo srities geros infografikos pavyzdžių ir pažiūrėk, kaip išdėstytas viršus, etiketės ir poraštė. Kopijuoti reikia ne turinį, o kompoziciją.

## 4. Paletės

Visi šie variantai šviesūs. Paimti iš variklio 15 pavyzdžių; kiekvieną galima keisti, jei kontrastas lieka pakankamas (tekstas ant fono bent 4,5 : 1).

| Nuotaika | Fonas | Tekstas | Akcentas | Antraštės šriftas | Teksto šriftas |
|---|---|---|---|---|---|
| Šilta, ramu | `#F6F1E7` | `#20302B` | `#2E7D6B` | Fraunces | Hanken Grotesk |
| Šalta, griežta | `#F1F4F6` | `#1B2430` | `#E5533D` | Archivo | Hanken Grotesk |
| Garsiai, ryškiai | `#F7EFE0` | `#3A230F` | `#D2641E` | Anton | Hanken Grotesk |
| Gamta, augimas | `#EEF4EF` | `#17251C` | `#1E9E57` | Outfit | Hanken Grotesk |
| Minkšta, socialu | `#F3F0F7` | `#241C33` | `#7A4FD6` | Fraunces | Hanken Grotesk |
| Techniška, žalia | `#EDF2EC` | `#16261B` | `#256B4A` | Space Grotesk | Hanken Grotesk |
| Techniška, vienodo pločio šriftas | `#F4F4F1` | `#141414` | `#D8402C` | Space Mono | Space Mono |
| Šilta, auksinė | `#FBF6EE` | `#2A2013` | `#C98A1E` | Outfit | Hanken Grotesk |
| Švaru, mėlyna | `#FAFAF7` | `#152238` | `#2563C9` | Space Grotesk | Hanken Grotesk |
| Vanduo, logistika | `#EFF3F5` | `#14252E` | `#0F6E8C` | Outfit | Hanken Grotesk |

Taisyklės:

- Vienam lapui vienas akcentas. Antra spalva tik tada, kai grafikas pats turi dvi serijas.
- Fono šiluma turi atitikti temą: kreminė šilta ir „popierinė“, pilkšva šalta ir kaip skaičiuoklė.
- Kategorinėms diagramoms ribok iki 8 atspalvių; likusius sugrupuok į „kiti“.

## 5. Šriftai ir lietuviškos raidės

Variklis kraunasi šriftus iš „Google Fonts“ (reikia interneto). Šie 9 šriftai 2026-12-05 patikrinti: ą č ę ė į š ų ū ž ir didžiosios Ą Č Ę Ė Į Š Ų Ū Ž atvaizduojamos pačiame šrifte: Anton, Archivo, Bebas Neue, DM Sans, Fraunces, Hanken Grotesk, Outfit, Space Grotesk, Space Mono.

Šriftų versijos keičiasi. Anksčiau Fraunces numesdavo didžiąją „Ū“ (užrašas „Ūkis“ virsdavo „Ukis“); šiandien šis šriftas ją turi, bet ateityje tai gali vėl pasikeisti. Todėl `render.mjs` po kiekvieno kadro automatiškai tikrina, ar kuris nors tekstas nerodomas sisteminiu šriftu vietoj pasirinktojo, ir įspėja. Nauju šriftu pirma pagamink bandomąjį kadrą ir paskaityk įspėjimus.
