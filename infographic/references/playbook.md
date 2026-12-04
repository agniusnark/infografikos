# Infografikos vadovas: kaip sudėti kelis elementus į vieną aiškų lapą

Skirta tankioms redakcinėms infografikoms: vienas lapas, viena išvada, lape diagrama, skaičiai, trumpos pastabos ir šaltinis. Vienos diagramos mechaniką (ašys, spalvų matematika, žymekliai) spręsk atskirai; čia kalbama apie tai, kaip viską sudėti į lapą.

Kiekviena taisyklė turi skaičių ar aiškų požymį. Jei taisyklės patikrinti negalima, jos čia nėra. Skaičiai yra darbiniai pradiniai taškai, ne gamtos dėsniai: pakeisk, jei matai, kad lapas taip geriau skaitosi.

## 1. Nekintamas karkasas

Kad ir kokia tema ar stilius, karkasas išlieka:

1. **Išvada yra antraštėje.** Antraštė sako, ką rodo duomenys, o ne apie ką jie. Forma: `Veiksmas: teiginys` arba tiesiog pilnas teiginys („Nedarbas nukrito nuo 2023-ųjų piko“). Skaitytojas, matęs tik antraštę, jau žino esmę.
2. **Trijų pakopų viršus:** žymė, antraštė, paaiškinimas.
   - Žymė: didžiosiomis raidėmis, išretinta, maža (apie 2 % lapo aukščio), tema ar rodiklis.
   - Antraštė: didžiausias ir riebiausias šriftas lape (1080 px pločio lape apie 58 px), eilučių tarpas apie 1,0 (su labai dideliu šriftu iki 0,9). Visas antraštės blokas užima nuo 8 iki 12 % lapo aukščio.
   - Paaiškinimas: nuo 1 iki 3 eilučių, įprastas svoris, sako, ką rodo vertikalė ir koks laikotarpis.
3. **Etiketės ant elementų, ne legenda.** Reikšmė ir pavadinimas rašomi tiesiai prie stulpelio, linijos galo, sektoriaus. Legenda tik tada, kai ženklinti vietoje neįmanoma (pavyzdžiui, 12 kategorijų žemėlapis).
4. **Vienas argumentas lapui.** Kiekvienas elementas dirba antraštės teiginiui. Kas nedirba, išmetamas.
5. **Šaltinio juosta yra privaloma.** Be jos infografika yra paveikslėlis, ne dokumentas. Žr. 3 skyrių.

## 2. Tikslūs dydžiai

- **Kadro santykis pagal paskirtį:** portretas 1080 × 1350 (4:5, socialiniams tinklams ir straipsniams), ilgoms sąrašo infografikoms 1200 × 1560 arba 1200 × 1815, kvadratas 1200 × 1200 srautams, peizažas 1200 × 628 nuorodos peržiūrai.
- **Eksportas:** pagrindas 1080 ar 1200 px pločio; ryškumui piešk 2× (`--scale 2`) ir tikrink, kad failas liktų pakankamai mažas (kiekvienas šio paketo pavyzdys užima nuo 150 iki 250 KB).
- **Fonas beveik niekada ne gryna balta.** Šilta kreminė (`#F6F1E7`), šalta pilkšva (`#F1F4F6`) ar žalsva (`#EEF4EF`) skaitosi kaip popierius. Gryna balta tinka tik burbulų ar apskritimų paketams.
- **Šriftų skalė agresyvi.** Antraštė ir tekstas turi aiškiai skirtis dydžiu (antraštė 58 px, paaiškinimas 20 px, žyma 15 px 1080 px plotyje). Per bailus dydis yra pirmas ženklas, kad tai skaidrė, ne infografika.
- **Kampai beveik kvadratiniai** (nuo 0 iki 4 px). Dideli užapvalinimai primena programėlę, ne spaudą.
- **Bendra suma turi sutapti su dalimis.** Jei užrašas sako „iš viso 340 mln.“, dalys susideda į 340 mln. Kitaip raštu: „didžiausios 9 iš 1 240“.

## 3. Šaltinio juosta

Apatinis blokas, atskirtas plona linija:

- kairėje mažas ženklelis (įmonės, projekto ar šalies kodas),
- šalia dviejų eilučių tekstas: `Šaltinis: <kas paskelbė> · <svetainė>` ir `<institucija> · naujausi duomenys: <laikotarpis> · paimta <data>`.

Dvi datos svarbios dėl skirtingų dalykų: „naujausi duomenys“ sako, kokiam laikotarpiui skaičiai, „paimta“ sako, kada juos atsisiuntei. Be šaltinio ir datos grafika nėra tinkama skelbti, kad ir kaip gražiai atrodytų.

Naudok savo ženklelį ir spalvą, ne kitų leidinių.

## 4. Spalva

Vienam lapui parink **vieną** spalvų logiką pagal duomenų rūšį:

| Duomenys | Logika | Kaip |
|---|---|---|
| Pavadinimai be eilės (sektoriai, šalys) | kategorinė | viena spalva kategorijai, ne daugiau kaip 8; kiekviena su etikete |
| Vienas kiekybinis rodiklis (gyventojų tankis) | nuosekli | vieno atspalvio spalvų skalė, maži šviesūs, dideli tamsūs; tekstas tamsus šviesiame langelyje ir šviesus tamsiame |
| Skirtumas nuo nulio ar vidurkio | divergentinė | dvi spalvos nuo neutralaus vidurio (pavyzdžiui, teigiamas tamsus, neigiamas raudonas) |
| Dydį jau rodo plotas | vienspalvė | spalva tik pažymi bendrą temą |

Akcentas vienas: viena sodri spalva reikšmei, į kurią turi nukrypti akis (paskutinis taškas, didžiausias stulpelis). Likusi grafika neutralesnė.

Šiame pakete naudojamos tik šviesios paletės; tamsi tema nenaudojama. Paletės ir šriftų poros: `formos.md`, skyrius „Paletės“.

## 5. Tipografija

- Antraštė neša grafiką. Du patikimi registrai: **storas siauras groteskinis šriftas** (didžiosios, ryškus) arba **klasikinis šriftas su užraitymais** (serifinis), ramus ir autoritetingas. Nemaišyk abiejų viename lape.
- **Skaičiai yra herojai.** Reikšmė didelė ir stora, dažnai didesnė už etiketę prie jos. Pavadinimas yra išnaša.
- Teksto šriftas paprastas: humanistinis ar geometrinis groteskinis šriftas.
- **Lietuviškas skaičių formatas:** `2 886`, `7,2 %`, `20 292`, tūkstančių skyriklis yra nelaužomas tarpas, kablelis dešimtainis, procento ženklas po tarpo. Datos `2026-10-05` arba `2026 K3`.
- **Raidės ą č ę ė į š ų ū ž (ir didžiosios) turi būti pačiame šrifte.** Jei šriftas jų neturi, naršyklė tyliai ima kitą šriftą ir raidė atrodo svetima ar dingsta. Patikrinimas automatinis: `render.mjs` ĮSPĖJA apie kiekvieną tekstą, kuris rodomas sisteminiu šriftu vietoj pasirinktojo.
- Jokių ilgųjų brūkšnių tekste (vietoj jų kablelis, dvitaškis ar taškas), kabutės „ “.

## 6. Maketas ir skaitymo kelias

- **Skaitymo kelias:** antraštė, didžiausias elementas, tada mažėjimo tvarka. Didžiausias elementas viršuje kairėje ar pagrindinėje vietoje.
- **Tankis atsiranda grupuojant.** 50 elementų telpa viename lape, jei sugrupuoti į kelis aiškius pluoštus; pirma grupė, tada detalė.
- **Vertikalus ritmas:** viršus (žymė, antraštė, paaiškinimas, didysis skaičius) nuo 25 iki 30 %, laukas apie 62 %, šaltinio juosta apie 7 %.
- **Matuojamų zonų principas.** Maketas yra CSS tinklelis `antraštė / laukas / poraštė`. Diagrama piešiama tik lauke, todėl tekstas fiziškai negali persidengti su grafiku. Paskutinio taško etiketė dedama lauko viduje (`text-anchor: end`), kad dešinysis kraštas jos nenukirstų. Pirma ašies žymė `text-anchor: start`, kad „2021“ nevirstų „021“.
- **Pirmos ašies žymės susidūrimas.** Jei serija prasideda metų pabaigoje, pirmos ir antros metų žymės atsiduria vienoje vietoje. Variklis pirmą žymę tokiu atveju išmeta.
- **Tinklelis:** elementai lygiuojami į bendras linijas; nelygūs kraštai atrodo mėgėjiškai. Tarpai tarp langelių nuo 4 iki 8 px.

## 7. Anotacijos

Anotacijos daro iš diagramos istoriją:

- Daugiausia **3 pastabos** lape. Kiekviena: trumpas sakinys, vienas paryškintas žodis, susieta su konkrečiu elementu.
- **Ypatingų taškų etiketės:** aukščiausias ir žemiausias taškas su reikšme ir laikotarpiu („24,1 %, 2022-09“), ne kiekvienas taškas.
- **Eilutės pavadinimas prie galo**, jos spalva, be legendos.
- **Rodyklė ar nuoroda** (plona linija, trikampis) prie elemento, kurį komentuoji. Linija neturi kirsti kito teksto.
- **Priartinimo langelis** ilgai serijai: apvesk dalį, žemiau parodyk ją didesnę.
- **Kontrastas prisitaiko:** balta ant tamsios plytelės, tamsi ant šviesios, skaičiuojama kiekvienai plytelei.

## 8. Diagramų teisingumas

- **Stulpeliai ir lazdelės su tikru nulio pagrindu.** Aukštis proporcingas vertei, kitaip grafikas meluoja. Variklyje tai `scaleY(..., 'exact')`.
- **Plotas po linija tik su nuliu.** Užpildytas plotas virš nukirstos ašies išpučia pokytį. Jei nulio nėra, piešk tik liniją ir parašyk „Vertikali ašis nepradedama nuo nulio“.
- **Plotas proporcingas vertei.** Medžio žemėlapyje, burbuluose ir sektoriuose reikšmei lygus plotas, ne plotis ar aukštis atskirai. Ranka sudėlioti flex stulpeliai tyliai meluoja: 109 reikšmės plytelė gali išeiti mažesnė už 88.
- **Viena bendra skalė visam laukui.** Stulpelinis medžio žemėlapis (vienas stulpelis kategorijai) teisingas tik tada, kai visi stulpeliai naudoja tą pačią „pikselių už vienetą“ konstantą; stulpelių apačios tada būna nelygios. Pilnam stačiakampiui naudok tikrą squarify algoritmą: pirma kategorijos, paskui elementai joje.
- **Per maža plytelė etiketei = per didelis užmojis.** Nerodyk visų: palik „didžiausios N“ ir plytelę „kiti“, arba imk stulpelinę diagramą. Plytelės nedidink, kad tilptų tekstas.
- **Sezoniškumas.** Ketvirčio nominalusis BVP: pirmas ketvirtis visada žemiausias, ketvirtas aukščiausias. Antraštė „rekordas“ ar „auga“ turi atlaikyti grafiką: lygink tuos pačius ketvirčius arba rodyk sezoniškai išlygintą seriją.
- **Periodiškumo spąstai.** Tas pats rodiklis gali laikyti mėnesines, ketvirtines ir metines reikšmes po vienu vardu; viename grafike turi būti tik vienas periodiškumas, kitaip metinės sumos atrodo kaip 12 kartų didesni šuoliai.
- **Išvestiniai skaičiai** (procentai, skirtumai) skaičiuojami ir sutikrinami su šaltiniu; antraštėje esantis skaičius imamas iš duomenų, ne iš galvos (variklio pavyzdžiuose antraštės yra šablonai su `fmt(...)`).

## 9. Tikrinimo sąrašas

Eik iš eilės:

1. **Antraštė yra išvada**, ne tema.
2. **Forma** parinkta pagal tai, ką reikia pasakyti (`formos.md`).
3. **Viena spalvų logika**, kategorinė iki 8 atspalvių.
4. **Kadras ir fonas:** santykis pagal paskirtį, ne gryna balta.
5. **Antraštės pakopos:** žymė, didelė antraštė (aiškiai didesnė už tekstą), paaiškinimas.
6. **Etiketės ant elementų**, legenda tik jei neišvengiama.
7. **Sugrupuota,** didžiausia vietoje, kuri pirma patraukia akį.
8. **Ne daugiau kaip 3 pastabos,** ypatingų taškų reikšmės su laikotarpiu.
9. **Šaltinio juosta** su šaltiniu, laikotarpiu ir paėmimo data.
10. **Matuok, ne „atrodo“:**
    - tikras nulis stulpeliams ir lazdelėms, ir plotui po linija;
    - ploto santykis lygus reikšmių santykiui (3 plytelės, plotas / vertė, tas pats skaičius dviejų ženklų tikslumu);
    - bendra suma lygi dalių sumai arba pažymėta „didžiausios N iš M“;
    - kiekviena etiketė skaitoma 100 % mastelio, nė viena nenukirsta dešiniame krašte;
    - lietuviškos raidės teisingos (automatinė šriftų patikra švari, ir akimis pažiūrėta);
    - skaitytojas, matęs tik antraštę ir poraštę, supranta esmę ir pasitiki.

## 10. Draudimai

- Nekopijuok kitų leidinių ženklų, logotipų ir juostų; studijuok schemą, naudok savo ženklą.
- Jokios legendos, kai tilpsta etiketės.
- Jokio bailaus šrifto: antraštė, dydžiu mažai besiskirianti nuo teksto, yra skaidrė.
- Jokios vaivorykštės spalvų skalės kategorijoms: daugiau kaip 8 atspalvių skaitytojas neatskiria, todėl sugrupuok kategorijas.
- Jokios grafikos be nurodyto šaltinio.
- Jokios dekoracijos, kuri iškreipia duomenis (3D stulpelis, perspektyva, nukirsta ašis be pažymos).
- Jokio medžio žemėlapio ar burbulų, kurių dydžiai nustatyti iš akies, ne pagal reikšmę.
- Jokio žemo kontrasto teksto ant spalvotos plytelės.
