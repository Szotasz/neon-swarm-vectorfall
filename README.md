# 🚀 NEON SWARM: Vectorfall

> *„One ship. Endless neon swarm. Graze death for the high score.”*

Egyetlen, önálló HTML-fájlból álló, látványos **űrhajós arcade lövölde** — külső függőség nélkül, dupla kattintással megnyitható a böngészőben.

**A különlegessége nem a játék, hanem ahogyan készült:** a teljes játékot a **Claude Opus 4.8** tervezte, kódolta, bírálta és csiszolta — emberi kézzel írt kódsor nélkül —, a Claude Code új **Dynamic Workflows** funkciójával vezérelve.

🎮 **Játszd élőben:** https://szotasz.github.io/neon-swarm-vectorfall/
📊 **Opus 4.8 prezentáció:** https://szotasz.github.io/neon-swarm-vectorfall/opus48-prezentacio.html

---

## 🎥 Ez egy demó

Ez a projekt a **Claude Opus 4.8** és a **Dynamic Workflows** képességeinek bemutatójaként készült, a **2026. június 5-én, 19:00-kor** bemutatásra kerülő videómhoz.

A cél egyetlen kérdés megválaszolása volt: *mire képes egy mai csúcsmodell, ha nem egyetlen menetben próbál megoldani egy feladatot, hanem maga szervez köré egy egész „csapatot"?*

### Az eredeti prompt

A teljes projekt — koncepció, kód, látvány, hang, hibajavítás — **egyetlen** alábbi mondatból született:

```text
Készíts egy random űrhajós játékot Dynamic Workflow segítségével.
Legyen látványos, és egy nagy HTML, amit meg tudok nyitni böngészőben.
```

Semmilyen további utasítás, kézi szerkesztés vagy „csiszold még itt" iteráció nem történt. Amit a böngészőben látsz, az ennek az egy mondatnak a kimenete.

---

## 🧠 Hogyan készült? — A Dynamic Workflow

A **Dynamic Workflows** lényege, hogy a Claude nem egy fix forgatókönyvet követ, hanem **futásidőben ír egy JavaScript orchestrációs szkriptet**, amely tucatnyi–több száz párhuzamos al-ügynököt (subagent) indít, majd ellenőrzi a saját munkáját, mielőtt bármi a felhasználóhoz érne.

Az ehhez a játékhoz írt teljes orchestrációs szkript itt megtekinthető: [`dynamic-workflow.js`](./dynamic-workflow.js)

A pipeline négy fázisból állt:

| Fázis | Mi történt | Ügynökök |
|---|---|---|
| **1. Design** | 3 különböző játékkoncepció párhuzamos kidolgozása (arcade lövölde · aszteroida-túlélő · gravitációs runner), majd egy szintézis-ügynök ezekből gyúrt **egyetlen, erős dizájn-specifikációt** | 3 + 1 |
| **2. Build** | A **közös specből 3 független, teljes implementáció** készült, eltérő hangsúllyal: *látvány* / *játékérzet* / *robusztusság* — mindegyik a saját HTML-fájljába | 3 |
| **3. Judge** | 3 zsűri-ügynök, egyenként **más-más szemüvegen** át (lefut-e a kód · vizuális látvány · játékmenet) pontozta mindhárom jelöltet, majd az összesített pontszám döntött | 3 |
| **4. Polish** | QA-review → a győztesre egy javító-ügynök **40 hibajavítást és csiszolást** alkalmazott (a másik két jelölt legjobb ötleteit is átemelve) → végül egy release-ellenőr statikusan igazolta, hogy hibátlanul fut | 3 |

### A zsűri döntése

Az összesített pontszámok (3 zsűri × 10 pont):

| Jelölt | Hangsúly | Pontszám | „Nem fut le" jelzés |
|---|---|---|---|
| candidate-1 | látvány | 21.5 | 0 |
| **candidate-2** | **játékérzet** | **🏆 26** | 0 |
| candidate-3 | robusztusság | 22.5 | 0 |

A győztes „játékérzet"-build lett az alap, majd ráépültek a másik kettő legjobb vizuális ötletei: sodródó ködfelhő (nebula), parallax csillagmező, graze-gyűrű, lövedék-nyomvonalak, szegmentált boss-életcsík.

### Számokban

- **13 al-ügynök** dolgozott a feladaton
- **~1,23 millió token** elhasználva
- **~30 perc** teljes futásidő
- **152 eszközhívás**
- Végső ellenőrzés: `runsClean ✓`, polish-pontszám **9/10**, **0 kritikus hiba**, `node --check` zöld

---

## 🎮 Hogyan kell játszani

| Művelet | Billentyű | Alternatíva |
|---|---|---|
| Mozgás (8 irány) | nyilak / `WASD` | egér / touch thumbstick |
| Tűz | `Space` / `Z` (tartva: auto-fire) | bal egérgomb / tap-hold |
| Overdrive | `Shift` / `X` (ha tele a méter) | jobb egérgomb / on-screen gomb |
| Szünet | `P` / `Esc` | |
| Start / újraindítás | `Enter` / `Space` | |
| Upgrade-kártya választása | `1` / `2` / `3` | |

**Cél:** élj túl minél tovább az eszkalálódó neon-hullámokban, szedd a comboszorzót, súrold a halált (*graze*) extra pontért, és győzd le a bosst — **THE MONOLITH**-ot. A legjobb pontszámod `localStorage`-ban marad.

---

## 🛠️ Technikai részletek

- **Egyetlen `index.html` fájl** — se CDN, se webfont, se hálózati kérés, se asset-fájl. Offline, `file://`-ről is fut.
- **Render:** Canvas 2D, `requestAnimationFrame` + delta-idő alapú mozgás (frame-rate független), `devicePixelRatio`-tudatos.
- **Hang:** procedurális WebAudio — minden hangeffekt kódból generált, nincs hangfájl.
- **Látvány:** többrétegű parallax csillagmező, additív/izzó részecskerendszerek, hajtómű- és lövedék-nyomvonalak, screen shake, near-miss slow-mo, kromatikus aberráció Overdrive alatt, vignetta, pontszám-popupok.
- ~2400 sor, ~96 KB, nulla build-lépés.

---

## 📚 Háttér — az Anthropic bejelentései

- **Claude Opus 4.8 bemutatása** → https://www.anthropic.com/news/claude-opus-4-8
- **Dynamic Workflows a Claude Code-ban** → https://claude.com/blog/introducing-dynamic-workflows-in-claude-code

A Claude Opus 4.8-at az Anthropic 2026. május 28-án jelentette be; a Dynamic Workflows ezzel együtt érkezett, és lehetővé teszi, hogy a Claude Code futásidőben felépített, akár **1000 párhuzamos al-ügynököt** koordináló orchestrációval álljon neki a legösszetettebb feladatoknak.

---

## 📁 A repó tartalma

| Fájl | Mi ez |
|---|---|
| [`index.html`](./index.html) | Maga a játék (egyetlen önálló fájl) |
| [`dynamic-workflow.js`](./dynamic-workflow.js) | A teljes orchestrációs szkript, ami megépítette a játékot |
| [`opus48-prezentacio.html`](./opus48-prezentacio.html) | „Claude Opus 4.8 — AI a mindennapokban" prezentáció |

---

## 📝 Licenc

[MIT](./LICENSE) — szabadon használható, módosítható, megosztható.

---

<sub>Készítette: **Claude Opus 4.8** (Dynamic Workflows), Claude Code-ban — 2026. június.</sub>
