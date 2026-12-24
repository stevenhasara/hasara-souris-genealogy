import { TimelineEraId, TimelineEvent } from '../types/genealogy';

export interface TimelineEraMeta {
  id: TimelineEraId;
  roman: string;
  title: string;
  years: string;
  subtitle: string;
}

export const TIMELINE_ERAS: TimelineEraMeta[] = [
  {
    id: 'old-world',
    roman: 'I',
    title: 'Old World Origins',
    years: '1880 – 1902',
    subtitle: 'Slovak hills of Šariš County, Hungary, and the Aegean & Peloponnese of Greece'
  },
  {
    id: 'ellis-steel',
    roman: 'II',
    title: 'Ellis Island & Steel Mills',
    years: '1903 – 1928',
    subtitle: 'SS Vaderland to New York, Homestead steel furnaces, Texas detour, and arrival in Gary'
  },
  {
    id: 'gary-boom',
    roman: 'III',
    title: 'Gary Boom, Ring Wars & Candy Shop',
    years: '1929 – 1941',
    subtitle: 'Hasara–Lukacs marriage, growing families, Golden Gloves titles, and pro welterweight bouts'
  },
  {
    id: 'wwii-pow',
    roman: 'IV',
    title: 'WWII Skies & Stalag Luft III',
    years: '1942 – 1945',
    subtitle: 'Eight combat missions from RAF Kimbolton, Black Week shootdown, 7 escapes & the Long March'
  },
  {
    id: 'postwar-legacy',
    roman: 'V',
    title: 'Post-War Family, Businesses & Legacy',
    years: '1946 – 2010',
    subtitle: 'Overhead cranes, West 5th Ave. candy store, Gulf station, Bishop Noll, and Bradenton twilight'
  }
];

export const TIMELINE_EVENTS: TimelineEvent[] = [
  // =========================================================================
  // ERA I — OLD WORLD ORIGINS (1880–1902)
  // =========================================================================
  {
    id: 'tl-1880-john-birth',
    date: 'July 25, 1880',
    sortKey: 18800725,
    yearLabel: '1880',
    era: 'old-world',
    title: 'Birth of John George Hasara (János Haszara) in Tulčík, Slovakia',
    subtitle: 'Verified by 1913 Declaration of Intention #22889',
    description:
      'Born in the eastern Slovak village of Tulčík ("Tultszik, Hungary"), Prešov District, Šariš County. Candidate parents János Haszara (b. 1856) & Mária Fedor (b. 1859) remain flagged as an unverified lead pending raw Tulčík baptism microfilm inspection.',
    lineage: 'hasara',
    isStory: true,
    confidence: 'confirmed',
    placeId: 'tulcik-slovakia',
    placeLabel: 'Tulčík, Prešov District, Slovakia',
    personIds: ['john-hasara', 'janos-haszara-1856', 'maria-fedor-1859'],
    artifactIds: ['art-john-decl-1913-scan'],
    sourceUrl: 'https://www.familysearch.org/ark:/61903/1:1:6K9W-G9HP',
    sourceLabel: 'Declaration #22889 (FamilySearch)'
  },
  {
    id: 'tl-1881-peter-birth',
    date: 'August / November 11, 1881',
    sortKey: 18810811,
    yearLabel: '1881',
    era: 'old-world',
    title: 'Birth of Peter Emanuel Souris in Greece',
    subtitle: '1942 WWII Draft Card notes "Cythira, Greece"',
    description:
      'Great-grandfather Peter Emanuel Souris is born in Greece. His 1942 WWII draft registration card writes "Cythira, Greece" (Kythira island) as his birthplace—a strong clue awaiting cross-verification in his 1944 Hammond naturalization file.',
    lineage: 'souris',
    isStory: true,
    confidence: 'confirmed',
    placeId: 'lousika-greece',
    placeLabel: 'Cythira (Kythira), Greece',
    personIds: ['peter-e-souris'],
    artifactIds: ['art-peter-souris-wwii-1942', 'art-peter-souris-wwi-1918'],
    sourceUrl: 'https://www.familysearch.org/ark:/61903/1:1:QVM8-WFHS',
    sourceLabel: '1944 Naturalization Lead'
  },
  {
    id: 'tl-1887-lukacs-birth',
    date: 'c. 1887 – 1890',
    sortKey: 18870101,
    yearLabel: 'c. 1887',
    era: 'old-world',
    title: 'Births of John M. & Martha Lukacs in Hungary & Anna Pohar (Feb 20, 1888)',
    description:
      'Across the old Kingdom of Hungary, Mary’s parents John M. Lukacs (~1887) and Martha (~1890) and Steve’s mother Anna Pohar (Feb 20, 1888) are born—future pillars of the Gary steelworker community.',
    lineage: 'hasara',
    isStory: false,
    confidence: 'confirmed',
    placeId: 'tulcik-slovakia',
    placeLabel: 'Kingdom of Hungary (Austria-Hungary)',
    personIds: ['john-m-lukacs', 'martha-lukacs', 'anna-pohar'],
    artifactIds: ['art-steve-1940-census']
  },
  {
    id: 'tl-1893-spaliaras-birth',
    date: 'c. 1890 – 1894',
    sortKey: 18930101,
    yearLabel: 'c. 1893',
    era: 'old-world',
    title: 'Persephone Souris & George & Sirmo (Selberis) Spaliaras Born in Greece',
    description:
      'Persephone Souris (~1890) and Goldie’s parents, George Spaliaras (~1893) and Sirmo Selberis, are born in Greece—the Spaliaras family hailing from Lousika near Patras in Achaea.',
    lineage: 'souris',
    isStory: false,
    confidence: 'confirmed',
    placeId: 'lousika-greece',
    placeLabel: 'Lousika, near Patras, Achaea, Greece',
    personIds: ['persephone-souris', 'george-spaliaras', 'sirmo-spaliaras'],
    artifactIds: []
  },

  // =========================================================================
  // ERA II — ELLIS ISLAND & STEEL MILLS (1903–1928)
  // =========================================================================
  {
    id: 'tl-1903-vaderland',
    date: 'January 14, 1903',
    sortKey: 19030114,
    yearLabel: '1903',
    era: 'ellis-steel',
    title: 'János Haszara Arrives in New York Aboard the SS Vaderland',
    subtitle: 'Sailed from Antwerp, Belgium → Port of New York → Homestead, PA',
    description:
      'Departing Antwerp aboard the Red Star Line steamship SS Vaderland, 22-year-old János Haszara lands in New York on or about January 14, 1903 and heads straight for Pennsylvania’s Monongahela steel valley.',
    lineage: 'hasara',
    isStory: true,
    confidence: 'confirmed',
    placeId: 'ellis-island-ny',
    placeLabel: 'Antwerp → Ellis Island / New York, NY',
    personIds: ['john-hasara'],
    artifactIds: ['art-john-decl-1913-scan', 'art-john-decl-1913-fs'],
    sourceUrl: 'https://www.familysearch.org/ark:/61903/1:1:6K9W-G9HP',
    sourceLabel: '1913 Declaration #22889'
  },
  {
    id: 'tl-1906-steve-hasara-birth',
    date: 'November 28, 1906',
    sortKey: 19061128,
    yearLabel: '1906',
    era: 'ellis-steel',
    title: 'Birth of Steve George Hasara in Homestead, Pennsylvania',
    description:
      'Born to Slovak immigrants John Hasara and Anna Pohar in the steel town of Homestead, Allegheny County, PA—establishing that Lawrence’s father was American-born and raised in nearby Munhall.',
    lineage: 'hasara',
    isStory: true,
    confidence: 'confirmed',
    placeId: 'homestead-pa',
    placeLabel: 'Homestead, Allegheny County, PA',
    personIds: ['steve-george-hasara', 'john-hasara', 'anna-pohar'],
    artifactIds: [],
    sourceUrl: 'https://www.findagrave.com/memorial/194790041/steve_george-hasara',
    sourceLabel: 'Find a Grave #194790041'
  },
  {
    id: 'tl-1911-mary-lukacs-birth',
    date: 'April 6, 1911',
    sortKey: 19110406,
    yearLabel: '1911',
    era: 'ellis-steel',
    title: 'Birth of Mary Marcella Lukacs in Youngstown Township, Ohio',
    description:
      'Daughter of Hungarian immigrants John M. and Martha Lukacs is born in Trumbull County, Ohio, before the Lukacs family migrates west to Gary, Indiana.',
    lineage: 'hasara',
    isStory: false,
    confidence: 'confirmed',
    placeId: 'homestead-pa',
    placeLabel: 'Youngstown Township, Trumbull County, OH',
    personIds: ['mary-lukacs', 'john-m-lukacs'],
    artifactIds: [],
    sourceUrl: 'https://www.wikitree.com/wiki/Lukacs-352',
    sourceLabel: 'WikiTree Lukacs-352'
  },
  {
    id: 'tl-1913-decl-22889',
    date: 'November 2, 1913',
    sortKey: 19131102,
    yearLabel: '1913',
    era: 'ellis-steel',
    title: 'John Haszara Files Declaration of Intention #22889 in Pittsburgh',
    subtitle: 'Swears birthplace "Tultszik, Hungary" & SS Vaderland arrival',
    description:
      'Residing at 849 Whitaker Rd. in Munhall, PA, 33-year-old laborer János Haszara appears before the U.S. District Court in Pittsburgh to renounce allegiance to the Austro-Hungarian crown and declare his intention to become an American citizen.',
    lineage: 'hasara',
    isStory: true,
    confidence: 'confirmed',
    placeId: 'homestead-pa',
    placeLabel: 'Pittsburgh / Munhall, PA',
    personIds: ['john-hasara'],
    artifactIds: ['art-john-decl-1913-scan', 'art-john-decl-1913-fs'],
    sourceUrl: 'https://www.familysearch.org/ark:/61903/1:1:6K9W-G9HP',
    sourceLabel: 'FamilySearch 6K9W-G9HP'
  },
  {
    id: 'tl-1915-souris-texas',
    date: 'c. 1915 – 1917',
    sortKey: 19150601,
    yearLabel: '1915–17',
    era: 'ellis-steel',
    title: 'Peter & Persephone Souris Live in Texas Before Moving to Gary',
    subtitle: 'Uncovered via 1930 Census — daughters Mary & Sophie born in Texas',
    description:
      'Before ever arriving on the shores of Lake Michigan, Peter Emanuel and Persephone Souris spend several years in Texas, where their older daughters Mary and Sophie are born.',
    lineage: 'souris',
    isStory: true,
    confidence: 'confirmed',
    placeId: 'texas-stop',
    placeLabel: 'Texas',
    personIds: ['peter-e-souris', 'persephone-souris', 'sophie-souris-kambesis', 'mary-souris-turpa'],
    artifactIds: [],
    sourceUrl: 'https://www.familysearch.org/ark:/61903/1:1:XH9C-784',
    sourceLabel: '1930 U.S. Census'
  },
  {
    id: 'tl-1918-steve-souris-birth',
    date: 'February 16, 1918',
    sortKey: 19180216,
    yearLabel: '1918',
    era: 'ellis-steel',
    title: 'Birth of Steve Peter Souris in Gary, Indiana',
    subtitle: 'Exact 1918 date confirmed by 1940 Draft Card & 1941 Army Enlistment',
    description:
      'Freshly relocated from Texas to Gary, Indiana, Peter and Persephone Souris welcome son Steve Peter Souris on February 16, 1918—settling the long-standing 1917 vs. 1918 family date discrepancy.',
    lineage: 'souris',
    isStory: true,
    confidence: 'confirmed',
    placeId: 'gary-in',
    placeLabel: 'Gary, Lake County, Indiana',
    personIds: ['steve-p-souris', 'peter-e-souris', 'persephone-souris'],
    artifactIds: ['art-peter-souris-wwi-1918'],
    sourceUrl: 'https://www.familysearch.org/ark:/61903/1:1:QPWD-13HY',
    sourceLabel: 'Oct 16, 1940 Draft Card'
  },
  {
    id: 'tl-1918-wwi-drafts',
    date: 'September 12, 1918',
    sortKey: 19180912,
    yearLabel: '1918',
    era: 'ellis-steel',
    title: 'Same-Day WWI Draft Cards: John Hasara in Homestead & Pete Emanuel Souris in Gary',
    description:
      'On the exact same national registration day—September 12, 1918—two future grandfathers sign their WWI draft cards 450 miles apart: John Hasara (Mill Worker at Carnegie Steel Homestead Works) in Munhall, PA, and Pete Emanuel Souris (self-employed Coffee House at 33 W. 7th Ave.) in Gary, IN.',
    lineage: 'union',
    isStory: true,
    confidence: 'confirmed',
    placeId: 'gary-in',
    placeLabel: 'Homestead, PA & Gary, IN',
    personIds: ['john-hasara', 'peter-e-souris'],
    artifactIds: ['art-john-wwi-1918', 'art-peter-souris-wwi-1918']
  },
  {
    id: 'tl-1920-hasara-gary',
    date: '1920',
    sortKey: 19200601,
    yearLabel: '1920',
    era: 'ellis-steel',
    title: 'John & Anna Hasara Relocate from Homestead to Gary, Indiana',
    description:
      'Following U.S. Steel’s colossal Gary Works, John and Anna Hasara bring their growing family—including 13-year-old Steve—west from Pennsylvania to Gary, joining Holy Trinity Slovak Parish.',
    lineage: 'hasara',
    isStory: true,
    confidence: 'probable',
    placeId: 'gary-in',
    placeLabel: 'Gary, Indiana',
    personIds: ['john-hasara', 'anna-pohar', 'steve-george-hasara'],
    artifactIds: []
  },
  {
    id: 'tl-1921-spaliaras-arrival',
    date: '1921',
    sortKey: 19210501,
    yearLabel: '1921',
    era: 'ellis-steel',
    title: 'George & Sirmo Spaliaras Emigrate from Lousika, Greece to Gary',
    description:
      'Goldie’s parents, George and Sirmo (Selberis) Spaliaras, arrive in Gary from Lousika near Patras, Greece. George joins American Bridge Co. and plays in Gary’s 1st Local Greek Band.',
    lineage: 'souris',
    isStory: false,
    confidence: 'confirmed',
    placeId: 'gary-in',
    placeLabel: 'Lousika, Greece → Gary, IN',
    personIds: ['george-spaliaras', 'sirmo-spaliaras'],
    artifactIds: []
  },
  {
    id: 'tl-1924-goldie-manuel',
    date: '1924 – 1925',
    sortKey: 19240521,
    yearLabel: '1924',
    era: 'ellis-steel',
    title: 'Births of Goldie Spaliaras & Manuel Souris; Greek School Class Photo',
    description:
      'Manuel P. Souris (May 21, 1924) and Goldie Spaliaras (~1924–25) are born in Gary; young Steve, Sophie, and Mary Souris pose together at Sts. Constantine & Helen Greek School.',
    lineage: 'souris',
    isStory: false,
    confidence: 'confirmed',
    placeId: 'gary-in',
    placeLabel: 'Gary, Indiana',
    personIds: ['goldie-spaliaras', 'manuel-p-souris', 'steve-p-souris'],
    artifactIds: []
  },

  // =========================================================================
  // ERA III — GARY BOOM, RING WARS & CANDY SHOP (1929–1941)
  // =========================================================================
  {
    id: 'tl-1929-hasara-marriage',
    date: 'Oct 23, 1929 / Jun 3, 1930',
    sortKey: 19291023,
    yearLabel: '1929',
    era: 'gary-boom',
    title: 'Marriage of Steve George Hasara & Mary Marcella Lukacs',
    subtitle: 'Lake County License #A-5255 (Crown Point)',
    description:
      'Steve George Hasara and Mary Marcella Lukacs take out Lake County Marriage License #A-5255 on October 23, 1929 (solemnized June 3, 1930 by Joseph Nemeth), launching a 54-year marriage and a family of seven children.',
    lineage: 'hasara',
    isStory: true,
    confidence: 'confirmed',
    placeId: 'gary-in',
    placeLabel: 'Crown Point / Gary, Indiana',
    personIds: ['steve-george-hasara', 'mary-lukacs'],
    artifactIds: ['art-marriage-1929']
  },
  {
    id: 'tl-1931-224-polk',
    date: 'Feb – May 1931',
    sortKey: 19310201,
    yearLabel: '1931',
    era: 'gary-boom',
    title: '224 Polk Street Newlywed Home & Birth of Marianne Hasara',
    description:
      'The February 1931 Gary telephone directory prints "Hasara Steve r 224 Polk … 6039." Three months later, on May 21, 1931, Steve and Mary welcome their eldest child and only daughter, Marianne Margaret Hasara.',
    lineage: 'hasara',
    isStory: false,
    confidence: 'confirmed',
    placeId: 'gary-in',
    placeLabel: '224 Polk St., Gary, Indiana',
    personIds: ['steve-george-hasara', 'mary-lukacs', 'marianne-hasara'],
    artifactIds: ['art-dir-1931-crop', 'art-dir-1931-page']
  },
  {
    id: 'tl-1936-hasara-sons',
    date: '1936 – 1938',
    sortKey: 19360212,
    yearLabel: '1936–38',
    era: 'gary-boom',
    title: 'Births of Stephen Harold (1936) & Ronald Robert (1938) Hasara',
    description:
      'Steve and Mary welcome sons Stephen Harold (Feb 12, 1936) and Ronald Robert (Jun 29, 1938) in Gary—older brothers to Lawrence.',
    lineage: 'hasara',
    isStory: false,
    confidence: 'confirmed',
    placeId: 'gary-in',
    placeLabel: 'Gary, Indiana',
    personIds: ['stephen-harold-hasara', 'ronald-robert-hasara'],
    artifactIds: ['art-steve-1940-census']
  },
  {
    id: 'tl-1936-boxing',
    date: 'Nov 30, 1936 – Apr 5, 1940',
    sortKey: 19361130,
    yearLabel: '1936–40',
    era: 'gary-boom',
    title: 'Steve Peter Souris: 3× Golden Gloves Champion & 7–2–1 Pro Welterweight Boxer',
    subtitle: 'Marigold Gardens, White City Arena, Hammond Civic Center & Milwaukee',
    description:
      'Starting with a TKO debut at Chicago’s Marigold Gardens at age 18, 5\'8", 147-lb Steve Souris fights 10 documented pro bouts—winning 7 (4 by KO/TKO) with 2 losses and 1 draw—while working at Carnegie-Illinois Steel.',
    lineage: 'souris',
    isStory: true,
    confidence: 'confirmed',
    placeId: 'chicago-il',
    placeLabel: 'Chicago, IL · Hammond, IN · Milwaukee, WI',
    personIds: ['steve-p-souris'],
    artifactIds: [],
    sourceUrl: 'https://boxrec.com/en/box-pro/157160',
    sourceLabel: 'BoxRec ID 157160'
  },
  {
    id: 'tl-1940-census-hasara',
    date: 'April 6, 1940',
    sortKey: 19400406,
    yearLabel: '1940',
    era: 'gary-boom',
    title: '1940 Gary Census: Hasara & Lukacs Households Side-by-Side at 1734 Van Buren St.',
    description:
      'Steve & Mary Hasara live at 1734 Van Buren St. with Marianne (8), Steve Jr. (4), and Ronald (2)—sharing the exact street number with Mary’s Hungarian-born parents, John (52) & Martha (50) Lukacs, and 5-year-old Theresa.',
    lineage: 'hasara',
    isStory: false,
    confidence: 'confirmed',
    placeId: 'gary-in',
    placeLabel: '1734 Van Buren St., Gary, IN',
    personIds: ['steve-george-hasara', 'mary-lukacs', 'john-m-lukacs', 'martha-lukacs'],
    artifactIds: ['art-steve-1940-census']
  },
  {
    id: 'tl-1941-enlistment',
    date: 'Oct 16, 1940 & Jul 31, 1941',
    sortKey: 19410731,
    yearLabel: '1940–41',
    era: 'gary-boom',
    title: 'Steve P. Souris Draft Card (Carnegie-Illinois Steel) & Chicago Army Enlistment',
    description:
      'Steve registers for the draft on Oct 16, 1940 (confirming Feb 16, 1918 DOB and employment at Carnegie-Illinois Steel—same steelworks as John & Steve Hasara) and enlists in the U.S. Army in Chicago on July 31, 1941, four months before Pearl Harbor.',
    lineage: 'wwii',
    isStory: true,
    confidence: 'confirmed',
    placeId: 'chicago-il',
    placeLabel: 'Gary, IN → Chicago, IL',
    personIds: ['steve-p-souris'],
    artifactIds: [],
    sourceUrl: 'https://www.familysearch.org/ark:/61903/1:1:K8GW-QPL',
    sourceLabel: '1941 Enlistment Record'
  },

  // =========================================================================
  // ERA IV — WWII SKIES & STALAG LUFT III (1942–1945)
  // =========================================================================
  {
    id: 'tl-1942-drafts-wings',
    date: '1942',
    sortKey: 19420427,
    yearLabel: '1942',
    era: 'wwii-pow',
    title: 'Steve Souris Earns USAAF Bombardier Wings; John Hasara & Peter Souris File WWII Draft Cards',
    description:
      'While Steve Souris earns his silver Bombardier wings and commission as 2nd Lieutenant, both immigrant patriarchs register in April 1942: John George Hasara (age 62, Gary Works, 1130 W. 13th Ave.) and Pete E. Souris (age 60, "Cythira, Greece," 1210 W. 5th Ave.).',
    lineage: 'wwii',
    isStory: false,
    confidence: 'confirmed',
    placeId: 'gary-in',
    placeLabel: 'Gary, IN & USAAF Training',
    personIds: ['steve-p-souris', 'john-hasara', 'peter-e-souris'],
    artifactIds: ['art-john-wwii-1942', 'art-peter-souris-wwii-1942']
  },
  {
    id: 'tl-1943-missions-29-35',
    date: 'Sep 9 – Oct 8, 1943',
    sortKey: 19430909,
    yearLabel: 'Sep–Oct ’43',
    era: 'wwii-pow',
    title: 'Seven Combat Missions with the 379th Bomb Group ("Triangle K") from RAF Kimbolton',
    subtitle: 'Missions #29–35: Vitry-en-Artois, Nantes (2×), Emden (2×), Frankfurt & Bremen',
    description:
      'Flying with the 525th Bomb Squadron out of RAF Kimbolton (Station 117), 2nd Lt. Steve Souris flies seven heavy-bomber daylight raids in four weeks—culminating on October 8 over Bremen’s U-boat pens on Day 1 of "Black Week."',
    lineage: 'wwii',
    isStory: true,
    confidence: 'confirmed',
    placeId: 'raf-kimbolton',
    placeLabel: 'RAF Kimbolton, Cambridgeshire, UK',
    personIds: ['steve-p-souris'],
    artifactIds: ['art-379-insignia', 'art-379-schweinfurt', 'art-379bga-1203']
  },
  {
    id: 'tl-1943-b17-assigned',
    date: 'October 3, 1943',
    sortKey: 19431003,
    yearLabel: 'Oct 3, ’43',
    era: 'wwii-pow',
    title: 'Brand-New B-17G #42-37728 ("FR-G") Assigned to 525th Bomb Squadron',
    description:
      'Douglas-built B-17G-10-DL serial #42-37728—one of the very first chin-turret B-17Gs in the ETO—reaches RAF Kimbolton just six days before its final flight.',
    lineage: 'wwii',
    isStory: false,
    confidence: 'confirmed',
    placeId: 'raf-kimbolton',
    placeLabel: 'RAF Kimbolton, UK',
    personIds: ['steve-p-souris'],
    artifactIds: ['art-379-kimbolton']
  },
  {
    id: 'tl-1943-anklam-odense',
    date: 'October 9, 1943 · 12:35 hrs',
    sortKey: 19431009,
    yearLabel: 'Oct 9, 1943',
    era: 'wwii-pow',
    title: 'Mission #36 (Anklam) — B-17G #42-37728 Shot Down Near Odense, Denmark (MACR #1045)',
    subtitle: 'Eighth Air Force "Black Week" · All 10 crewmen survive as POWs',
    description:
      'Forty-nine minutes after bombing the Arado aircraft factory at Anklam from 13,600 ft without fighter escort, flak brings down #42-37728 over Funen near Odense, Denmark at 12:35 hrs. Remarkably, Pilot Jim Lash, Co-Pilot Gene Zepek, Navigator Kerwin Butler, Bombardier Steve Souris, and all six gunners survive.',
    lineage: 'wwii',
    isStory: true,
    confidence: 'confirmed',
    placeId: 'odense-denmark',
    placeLabel: 'Anklam, Germany → Odense, Denmark',
    personIds: ['steve-p-souris'],
    artifactIds: ['art-macr-1045', 'art-kerwin-butler', 'art-379bga-1203'],
    sourceUrl: 'https://catalog.archives.gov/id/90900598',
    sourceLabel: 'NARA MACR #1045'
  },
  {
    id: 'tl-1943-stalag-luft-3',
    date: 'Oct 1943 – Jan 1945',
    sortKey: 19431020,
    yearLabel: '1943–45',
    era: 'wwii-pow',
    title: '18 Months as POW at Stalag Luft III & "7 Daring Escapes"',
    description:
      'Interned at Stalag Luft III near Sagan (Żagań, Poland)—recalled by daughter Paulette in Center Compound—2nd Lt. Steve Souris endures harsh Luftwaffe captivity and earns lasting family and obituary renown for seven daring escape attempts.',
    lineage: 'wwii',
    isStory: true,
    confidence: 'confirmed',
    placeId: 'stalag-luft-3',
    placeLabel: 'Stalag Luft III, Sagan (Żagań), Poland',
    personIds: ['steve-p-souris'],
    artifactIds: ['art-379bga-1203'],
    sourceUrl: 'https://valor.militarytimes.com/recipient/recipient-374868/',
    sourceLabel: 'Military Times Hall of Valor'
  },
  {
    id: 'tl-1944-gerald-birth',
    date: 'May 1944',
    sortKey: 19440517,
    yearLabel: '1944',
    era: 'wwii-pow',
    title: 'Birth of Gerald Wayne Hasara in Gary',
    description:
      'Back in Gary, Steve and Mary Hasara welcome their fourth child, Gerald W. "Jerry" Hasara (and around 1947–48, fifth child Anthony "Tony").',
    lineage: 'hasara',
    isStory: false,
    confidence: 'probable',
    placeId: 'gary-in',
    placeLabel: 'Gary, Indiana',
    personIds: ['gerald-hasara', 'anthony-hasara'],
    artifactIds: ['art-steve-1950-census']
  },
  {
    id: 'tl-1945-long-march',
    date: 'Jan 27 – Apr 29, 1945',
    sortKey: 19450127,
    yearLabel: '1945',
    era: 'wwii-pow',
    title: 'The Winter "Long March" to Nuremberg & Moosburg — Liberated April 29, 1945',
    subtitle: 'Stalag Luft III → Stalag XIII-D (Nuremberg) → Stalag VII-A (Moosburg)',
    description:
      'Evacuated into a sub-zero blizzard on January 27, 1945 ahead of the advancing Red Army, Steve survives the grueling Long March through Stalag XIII-D (Nuremberg) to Stalag VII-A (Moosburg, Bavaria), liberated April 29, 1945 by Patton’s 14th Armored Division and returned to U.S. military control in May 1945.',
    lineage: 'wwii',
    isStory: true,
    confidence: 'confirmed',
    placeId: 'nuremberg-moosburg',
    placeLabel: 'Sagan → Nuremberg → Moosburg, Germany',
    personIds: ['steve-p-souris'],
    artifactIds: ['art-379bga-1203']
  },

  // =========================================================================
  // ERA V — POST-WAR FAMILY, BUSINESSES & LEGACY (1946–2010)
  // =========================================================================
  {
    id: 'tl-1947-anna-death',
    date: 'March 22, 1947',
    sortKey: 19470322,
    yearLabel: '1947',
    era: 'postwar-legacy',
    title: 'Passing of Anna (Pohar) Hasara in Gary (age 59)',
    description:
      'Hasara matriarch Anna Pohar passes away in Gary on March 22, 1947; husband John follows eight years later on March 25, 1955.',
    lineage: 'hasara',
    isStory: false,
    confidence: 'confirmed',
    placeId: 'gary-in',
    placeLabel: 'Gary, Indiana',
    personIds: ['anna-pohar', 'john-hasara'],
    artifactIds: []
  },
  {
    id: 'tl-1950-censuses',
    date: 'April 1950',
    sortKey: 19500417,
    yearLabel: '1950',
    era: 'postwar-legacy',
    title: 'Dual 1950 Gary Censuses: Steel-Mill Crane Operator & West 5th Ave. Candy Store Confirmed',
    subtitle: '321 Monroe St. (Hasara & Lukacs) · 1210 W. 5th Ave. (Souris Wholesale Candy)',
    description:
      'In the same April 1950 census, Steve G. Hasara Sr. is recorded as an "Overhead crane operator, Steel Mill" (with father-in-law John M. Lukacs and Theresa in the home), while across town at 1210 W. 5th Ave., Peter E. Souris is "Personal Proprietor" of a wholesale candy store with war-veteran son Steve working as "candy maker."',
    lineage: 'union',
    isStory: true,
    confidence: 'confirmed',
    placeId: 'gary-in',
    placeLabel: '321 Monroe St. & 1210 W. 5th Ave., Gary, IN',
    personIds: [
      'steve-george-hasara',
      'mary-lukacs',
      'john-m-lukacs',
      'peter-e-souris',
      'steve-p-souris'
    ],
    artifactIds: ['art-steve-1950-census'],
    sourceUrl: 'https://www.familysearch.org/ark:/61903/1:1:6XL6-SB3W',
    sourceLabel: '1950 Souris Census'
  },
  {
    id: 'tl-1950-souris-marriage',
    date: 'April 24, 1950',
    sortKey: 19500424,
    yearLabel: '1950',
    era: 'postwar-legacy',
    title: 'Marriage of Steve Peter Souris & Goldie Spaliaras in Lake County',
    description:
      'Just days after the 1950 census, returned B-17 bombardier Steve Peter Souris marries Goldie Spaliaras on April 24, 1950, founding the household that raises Celeste, Paulette, and Peter.',
    lineage: 'souris',
    isStory: true,
    confidence: 'confirmed',
    placeId: 'gary-in',
    placeLabel: 'Lake County / Gary, Indiana',
    personIds: ['steve-p-souris', 'goldie-spaliaras', 'celeste-souris'],
    artifactIds: [],
    sourceUrl: 'https://www.familysearch.org/ark:/61903/1:1:QV9M-KQZV',
    sourceLabel: 'Indiana Marriage Record'
  },
  {
    id: 'tl-1954-1965-yearbooks',
    date: '1954 – 1965',
    sortKey: 19540601,
    yearLabel: '1954–65',
    era: 'postwar-legacy',
    title: 'Hasara Sons at Bishop Noll & Holy Trinity Golden Jubilee Patrons (1961)',
    description:
      'Steve Jr. (’54), Ron (’56), Gerald (’60), and Tony (’65) graduate from Bishop Noll Institute representing Holy Trinity Parish, where "Mr. and Mrs. Stephen Hasara Sr." are honored as 1961 Golden Jubilee Parish Patrons. Lawrence ("Larry") and youngest brother Thomas complete the seven children.',
    lineage: 'hasara',
    isStory: true,
    confidence: 'confirmed',
    placeId: 'gary-in',
    placeLabel: 'Gary & Hammond, Indiana',
    personIds: [
      'stephen-harold-hasara',
      'ronald-robert-hasara',
      'anthony-hasara',
      'lawrence-hasara',
      'steve-george-hasara'
    ],
    artifactIds: [
      'art-bn1954-steve',
      'art-bn1956-ron',
      'art-parish-1961-crop',
      'art-bn1965-anthony'
    ]
  },
  {
    id: 'tl-1958-gulf-station',
    date: '1958 – c. 1966',
    sortKey: 19580501,
    yearLabel: '1958–66',
    era: 'postwar-legacy',
    title: 'Souris Bros Gulf Service Station Opens at 3651 W. 4th Ave., Gary',
    description:
      'Steve P. Souris and brother Manuel P. Souris co-operate Souris Bros Gulf Service Station at 3651 W. 4th Avenue (documented in 1958 and 1964–65 Calumet/Gary directories), becoming a neighborhood fixture.',
    lineage: 'souris',
    isStory: true,
    confidence: 'confirmed',
    placeId: 'gary-in',
    placeLabel: '3651 W. 4th Ave., Gary, IN',
    personIds: ['steve-p-souris', 'manuel-p-souris'],
    artifactIds: []
  },
  {
    id: 'tl-1970-goldie-union',
    date: '1970s – 1984',
    sortKey: 19700601,
    yearLabel: '1970–84',
    era: 'postwar-legacy',
    title: 'Loss of Goldie (1970) & Mary (1984); Union of Lawrence "Larry" Hasara & Celeste Souris',
    description:
      'Goldie Spaliaras Souris passes away far too early on June 1, 1970 (age 45), and Mary Marcella (Lukacs) Hasara passes on March 9, 1984. The next chapter blooms as Lawrence "Larry" Hasara and Celeste Souris marry, uniting the Slovak–Hungarian and Greek–American family lines and raising Kristen, Trisha, and Steven.',
    lineage: 'union',
    isStory: true,
    confidence: 'confirmed',
    placeId: 'gary-in',
    placeLabel: 'Gary / Merrillville / Crown Point, IN',
    personIds: ['lawrence-hasara', 'celeste-souris', 'goldie-spaliaras', 'mary-lukacs'],
    artifactIds: []
  },
  {
    id: 'tl-2000-2010-bradenton',
    date: 'Jan 9, 2000 & Apr 29, 2010',
    sortKey: 20100429,
    yearLabel: '2000–10',
    era: 'postwar-legacy',
    title: 'Farewell in Bradenton: Steve George Hasara (2000) & Lt. Steve P. Souris (2010)',
    subtitle: 'Both grandfathers lived into their 90s on Florida’s Gulf Coast',
    description:
      'Steve George Hasara passes away January 9, 2000 in Bradenton at age 93 (buried in Merrillville, IN). Ten years later, on April 29, 2010—exactly 65 years to the day after Moosburg’s liberation—2nd Lt. Steve P. Souris passes away in Bradenton at age 92 and is laid to rest with full military honors at Florida National Cemetery.',
    lineage: 'union',
    isStory: true,
    confidence: 'confirmed',
    placeId: 'bradenton-fl',
    placeLabel: 'Bradenton & Bushnell, Florida',
    personIds: ['steve-george-hasara', 'steve-p-souris'],
    artifactIds: ['art-379bga-1203'],
    sourceUrl: 'https://www.legacy.com/us/obituaries/bradenton/name/steve-souris-obituary?id=9924750',
    sourceLabel: 'Bradenton Herald Obituary'
  }
];
