# Hasara & Souris Interactive Genealogy Web App — Build Report

**Status:** Built, verified, visually audited (desktop `1440×950` and mobile `390×844`), and running locally with **zero TypeScript, Vite, or runtime console errors**.

---

## Live Local URLs

The local Vite development server is running right now so you can open it immediately:

- **Desktop (this PC):** [http://localhost:5173/](http://localhost:5173/)
- **Local Network (phone/tablet on same Wi-Fi):** `http://192.168.4.90:5173/`

### Restarting or Building Anytime
```powershell
cd C:\Users\steve\src\hasara-souris-genealogy

# Development server (port 5173)
npm run dev

# Production type-check + build (dist/)
npm run build

# Serve production build locally (port 4173)
npm run preview
```

---

## Architecture & Visual Craft

- **Stack:** React 18, TypeScript 5.7, Vite 6.4, Tailwind CSS 3.4, Leaflet 1.9.4, Lucide Icons.
- **Heirloom Editorial Design System:**
  - Warm archival parchment canvas (`#FAF6EE` / `#F4EFE4`), soft stone hairlines (`#E2D9C8`), charcoal ink (`#1F1C18`), and muted sepia metadata (`#665E52`).
  - Lineage-coded color system: **Hasara** Slate Teal (`#2B5B6C`), **Lukacs** Terracotta (`#B85D3B`), **Souris** Aegean Navy (`#26467A`), **Spaliaras** Olive Sage (`#6B7B3C`), and **WWII / POW** Crimson (`#9E2A2B`).
  - Typography via Google Fonts: `Cormorant Garamond` (display serif), `Newsreader` (editorial monograph body), `Plus Jakarta Sans` (clean UI controls), and `JetBrains Mono` (catalog IDs, dates, coordinates, serial numbers).
- **Smooth Native Scrolling Guaranteed:** `html` and `body` preserve `overflow-y: auto` with zero `100vh` scroll traps. The SVG fan chart only captures wheel zoom when `Ctrl`/`⌘` is held, and Leaflet disables aggressive scroll-wheel hijacking (`scrollWheelZoom: false`), keeping vertical scrolling silky on both desktop and mobile across all 5 views.
- **Global Archival Search (`Ctrl+K` / `⌘K`):** Instant search across all **33** people, **28** artifacts, **13** places, and **34** timeline events.

---

## Summary of the 5 Interactive Views

### 1. Tree (`src/views/TreeView.tsx`)
- **Centered on Root Couple:** **Lawrence "Larry" Hasara & Celeste Souris** sit in the center medallion (Paternal Left / Maternal Right), NOT Steven L. Hasara.
- **Interactive 360° SVG Fan Chart + Lineage Grid Toggle:**
  - **Ring 1 (Parents):** Steve George Hasara, Mary Marcella Lukacs, 2nd Lt. Steve Peter Souris (WWII B-17G Bombardier / POW badge), and Goldie Spaliaras.
  - **Ring 2 (All 8 Grandparents):** John George Hasara, Anna Pohar, John M. Lukacs, Martha Lukacs, Peter Emanuel Souris, Persephone Souris, George Spaliaras, and Sirmo Selberis Spaliaras.
  - **Ring 3 (Documented Leads):** Dashed amber unverified Tulčík leads (**János Haszara b. 1856** & **Mária Fedor b. 1859**) and **1944 Hammond Naturalization Lead (`Cythira, Greece?`)** clearly distinguished from verified primary records.
- **Click-to-Open Person Dossier (`src/components/PersonDrawer.tsx`):** 4 tabs (`Story`, `Family`, `Sources`, `Notes`), clickable family links, WWII military/POW cards, and clickable document scan thumbnails that launch the Lightbox.
- **Siblings & Extended Households Section:** Explicitly lists all **7 children of Steve George Hasara & Mary Lukacs** (noting **Stephen George Hasara** and **Ronald Hasara** are **SONS** of Steve Sr. and brothers of Larry), all **3 children of Steve P. Souris & Goldie Spaliaras**, and Generation 1 aunts/uncles (`Souris`, `Hasara`, `Lukacs`).

### 2. Artifacts (`src/views/ArtifactsView.tsx` + `src/components/ArtifactLightbox.tsx`)
- **All 28 Archival Records / 29 Local Assets Wired:** Every original scan and document from `artifacts/` was copied into `public/artifacts/` (0 missing, 0 unreferenced, all 29 verified HTTP 200).
- **Gallery & Archival Index Views:** Filterable by `All (28)`, `Hasara Line`, `Souris Line`, `WWII & POW`, and `Yearbooks & Directories`, plus instant keyword filtering.
- **Full-Size Click-to-Zoom & Drag-to-Pan Lightbox:**
  - Zoom **50%–400%** via buttons, quick presets (`200%`, `350%`), mouse wheel, double-click, keyboard (`+`/`-`/`0`/`←`/`→`/`Esc`), or mobile two-finger pinch.
  - Drag-to-pan across full-resolution scans, plus a one-click toggle to load the **5.4 MB uncompressed NARA MACR #1045** master scan and download links.
  - **Toggleable AI-Archivist Extraction Panel** with calibrated **highlighted bounding-box callouts** directly overlaid on primary scans (clicking any numbered callout smoothly zooms to 210% centered on that exact line of handwriting), verbatim transcriptions, genealogical significance, linked ancestor pills, and primary FamilySearch / NARA / Archive.org / BoxRec links.
  - Dedicated readable viewer for the archived June 2004 **379th BGA Looking4 Search #1203** email correspondence between Paulette Souris Henry and the 379th Bomb Group Association.

### 3. Timeline (`src/views/TimelineView.tsx`)
- **34 Chronological Milestones across 5 Eras (1880–2010):**
  1. *Old World Origins (1880–1902)*
  2. *Transatlantic Journeys & Carnegie Steel (1903–1928)*
  3. *Gary Households, Candy Stores & Boxing Rings (1929–1941)*
  4. *Triangle K, Black Week & Stalag Luft III (1942–1945)*
  5. *Postwar Gary, Bishop Noll & Bradenton Sunset (1946–2010)*
- Includes **`Stories` (22 key milestones) / `All (34)`** toggle, lineage filters (`All Lines`, `Hasara`, `Souris`, `WWII & POW`), clickable person chips, place jump links, and inline archival scan thumbnails opening directly in the Lightbox.

### 4. Places (`src/views/PlacesView.tsx`)
- **Real Interactive Leaflet World Map:** Uses zero-API-key archival basemaps with 3 selectable styles (**Archival Canvas** via Esri Light Gray Base + Reference with subtle warm sepia filter, **Historic Atlas** via Esri National Geographic, and **OpenStreetMap**).
- **All 13 Verified Locations Plotted with Custom Numbered Markers:** Tulčík (Slovakia), Antwerp (Belgium), Homestead/Munhall (PA), Youngstown (OH), Lousika/Patras (Greece), Austin/Waco (TX), Gary (IN), Chicago/Hammond/Milwaukee, RAF Kimbolton (England), Anklam/Aalborg/Korsør (Black Week shoot-down), Stalag Luft III (Żagań, Poland), Stalag XIII-D / VII-A (Nuremberg & Moosburg, Germany), and Bradenton/Bushnell (FL).
- **3 Toggleable Curved Route Arcs:** Hasara Migration Arc, Souris & Spaliaras Arc, and WWII Combat & POW Route.
- **4 Region Quick-Zoom Presets** (`World View`, `U.S. Midwest & Gary`, `Europe & WWII`, `Greece & Slovakia`), filterable right-hand Place Dossier card, and clickable 13-location directory grid below.

### 5. Summary (`src/views/SummaryView.tsx`)
- **Book-Style Editorial Monograph (*"Steel, Candy & Silver Wings"*):** Sticky left chapter TOC, oversized serif drop caps, and clickable inline primary-source document cards (launching the Lightbox directly from the narrative).
- **Key Verified Primary-Source Breakthroughs Highlighted:**
  - **1913 Declaration of Intention #22889** proving John George Hasara (`János Haszara`) was born July 25, 1880 in **"Tultszik, Hungary"** (Tulčík, Prešov District, Slovakia) and sailed from Antwerp aboard the **SS Vaderland**, arriving New York January 14, 1903.
  - **1940 & 1950 Gary Censuses** confirming Steve George Hasara Sr. as an **Overhead Crane Operator (Steel Mill)**, all 7 Hasara children, and John M. & Martha Lukacs living next door (1940) and in-household at 321 Monroe St. (1950).
  - **1918 WWI & 1942 WWII Draft Cards** for **Peter Emanuel Souris** documenting his Coffee House (`33 W 7th`), wholesale candy/cigar business (`1301 W. 5th Ave.`), and handwritten birthplace **"Cythira, Greece"** (Kythira island).
  - **Complete 10-Man B-17G `#42-37728` (FR-G) Crew Table** and **8-Mission Combat Log** (Missions 29–36, culminating in Black Week's Oct 9, 1943 raid on Anklam, Germany), Stalag Luft III → Long March → Moosburg POW chronology, and a **collapsible 10-bout professional welterweight boxing record** (`7–2–1, 4 KOs`).
  - Dedicated **Open Research Leads** callout box separating verified records from pending verification (Tulčík 1880 baptism film, Peter Souris 1944 Hammond naturalization file, Lukacs village of origin, and Greek Orthodox parish records).
- **Print / Export PDF** button styled with dedicated `@media print` rules.

---

## Verification Results

1. **TypeScript & Vite Production Build (`npm run build`):**
   - `tsc -b && vite build` passed with **0 errors and 0 warnings** (`2.43s`), cleanly split into `vendor-react`, `vendor-leaflet`, `vendor-icons`, and app bundles.
2. **Asset & Cross-Reference Audit:**
   - All **29** file paths under `public/artifacts/` exist on disk and returned **HTTP 200** with real binary/HTML payloads from the live server (**0 missing, 0 unreferenced**).
   - All cross-module references (`personIds`, `artifactIds`, `placeIds`) across `people.ts`, `artifacts.ts`, `timeline.ts`, `places.ts`, and `SummaryView.tsx` verified **100% valid**.
3. **Headless Chrome Visual & Functional Audit (Desktop `1440×950` + Mobile `390×844`):**
   - **0 console errors**, **0 uncaught page errors**, **0 broken images** across all 5 views.
   - Confirmed `html` and `body` `overflow-y: auto` with full native scrollability on every view (`scrollHeight`: Tree 2,182px, Artifacts 5,767px, Timeline 8,352px, Places 1,876px, Summary 9,114px) and zero horizontal overflow on mobile (`390px === 390px`).
   - Visually verified live map tiles (switched away from CartoDB after catching its new API-key watermark during visual inspection, replacing it with zero-API-key Esri Archival Canvas, Esri National Geographic Historic Atlas, and OpenStreetMap), centered root medallion spacing, PersonDrawer, and full-size zoomable ArtifactLightbox bounding-box alignment.
