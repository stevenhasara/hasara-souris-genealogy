# Hasara & Souris Family Genealogy — Full Rebuild Handoff Brief

## 1. Mission & Critical Rules
Build a bespoke, heirloom-grade, 5-view interactive family genealogy web application (**React + Vite + TypeScript**) for the **Hasara & Souris** families, faithfully matching the editorial archival aesthetic and UX of the included reference video (`reference_video/viral_genealogy_demo.mp4`) and its 5 extracted keyframes (`reference_video/frames/frame1_tree.jpg` through `frame5_summary.jpg`).

### Non-Negotiable Requirements
1. **ROOT CENTERING RULE:** Center the entire family tree and 360° fan chart on **Lawrence "Larry" Hasara & Celeste Souris** (couple/generation root). **DO NOT** center the tree or fan chart on Steven Lawrence Hasara!
2. **NATIVE SCROLLING ON EVERY VIEW:** Every single view (Tree, Artifacts, Timeline, Places, Summary) MUST scroll smoothly and natively on both desktop and mobile viewports. **NEVER** lock `html`, `body`, or page wrappers with `overflow: hidden; height: 100vh` in a way that blocks vertical scrolling!
3. **REAL INTERACTIVE MAP (LEAFLET):** The Places view MUST use **Leaflet** (`leaflet` / `react-leaflet`) with CartoDB Positron or Voyager archival map tiles, numbered marker clusters, toggleable migration & WWII POW route arcs, and clickable location cards for all 13 verified locations. Do NOT use a broken or static inline SVG map.
4. **FULL-SIZE CLICK-TO-ZOOM ARTIFACT LIGHTBOX:** Every document scan in `artifacts/` must be copied into `public/artifacts/` and rendered generously in the Artifacts gallery, opening in a **full-screen click-to-zoom & drag-to-pan lightbox** (zoom in/out/reset buttons + mouse wheel / pinch zoom up to 350%+) alongside an AI-archivist extraction panel with highlighted bounding boxes, exact transcriptions, and primary source links.
5. **BUILD VERIFICATION:** Run `npm install` and `npm run build` and verify the production build succeeds with zero TypeScript or Vite errors.

---

## 2. Included Handoff Files
- `research/hasara_research.md` & `research/hasara_data.json` — Full Hasara line research report and structured JSON
- `research/souris_research.md` & `research/souris_data.json` — Full Souris line research report and structured JSON
- `artifacts/hasara/` — All original FamilySearch scans, Gary directory pages, Bishop Noll / Lew Wallace yearbooks, Holy Trinity parish patron page, and Slovak archival records
- `artifacts/souris/` — All original FamilySearch WWI/WWII draft cards, NARA MACR 1045 cover sheet, 379th Bomb Group photos/insignia, Kerwin Butler portrait, and 379th BGA Search #1203
- `reference_video/viral_genealogy_demo.mp4` — Original viral genealogy app reference video
- `reference_video/frames/frame1_tree.jpg` … `frame5_summary.jpg` — Keyframes of all 5 views (Tree, Artifacts, Timeline, Places, Summary)

---

## 3. Verified Family Data & Primary Sources (Including Dec 23–24, 2026 FamilySearch Breakthroughs)
*(Note: Some FamilySearch records below were discovered AFTER `research/hasara_research.md` and `research/souris_research.md` were written — treat the facts and URLs below as the authoritative latest state and merge them with the detailed JSON/MD files!)*

### Root Couple (Center of Tree & Fan Chart)
- **Lawrence "Larry" Hasara** (Paternal line: son of Steve George Hasara & Mary Lukacs; 6th of 7 children)
- **Celeste Souris** (Maternal line: daughter of Steve Peter Souris & Goldie Spaliaras)

---

### Paternal Line: HASARA & LUKACS (Slovakia / Hungary → Pennsylvania → Gary, Indiana)

#### Grandparents
- **Steve George Hasara** (b. ~1906, Pennsylvania; d. 2000)
  - Occupation: **Overhead crane operator at a steel mill** (confirmed in 1950 Gary, IN Census: `artifacts/hasara/familysearch/steve_hasara_1950_census_gary_3QHJ-5QHW-Q98J-Y.jpg`).
  - Married **Mary Lukacs** in 1929 (Lake County, IN marriage record: `artifacts/hasara/familysearch/steve_hasara_mary_lukacs_marriage_1929_3QS7-99XF-NV7H.jpg`).
  - 1940 & 1950 Gary Censuses: `artifacts/hasara/familysearch/steve_hasara_1940_census_gary_3QS7-L9MB-V69L.jpg`, `steve_hasara_1950_census_gary_3QHJ-5QHW-Q98J-Y.jpg`.
  - Parish patron at Holy Trinity Parish, Gary (1961 Golden Jubilee book p. 226).
  - Sources:
    - Find A Grave: https://www.findagrave.com/memorial/194790041/steve_george-hasara
    - FamilySearch Tree: https://ancestors.familysearch.org/en/273M-3MG/steve-george-hasara-1906-2000
    - WikiTree: https://www.wikitree.com/wiki/Hasara-3
- **Mary Lukacs** (wife of Steve George Hasara)
  - WikiTree: https://www.wikitree.com/wiki/Lukacs-352
  - In the 1950 Gary Census, her father **John M. Lukacs (age 63, b. ~1887 in Hungary)** and her sister **Theresa Lukacs (age 14)** lived in Steve & Mary Hasara's household!
- **All 7 Children of Steve George Hasara & Mary Lukacs** *(CRITICAL: Stephen & Ronald are SONS of Steve Hasara, NOT his brothers!)*:
  1. **Marianne Hasara** (oldest sister of Lawrence)
  2. **Stephen (Steve) Hasara** (Bishop Noll 1954 yearbook)
  3. **Ronald (Ron) Hasara** (Bishop Noll 1954 & 1956 yearbooks)
  4. **Gerald (Jerry) Hasara**
  5. **Anthony (Tony) Hasara** (Bishop Noll 1965 yearbook)
  6. **Lawrence ("Larry") Hasara** *(Root)*
  7. **Thomas (Tom) Hasara**

#### Great-Grandparents (Paternal)
- **John George Hasara (János Haszara)**
  - **DOB:** July 25, 1880
  - **Verified Home Village:** **Tulčík, Slovakia** (Prešov District, Šariš County — written **"Tultszik, Hungary"** on his naturalization records).
  - **Immigration:** Sailed from **Antwerp, Belgium** aboard the **SS Vaderland**, arriving in **New York around January 14, 1903**.
  - **1913 Naturalization (Primary Proof):** Allegheny County Declaration of Intention / Naturalization **#22889** (Nov 2, 1913) — FamilySearch: https://www.familysearch.org/ark:/61903/1:1:6K9W-G9HP (`artifacts/hasara/familysearch/janos_haszara_declaration_of_intention_1913.png` and `john_haszara_naturalization_1913_tulcsik_3Q9M-CSM5-J9FG-V.jpg`).
  - **Multi-Generation Steel Mill Legacy:**
    - WWI Draft Card: **Carnegie Steel Co. (Homestead Works)** (`artifacts/hasara/familysearch/john_hasara_WWI_draft_card_front_33SQ-G1NB-9KCX.jpg`).
    - 1942 WWII Draft Card: **Carnegie-Illinois Steel in Gary, IN**, living at **1130 W. 13th Ave., Gary, IN** (`artifacts/hasara/familysearch/john_george_hasara_WWII_draft_card_S3HT-DC33-Q8R.jpg`).
  - **Wife:** **Anna Hasara** (Find A Grave: https://www.findagrave.com/memorial/140748500/anna-hasara).
  - FamilySearch Tree Profile (`273M-TRN`): https://www.familysearch.org/en/tree/person/details/273M-TRN
- **John M. Lukacs** (b. ~1887, Hungary) — Father of Mary Lukacs; living with Steve & Mary Hasara in the 1950 Gary Census.

#### Unverified Lead (Flag Clearly as "Lead to Verify" — Do NOT Present as Proven!)
- **János Haszara (b. 1856)** & **Mária Fedor (b. 1859)**, married Nov 13, 1879 in Tulčík, Slovakia (listed on FamilySearch tree `273M-TRN`).
- **Verification status:** Five younger siblings of John Hasara (1882–1894) are confirmed in Tulčík Catholic parish registers under János Haszara & Mária Fedor, but John's own 1880 baptism and their 1879 marriage are not yet indexed and require checking raw Tulčík microfilm pages.

---

### Maternal Line: SOURIS & SPALIARAS (Greece → Texas → Gary, Indiana → WWII Europe → Florida)

#### Grandparents
- **Steve Peter Souris**
  - **Exact DOB:** **February 16, 1918**, Gary, Indiana (settled 1917 vs. 1918 discrepancy via Oct 16, 1940 draft card & Jul 31, 1941 Army enlistment; physical: `5'8"`, `147 lbs`, welterweight build).
    - Oct 16, 1940 Draft Card: https://www.familysearch.org/ark:/61903/1:1:QPWD-13HY
    - Jul 31, 1941 Army Enlistment (Chicago): https://www.familysearch.org/ark:/61903/1:1:K8GW-QPL
  - **Pre-War Life:** Worked at **Carnegie-Illinois Steel** (same steel company as John & Steve Hasara!); **3x Golden Gloves champion** and **7-2-1 pro welterweight boxer** (BoxRec: https://boxrec.com/en/box-pro/157160, BoxerList: https://boxerlist.com/boxer/steve-souris/123210).
  - **WWII Service (USAAF B-17G Bombardier & POW):**
    - Aircraft: **B-17G-10-DL `#42-37728`**, Squadron Code **`FR-G`**, **525th Bombardment Squadron**, **379th Bombardment Group ("Triangle K")**, stationed at **RAF Kimbolton**, Cambridgeshire, England.
    - **8 Combat Missions** (Sep 9 – Oct 9, 1943), ending on **Mission #36 (Oct 9, 1943)** targeting **Anklam / Arado Flugzeugwerke**, Germany; shot down and crashed near **Odense, Denmark at 12:35 hrs**.
    - **Missing Air Crew Report (MACR) #1045**, NARA `NAID 90900598`: https://catalog.archives.gov/id/90900598
    - **POW Route:** Captured in Denmark → **Stalag Luft III (Center Compound, Sagan / Żagań, Poland)** → **January 27, 1945 "Long March"** in sub-zero winter → **Stalag XIII-D (Nuremberg, Germany)** → **Stalag VII-A (Moosburg, Bavaria)** → Liberated April 29, 1945 by Patton's 14th Armored Division.
    - Military Times Valor: https://valor.militarytimes.com/recipient/recipient-374868/
    - American Air Museum Aircraft Page: https://www.americanairmuseum.com/archive/aircraft/42-37728
    - Army Air Corps Museum MACR 1045: https://www.armyaircorpsmuseum.org/missing-aircrew-reports/macr-01045-42-37728.cfm
  - **Post-War Life & Businesses:**
    - 1950 Gary Census (`1210 W. 5th Ave.`): Working as a **"candy maker"** in his father Peter's wholesale candy store (https://www.familysearch.org/ark:/61903/1:1:6XL6-SB3W).
    - Married **Goldie Spaliaras** on **April 24, 1950** in Lake County, IN (https://www.familysearch.org/ark:/61903/1:1:QV9M-KQZV).
    - Later co-owned **Souris Bros Gulf Service Station** at **3651 W. 4th Ave., Gary, IN** with brother Manuel Souris.
    - Retired to **Bradenton, Florida**; passed away in 2010.
    - Obituaries: https://www.legacy.com/us/obituaries/bradenton/name/steve-souris-obituary?id=9924750 and https://www.legacy.com/us/obituaries/post-tribune/name/steve-souris-obituary?id=23401957
- **Goldie Spaliaras** (wife of Steve Peter Souris; married Apr 24, 1950)
  - Daughter of **George & Sirmo Spaliaras**, from **Lousika, near Patras, Achaea, Greece**.

#### Great-Grandparents (Maternal)
- **Peter E. Souris** (b. ~1881, Greece; d. 1956, Gary, IN) & **Persephone Souris**
  - **Texas Before Gary:** 1930 Census (https://www.familysearch.org/ark:/61903/1:1:XH9C-784) reveals older daughters **Mary** and **Sophie** were born in **Texas (~1915–1917)** before the family moved to Gary right before Steve's Feb 1918 birth.
  - **Candy Shop Confirmed:** 1950 Gary Census (https://www.familysearch.org/ark:/61903/1:1:6XL6-SB3W) at **1210 W. 5th Ave., Gary, IN** lists Peter E. Souris (68) as **"Personal Proprietor" of a wholesale candy store**.
  - WWI (1918) & WWII (1942) Draft Cards: `artifacts/souris/familysearch/peter_souris_wwi_draft_1918.png`, `peter_souris_wwii_draft_1942.png`.
  - **Open Lead:** 1944 Hammond, IN Naturalization record (https://www.familysearch.org/ark:/61903/1:1:QVM8-WFHS) likely names Peter's exact Greek hometown — flag as an open research lead.
- **George & Sirmo Spaliaras** — Parents of Goldie Spaliaras; from **Lousika, near Patras, Achaea, Greece**.

---

## 4. Detailed WWII Crew, Mission Log & Boxing Record (from `research/souris_research.md`)
*(Full structured data is also in `research/souris_data.json` and `research/souris_research.md`.)*

- **WWII Unit, Aircraft & Mission:** Bombardier in the **525th Bomb Squadron, 379th Bomb Group (Heavy)**, Eighth Air Force, stationed at **RAF Kimbolton** (Station 117), England. Flew aboard Douglas-built **B-17G-10-DL**, serial number **42-37728** (fuselage code **FR-G**).
- **Shoot-Down & POW Captivity:** Shot down by flak/anti-aircraft fire on **October 9, 1943** (379th BG Mission #36 to **Anklam, Germany**, targeting the Arado aircraft factory — part of the 8th Air Force's "Black Week"). Aircraft crashed near **Odense, Denmark** at ~12:35 hrs (**MACR 1045**). All 10 crewmen survived and became POWs. Held ~18 months in German POW camps (**Stalag Luft III**, Sagan-Silesia; evacuated to Nuremberg-Langwasser) until return to U.S. military control in **May 1945**. Awarded the **Prisoner of War Medal**.
- **Pre-War Boxing Career:** 3-time **Golden Gloves** champion and professional welterweight boxer (1936–1940), with a documented pro record of **10 bouts: 7 wins (4 KOs/TKOs), 2 losses, 1 draw**, fighting in Chicago, Hammond (IN), and Milwaukee.
- **Gary, Indiana Family Business:** Co-operated **Souris Bros Gulf Service Station** at **3651 W. 4th Ave., Gary, IN** (verified in 1958 and 1964–1965 Gary/Calumet directories; sold/changed to Bainbridge Service Station by 1968).
- **Wife:** **Goldie Spaliaras** (born ~1924–1925; died **June 1, 1970**, age 45, Gary, IN).
- **Children:** **Celeste Souris** (m. Lawrence "Larry" Hasara), **Paulette Souris** (m. Patrick Horrigan), and **Peter Souris** (m. Lisa).
- **Parents (Great-Grandparents):** **Peter E. Souris** (born ~1880–1881; died **August 26, 1956**, age 75, Gary, IN) and **Persephone Souris** (born ~1890–1891; died **March 21, 1969**, age 78, Gary, IN). In the **1918–1919 Gary City Directory**, Peter E. Souris resided at **1336 Jefferson St., Gary, IN** and co-owned **Souris & Marsillos** (pool hall) at **33 W. 7th Ave., Gary, IN** with George Marsillos. Lifetime members of **Sts. Constantine & Helen Greek Orthodox Church** (Gary/Merrillville, IN).
- **Steve's Siblings:** **Sophie Souris** (m. Kambesis/Kambis/Cambis), **Mary Souris** (m. Turpa), **Irene K. Souris** (Dec 5, 1920 – Feb 17, 2017; m. George Turpa), and **Manuel P. Souris** (May 21, 1924 – Sep 3, 2013; WWII U.S. Army veteran).
- **Goldie Spaliaras's Parents & Greek Origin:** **George Spaliaras** (~1893–Apr 22, 1964) and **Sirmo (Selberis) Spaliaras** (d. Mar 29, 1971), **both born in Lusika (Lousika), near Patras, Achaea, Greece**, arrived in Gary, Indiana in **1921**.

### Probable / Needs Confirmation
- **Peter E. Souris's Candy Shop in Gary, IN:** Family tradition states Peter owned a candy shop in Gary. Publicly OCR-searchable Gary directories from 1918–1919 show him co-owning a pool hall (*Souris & Marsillos*, 33 W. 7th Ave.), while 1920s–1930s Gary directories on Internet Archive are telephone directories rather than full occupational listings. The candy shop name and address likely appear in the **1920, 1930, or 1940 U.S. Federal Census** occupation fields or Lake County business/newspaper archives (behind Ancestry/FamilySearch/Newspapers.com paywalls).
- **Peter & Persephone Souris's Exact Birth Village in Greece & Immigration Year:** Not yet found in open-web records; best verified via Peter E. Souris's **WWI Draft Registration Card (Sept 1918, Gary, IN)**, **1920/1930/1940 Census**, **Indiana Death Certificates (1956 & 1969)**, or **naturalization petitions**.
- **Go-Kart Track Memory:** Directory evidence strongly confirms **Souris Bros Gulf Service Station** (3651 W. 4th Ave., Gary, IN, 1958–c.1966). Whether Steve also owned or had an interest in a go-kart track (perhaps in the late 1960s/1970s in Lake County/Crown Point) was not found in digitized Gary telephone directories and can be confirmed with Steven's mom Celeste or uncle Peter.
- **Steve's "7 Daring Escapes":** Cited in both his *Bradenton Herald* and *Post-Tribune* obituaries ("held captive in German prison camps for 18 months and is well known for his 7 daring escapes"). Official NARA POW summary cards do not log escape attempts; details would be in his **IDPF / POW interrogation/debriefing file (MIS-X / E&E report)** at NARA or local Gary/Bradenton newspaper interviews.
- **Middle Initial Discrepancy (P. vs. T.):** Obituaries and Lake County death index list **Steve P. Souris** (likely patronymic *Peter*/*Panagiotis*). The NARA WWII POW database lists **Steve T. Souris** (ASN 0-738592) — a common keypunch transcription error on WWII punchcards, verified to be the same man via exact match of surname, given name, rank (2nd Lt., Air Corps), bombardier role on B-17G 42-37728, and capture date (October 9, 1943).

---


- **Pre-War Boxing Career:** 3-time **Golden Gloves** champion and professional welterweight boxer (1936–1940), with a documented pro record of **10 bouts: 7 wins (4 KOs/TKOs), 2 losses, 1 draw**, fighting in Chicago, Hammond (IN), and Milwaukee.
- **Gary, Indiana Family Business:** Co-operated **Souris Bros Gulf Service Station** at **3651 W. 4th Ave., Gary, IN** (verified in 1958 and 1964–1965 Gary/Calumet directories; sold/changed to Bainbridge Service Station by 1968).
- **Wife:** **Goldie Spaliaras** (born ~1924–1925; died **June 1, 1970**, age 45, Gary, IN).
- **Children:** **Celeste Souris** (m. Lawrence "Larry" Hasara), **Paulette Souris** (m. Patrick Horrigan), and **Peter Souris** (m. Lisa).
- **Parents (Great-Grandparents):** **Peter E. Souris** (born ~1880–1881; died **August 26, 1956**, age 75, Gary, IN) and **Persephone Souris** (born ~1890–1891; died **March 21, 1969**, age 78, Gary, IN). In the **1918–1919 Gary City Directory**, Peter E. Souris resided at **1336 Jefferson St., Gary, IN** and co-owned **Souris & Marsillos** (pool hall) at **33 W. 7th Ave., Gary, IN** with George Marsillos. Lifetime members of **Sts. Constantine & Helen Greek Orthodox Church** (Gary/Merrillville, IN).
- **Steve's Siblings:** **Sophie Souris** (m. Kambesis/Kambis/Cambis), **Mary Souris** (m. Turpa), **Irene K. Souris** (Dec 5, 1920 – Feb 17, 2017; m. George Turpa), and **Manuel P. Souris** (May 21, 1924 – Sep 3, 2013; WWII U.S. Army veteran).
- **Goldie Spaliaras's Parents & Greek Origin:** **George Spaliaras** (~1893–Apr 22, 1964) and **Sirmo (Selberis) Spaliaras** (d. Mar 29, 1971), **both born in Lusika (Lousika), near Patras, Achaea, Greece**, arrived in Gary, Indiana in **1921**.

### Probable / Needs Confirmation
- **Peter E. Souris's Candy Shop in Gary, IN:** Family tradition states Peter owned a candy shop in Gary. Publicly OCR-searchable Gary directories from 1918–1919 show him co-owning a pool hall (*Souris & Marsillos*, 33 W. 7th Ave.), while 1920s–1930s Gary directories on Internet Archive are telephone directories rather than full occupational listings. The candy shop name and address likely appear in the **1920, 1930, or 1940 U.S. Federal Census** occupation fields or Lake County business/newspaper archives (behind Ancestry/FamilySearch/Newspapers.com paywalls).
- **Peter & Persephone Souris's Exact Birth Village in Greece & Immigration Year:** Not yet found in open-web records; best verified via Peter E. Souris's **WWI Draft Registration Card (Sept 1918, Gary, IN)**, **1920/1930/1940 Census**, **Indiana Death Certificates (1956 & 1969)**, or **naturalization petitions**.
- **Go-Kart Track Memory:** Directory evidence strongly confirms **Souris Bros Gulf Service Station** (3651 W. 4th Ave., Gary, IN, 1958–c.1966). Whether Steve also owned or had an interest in a go-kart track (perhaps in the late 1960s/1970s in Lake County/Crown Point) was not found in digitized Gary telephone directories and can be confirmed with Steven's mom Celeste or uncle Peter.
- **Steve's "7 Daring Escapes":** Cited in both his *Bradenton Herald* and *Post-Tribune* obituaries ("held captive in German prison camps for 18 months and is well known for his 7 daring escapes"). Official NARA POW summary cards do not log escape attempts; details would be in his **IDPF / POW interrogation/debriefing file (MIS-X / E&E report)** at NARA or local Gary/Bradenton newspaper interviews.
- **Middle Initial Discrepancy (P. vs. T.):** Obituaries and Lake County death index list **Steve P. Souris** (likely patronymic *Peter*/*Panagiotis*). The NARA WWII POW database lists **Steve T. Souris** (ASN 0-738592) — a common keypunch transcription error on WWII punchcards, verified to be the same man via exact match of surname, given name, rank (2nd Lt., Air Corps), bombardier role on B-17G 42-37728, and capture date (October 9, 1943).

---


---

## 5. Exact 5-View Web App Specification (Match `reference_video/`)
Study `reference_video/viral_genealogy_demo.mp4` and `reference_video/frames/frame1_tree.jpg` through `frame5_summary.jpg` closely!

### Visual & Editorial System
- **Palette:** Warm archival parchment (`#FAF6EE` / `#F4EFE4`), warm stone borders (`#E2D9C8`), rich charcoal ink (`#1F1C18`), muted sepia secondary text (`#665E52`), refined lineage accents:
  - Hasara line: Deep archival slate/teal (`#2B5B6C`)
  - Lukacs line: Warm terracotta/ochre (`#B85D3B`)
  - Souris line: Aegean navy/cobalt (`#26467A`)
  - Spaliaras line: Olive/sage gold (`#6B7B3C`)
  - WWII / POW accent: Crimson archival seal (`#9E2A2B`)
- **Typography:** High-contrast editorial serif (`Cormorant Garamond` / `Playfair Display` / `Newsreader`) for titles, person names, and drop caps + clean humanist sans (`Inter` / `Plus Jakarta Sans`) for UI controls + monospace (`JetBrains Mono`) for archival dates, record IDs, and coordinates.
- **Navigation:** Clean, sticky top bar with title **"Hasara & Souris Family Archive"** and 5 crisp pill/tab views: **Tree**, **Artifacts**, **Timeline**, **Places**, **Summary**.

### View 1: Tree (`frame1_tree.jpg`)
- **360° Color-Coded SVG Fan Chart** centered on **Lawrence "Larry" Hasara & Celeste Souris** (NOT Steven L. Hasara!).
- Concentric rings radiating outward: Root Couple → Parents (Steve & Mary Hasara; Steve & Goldie Souris) → Grandparents (John & Anna Hasara; John M. Lukacs; Peter & Persephone Souris; George & Sirmo Spaliaras) → Great-Grandparents / Leads (János Haszara & Mária Fedor in Tulčík — visibly badged as "Unverified Lead").
- Include a clean toggle or section below/beside showing the **7 Hasara siblings** (Marianne, Stephen, Ronald, Gerald, Anthony, Lawrence, Thomas) and Souris siblings (Mary, Sophie, Manuel, etc.) so family structure is crystal clear.
- Smooth SVG zoom (+/−/reset) and drag-to-pan without hijacking normal page scroll (e.g., zoom via buttons or Ctrl+wheel).
- Clicking any person opens a rich **slide-out right drawer** with 4 tabs: **Story**, **Family**, **Sources** (clickable FamilySearch/NARA links), and **Notes** + clickable artifact thumbnails that jump straight to the zoomable lightbox.

### View 2: Artifacts (`frame2_artifacts.jpg`)
- Copy ALL real image scans from `artifacts/hasara/` and `artifacts/souris/` into `public/artifacts/`!
- Generous, museum-grade archival gallery grid with filter pills (`All`, `Hasara Line`, `Souris Line`, `WWII & POW`, `Yearbooks & Directories`).
- Every card shows a large, crisp thumbnail, document date, title, and archive badge.
- Clicking ANY artifact opens a **Full-Screen Click-to-Zoom & Drag-to-Pan Lightbox**:
  - Zoom controls (`50%` to `350%`, fit-to-screen, wheel zoom, pinch zoom, click-and-drag pan).
  - Toggleable **AI-Archivist Extraction Panel** showing highlighted bounding-box callouts on key facts (names, dates, villages, occupations), exact transcriptions, historical significance, and clickable primary source URLs.

### View 3: Timeline (`frame3_timeline.jpg`)
- Editorial vertical chronology spanning **1880–2010** with era dividers (Old World Origins, Ellis Island & Steel Mills, Gary Boom & Candy Shop, WWII Skies & Stalag Luft III, Post-War Family & Legacy).
- Interactive **`Stories` / `All`** density toggle + lineage filters (**`All`**, **`Hasara`**, **`Souris`**, **`WWII & POW`**).
- Clickable artifact thumbnails inline on timeline cards that open the zoomable lightbox.

### View 4: Places (`frame4_places.jpg`)
- **Real Leaflet interactive world map** (`leaflet` + `react-leaflet` or clean Leaflet component) using **CartoDB Positron / Voyager** archival tiles.
- **13 Verified Locations** with custom numbered markers/clusters:
  1. Tulčík ("Tultszik"), Prešov District, Slovakia (49.0833, 21.3167) — John Hasara's home village
  2. Antwerp, Belgium (51.2194, 4.4025) — SS Vaderland departure port (1903)
  3. Ellis Island / New York, NY (40.6995, -74.0396) — SS Vaderland arrival (Jan 14, 1903)
  4. Homestead / Pittsburgh (Allegheny County), PA (40.4059, -79.9117) — Carnegie Steel Homestead Works & 1913 Naturalization #22889
  5. Lousika (near Patras), Achaea, Greece (38.1333, 21.5667) — George & Sirmo Spaliaras home village
  6. Texas (1915–1917 stop) (31.9686, -99.9018) — Peter & Persephone Souris pre-Gary stop (daughters Mary & Sophie born)
  7. Gary, Indiana (41.5934, -87.3464) — Carnegie-Illinois Steel, 1130 W. 13th Ave., 1210 W. 5th Ave. Candy Store, 3651 W. 4th Ave. Gulf Station, Holy Trinity Parish, Bishop Noll
  8. Chicago, Illinois (41.8781, -87.6298) — Steve Souris Army Enlistment (Jul 31, 1941) & Golden Gloves / Pro Boxing
  9. RAF Kimbolton, Cambridgeshire, England (52.3017, -0.3917) — 379th BG / 525th BS home base
  10. Anklam / Odense, Denmark (55.4038, 10.4024) — Oct 9, 1943 Mission #36 shootdown & crash site (12:35 hrs)
  11. Stalag Luft III, Sagan (Żagań), Poland (51.6000, 15.3167) — Center Compound POW camp (1943–Jan 1945)
  12. Stalag XIII-D (Nuremberg) & Stalag VII-A (Moosburg), Germany (48.4667, 11.9333) — 1945 Long March destination & liberation (Apr 29, 1945)
  13. Bradenton, Florida (27.4989, -82.5748) — Steve & Goldie Souris retirement
- **Toggleable Route Arcs** (curved polylines): Hasara Migration Arc, Souris/Spaliaras Migration Arc, WWII Combat & POW Long March Route.
- **Region Quick-Zoom Presets** (`World`, `U.S. Midwest & Gary`, `Europe & WWII`, `Greece & Slovakia`) + scrollable clickable location cards synced with map selection.

### View 5: Summary (`frame5_summary.jpg`)
- Heirloom book-style narrative with serif typography, oversized drop caps, and sticky chapter navigation sidebar/toc.
- Inline clickable document snippets that open the artifact lightbox.
- Complete **B-17G `#42-37728` 10-Man Crew Table** and **8-Mission Combat Log**.
- Collapsible **10-Bout Pro Boxing Record (7-2-1)**.
- Dedicated **Open Research Leads** callout box (Peter Souris 1944 Hammond naturalization scan for Greek hometown; Tulčík 1880 parish baptism film for János Haszara & Mária Fedor).
- Clean **Print / Export** button with `@media print` styling.