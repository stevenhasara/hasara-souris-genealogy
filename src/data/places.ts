import { Place, RouteArc } from '../types/genealogy';

/**
 * All 13 Verified Locations with exact coordinates from HANDOFF_BRIEF.md
 */
export const PLACES: Place[] = [
  {
    id: 'tulcik-slovakia',
    number: 1,
    name: 'Tulčík ("Tultszik"), Prešov District, Slovakia',
    shortName: 'Tulčík, Slovakia',
    region: 'Prešov District · Historical Šariš County',
    country: 'Slovakia',
    dateSpan: '1880 – 1903',
    lat: 49.0833,
    lng: 21.3167,
    lineage: 'hasara',
    headline: 'Verified ancestral village of John George Hasara (János Haszara)',
    description:
      'Nestled in the rolling Šariš hills northeast of Prešov, Tulčík—written "Tultszik, Hungary" on John Hasara’s 1913 Declaration of Intention #22889—is the proven birthplace (July 25, 1880) and last foreign residence of the Hasara immigrant patriarch. Five younger Haszara siblings (1882–1894) appear in Tulčík Roman Catholic parish registers under candidate parents János Haszara & Mária Fedor (lead pending 1880 microfilm verification).',
    events: [
      {
        year: 'Nov 1879',
        title: 'Candidate parents János Haszara & Mária Fedor married (Unverified Lead)',
        personId: 'janos-haszara-1856',
        personName: 'János Haszara & Mária Fedor',
        lineage: 'hasara'
      },
      {
        year: 'Jul 25, 1880',
        title: 'Birth of John George Hasara (János Haszara)',
        personId: 'john-hasara',
        personName: 'John George Hasara',
        lineage: 'hasara'
      },
      {
        year: 'Jan 1903',
        title: 'Last foreign residence prior to sailing from Antwerp',
        personId: 'john-hasara',
        personName: 'John George Hasara',
        lineage: 'hasara'
      }
    ],
    personIds: ['john-hasara', 'janos-haszara-1856', 'maria-fedor-1859'],
    artifactIds: ['art-john-decl-1913-scan', 'art-john-decl-1913-fs'],
    sources: [
      {
        id: 'src-pl-tulcik',
        label: '1913 Declaration of Intention #22889 — "Tultszik, Hungary"',
        url: 'https://www.familysearch.org/ark:/61903/1:1:6K9W-G9HP',
        repository: 'FamilySearch'
      }
    ]
  },
  {
    id: 'antwerp-belgium',
    number: 2,
    name: 'Antwerp, Belgium',
    shortName: 'Antwerp, Belgium',
    region: 'Red Star Line Emigration Port',
    country: 'Belgium',
    dateSpan: 'Jan 1903',
    lat: 51.2194,
    lng: 4.4025,
    lineage: 'hasara',
    headline: 'Departure port of the SS Vaderland (January 1903)',
    description:
      'One of Europe’s great emigration gateways for Slovak travelers leaving Austria-Hungary. Here 22-year-old János Haszara boarded the Red Star Line transatlantic steamer SS Vaderland bound for New York.',
    events: [
      {
        year: 'Early Jan 1903',
        title: 'János Haszara embarks aboard the SS Vaderland for America',
        personId: 'john-hasara',
        personName: 'John George Hasara',
        lineage: 'hasara'
      }
    ],
    personIds: ['john-hasara'],
    artifactIds: ['art-john-decl-1913-scan'],
    sources: [
      {
        id: 'src-pl-antwerp',
        label: 'Declaration of Intention #22889 (lists Antwerp & SS Vaderland)',
        url: 'https://www.familysearch.org/ark:/61903/1:1:6K9W-G9HP',
        repository: 'FamilySearch'
      }
    ]
  },
  {
    id: 'ellis-island-ny',
    number: 3,
    name: 'Ellis Island / New York, NY',
    shortName: 'Ellis Island, NY',
    region: 'Port of New York',
    country: 'United States',
    dateSpan: 'Jan 14, 1903',
    lat: 40.6995,
    lng: -74.0396,
    lineage: 'hasara',
    headline: 'SS Vaderland arrival in the United States (January 14, 1903)',
    description:
      'Sworn on his 1913 federal Declaration of Intention, János Haszara stepped onto American soil at the Port of New York on or about January 14, 1903, beginning the journey inland to the steel mills of western Pennsylvania.',
    events: [
      {
        year: 'Jan 14, 1903',
        title: 'SS Vaderland arrives at the Port of New York',
        personId: 'john-hasara',
        personName: 'John George Hasara',
        lineage: 'hasara'
      }
    ],
    personIds: ['john-hasara'],
    artifactIds: ['art-john-decl-1913-scan', 'art-john-decl-1913-fs'],
    sources: [
      {
        id: 'src-pl-ellis',
        label: 'Declaration of Intention #22889 (Port of New York, Jan 14, 1903)',
        url: 'https://www.familysearch.org/ark:/61903/1:1:6K9W-G9HP',
        repository: 'FamilySearch'
      }
    ]
  },
  {
    id: 'homestead-pa',
    number: 4,
    name: 'Homestead / Pittsburgh (Allegheny County), PA',
    shortName: 'Homestead / Pittsburgh, PA',
    region: 'Allegheny County · Monongahela Steel Valley',
    country: 'United States',
    dateSpan: '1903 – 1920',
    lat: 40.4059,
    lng: -79.9117,
    lineage: 'hasara',
    headline: 'Carnegie Steel Homestead Works, Steve’s 1906 birth & 1913 Naturalization #22889',
    description:
      'The American crucible of the Hasara family. John Hasara worked at Carnegie Steel’s iconic Homestead Works while living in Munhall (849 Whitaker Rd. in 1913; 144 Smiths Lane in 1918). He married Anna Pohar here, swore Declaration of Intention #22889 in Pittsburgh on November 2, 1913, and welcomed children including Steve George Hasara (Nov 28, 1906) and Margaret (Dec 18, 1915).',
    addresses: [
      '849 Whitaker Rd., Munhall, PA (1913 Declaration)',
      '144 Smiths Lane, Munhall, PA (1918 WWI Draft)',
      'Carnegie Steel Co. — Homestead Works, Munhall, PA',
      'U.S. District Court, Pittsburgh, PA (Nov 2, 1913)'
    ],
    events: [
      {
        year: 'Nov 28, 1906',
        title: 'Birth of Steve George Hasara in Homestead',
        personId: 'steve-george-hasara',
        personName: 'Steve George Hasara',
        lineage: 'hasara'
      },
      {
        year: 'Nov 2, 1913',
        title: 'John Haszara files Declaration of Intention #22889 in Pittsburgh',
        personId: 'john-hasara',
        personName: 'John George Hasara',
        lineage: 'hasara'
      },
      {
        year: 'Dec 18, 1915',
        title: 'Birth of daughter Margaret Martina "Nan" Hasara',
        personId: 'margaret-hasara-skolak',
        personName: 'Margaret Skolak',
        lineage: 'hasara'
      },
      {
        year: 'Sep 12, 1918',
        title: 'WWI Draft Card — Mill Worker at Carnegie Steel Homestead Works',
        personId: 'john-hasara',
        personName: 'John George Hasara',
        lineage: 'hasara'
      }
    ],
    personIds: [
      'john-hasara',
      'anna-pohar',
      'steve-george-hasara',
      'mary-h-suzich',
      'anna-albertine-hasara',
      'agnes-hasara-steffus',
      'margaret-hasara-skolak'
    ],
    artifactIds: ['art-john-decl-1913-scan', 'art-john-wwi-1918'],
    sources: [
      {
        id: 'src-pl-homestead',
        label: '1913 Declaration #22889 & 1918 WWI Draft Registration Card',
        url: 'https://www.familysearch.org/ark:/61903/1:1:6K9W-G9HP',
        repository: 'FamilySearch'
      }
    ]
  },
  {
    id: 'lousika-greece',
    number: 5,
    name: 'Lousika (near Patras), Achaea, Greece',
    shortName: 'Lousika, Greece',
    region: 'Achaea · Peloponnese (and Kythira island lead)',
    country: 'Greece',
    dateSpan: '1881 – 1921',
    lat: 38.1333,
    lng: 21.5667,
    lineage: 'spaliaras',
    headline: 'Ancestral village of George & Sirmo Spaliaras (plus Peter Souris’s Greek roots)',
    description:
      'Located near the western Peloponnesian port of Patras, Lousika ("Lusika") is the documented birthplace of Goldie’s parents, George Spaliaras (~1893) and Sirmo (Selberis) Spaliaras, who sailed for Gary, Indiana in 1921. Further south in the Aegean/Ionian sea lies Kythira ("Cythira, Greece"), written as birthplace on Peter Emanuel Souris’s 1942 WWII draft card.',
    events: [
      {
        year: '1881',
        title: 'Birth of Peter Emanuel Souris in Greece ("Cythira" on 1942 Draft Card)',
        personId: 'peter-e-souris',
        personName: 'Peter E. Souris',
        lineage: 'souris'
      },
      {
        year: 'c. 1893',
        title: 'Birth of George Spaliaras in Lousika, near Patras',
        personId: 'george-spaliaras',
        personName: 'George Spaliaras',
        lineage: 'spaliaras'
      },
      {
        year: '1921',
        title: 'George & Sirmo (Selberis) Spaliaras emigrate to Gary, Indiana',
        personId: 'sirmo-spaliaras',
        personName: 'George & Sirmo Spaliaras',
        lineage: 'spaliaras'
      }
    ],
    personIds: ['george-spaliaras', 'sirmo-spaliaras', 'peter-e-souris', 'persephone-souris'],
    artifactIds: ['art-peter-souris-wwii-1942'],
    sources: [
      {
        id: 'src-pl-lousika',
        label: 'Sts. Constantine & Helen Jubilee Book (1975) — Spaliaras Memorial',
        url: 'https://archive.org/details/saints-constantineand-helen-greek-orthodox-church-19131975-images',
        repository: 'Internet Archive'
      }
    ]
  },
  {
    id: 'texas-stop',
    number: 6,
    name: 'Texas (1915–1917 Stop)',
    shortName: 'Texas (1915–1917)',
    region: 'Pre-Gary Southern Sojourn',
    country: 'United States',
    dateSpan: 'c. 1915 – 1917',
    lat: 31.9686,
    lng: -99.9018,
    lineage: 'souris',
    headline: 'Peter & Persephone Souris’s newly uncovered stop before Gary',
    description:
      'A surprise revelation from the 1930 U.S. Census: before putting down lifelong roots in Gary, Indiana, Peter Emanuel and Persephone Souris lived in Texas between roughly 1915 and 1917, where their older daughters Mary and Sophie were born. They moved north to Lake County just before Steve Peter Souris arrived in February 1918.',
    events: [
      {
        year: 'c. 1915–1917',
        title: 'Daughters Mary and Sophie Souris born in Texas',
        personId: 'sophie-souris-kambesis',
        personName: 'Mary & Sophie Souris',
        lineage: 'souris'
      },
      {
        year: 'Late 1917',
        title: 'Souris family migrates north to Gary, Indiana',
        personId: 'peter-e-souris',
        personName: 'Peter & Persephone Souris',
        lineage: 'souris'
      }
    ],
    personIds: ['peter-e-souris', 'persephone-souris', 'sophie-souris-kambesis', 'mary-souris-turpa'],
    artifactIds: [],
    sources: [
      {
        id: 'src-pl-texas',
        label: '1930 U.S. Census, Gary, IN (lists Texas birthplaces for Mary & Sophie)',
        url: 'https://www.familysearch.org/ark:/61903/1:1:XH9C-784',
        repository: 'FamilySearch'
      }
    ]
  },
  {
    id: 'gary-in',
    number: 7,
    name: 'Gary, Indiana',
    shortName: 'Gary, Indiana',
    region: 'Lake County · Heart of Both Families',
    country: 'United States',
    dateSpan: '1918 – 1989',
    lat: 41.5934,
    lng: -87.3464,
    lineage: 'union',
    headline: 'Steel mills, wholesale candy store, Gulf station, parishes & union of Larry & Celeste',
    description:
      'The crossroads where Slovak, Hungarian, and Greek branches converged. Here John Hasara, Steve Hasara, John Lukacs, and Steve Souris all labored for Carnegie-Illinois Steel; Peter Souris ran his coffee house and West 5th Ave. wholesale candy store; Steve & Manuel Souris ran Souris Bros Gulf Service Station; Hasara children attended Holy Trinity and Bishop Noll; and Lawrence "Larry" Hasara married Celeste Souris.',
    addresses: [
      '1130 W. 13th Ave. — John George Hasara home (1942)',
      '224 Polk St. — Steve & Mary Hasara (Feb 1931 directory)',
      '1734 Van Buren St. — Hasara & Lukacs households (1940 Census)',
      '321 Monroe St. — Steve & Mary Hasara + John & Theresa Lukacs (1950 Census)',
      'Madison St. & 12th Ave. — Holy Trinity Slovak Parish',
      '33 W. 7th Ave. & 1336 Jefferson St. — Peter Souris Coffee House / Souris & Marsillos (1918)',
      '1210 W. 5th Ave. & 1301 W. 5th Ave. — Souris Wholesale Candy Store & Home (1942–1968)',
      '3651 W. 4th Ave. — Souris Bros Gulf Service Station (1958–c.1966)',
      '1057 Jackson St. & 452 Fillmore St. — George & Sirmo Spaliaras',
      'Bishop Noll Institute (Hammond) & Sts. Constantine & Helen Greek Orthodox Church'
    ],
    events: [
      {
        year: 'Feb 16, 1918',
        title: 'Birth of Steve Peter Souris',
        personId: 'steve-p-souris',
        personName: 'Steve Peter Souris',
        lineage: 'souris'
      },
      {
        year: '1920–1921',
        title: 'Hasara (1920) & Spaliaras (1921) families settle in Gary',
        personId: 'john-hasara',
        personName: 'John Hasara & George Spaliaras',
        lineage: 'union'
      },
      {
        year: '1929–1930',
        title: 'Marriage of Steve George Hasara & Mary Marcella Lukacs',
        personId: 'steve-george-hasara',
        personName: 'Steve & Mary Hasara',
        lineage: 'hasara'
      },
      {
        year: 'Apr 1950',
        title: '1950 Censuses confirm Crane Operator & Candy Store; Steve & Goldie wed Apr 24',
        personId: 'steve-p-souris',
        personName: 'Hasara & Souris Families',
        lineage: 'union'
      },
      {
        year: '1954–1965',
        title: 'Bishop Noll yearbooks, Souris Bros Gulf Station & Holy Trinity Jubilee',
        personId: 'lawrence-hasara',
        personName: 'Hasara & Souris Families',
        lineage: 'union'
      }
    ],
    personIds: [
      'lawrence-hasara',
      'celeste-souris',
      'steve-george-hasara',
      'mary-lukacs',
      'steve-p-souris',
      'goldie-spaliaras',
      'john-hasara',
      'anna-pohar',
      'john-m-lukacs',
      'peter-e-souris',
      'persephone-souris',
      'george-spaliaras',
      'sirmo-spaliaras'
    ],
    artifactIds: [
      'art-marriage-1929',
      'art-dir-1931-crop',
      'art-steve-1940-census',
      'art-steve-1950-census',
      'art-john-wwii-1942',
      'art-peter-souris-wwi-1918',
      'art-peter-souris-wwii-1942',
      'art-parish-1961-full',
      'art-bn1954-steve',
      'art-bn1956-ron',
      'art-bn1965-anthony'
    ],
    sources: [
      {
        id: 'src-pl-gary-1950',
        label: '1950 Gary Censuses (Hasara & Souris)',
        url: 'https://www.familysearch.org/ark:/61903/1:1:6XL6-SB3W',
        repository: 'FamilySearch'
      }
    ]
  },
  {
    id: 'chicago-il',
    number: 8,
    name: 'Chicago, Illinois',
    shortName: 'Chicago, Illinois',
    region: 'Midwest Boxing Circuit & Army Enlistment',
    country: 'United States',
    dateSpan: '1936 – 1941',
    lat: 41.8781,
    lng: -87.6298,
    lineage: 'souris',
    headline: 'Pro welterweight boxing arenas & July 31, 1941 Army enlistment',
    description:
      'Just up the Lake Michigan shore from Gary, Chicago’s legendary Marigold Gardens and White City Arena hosted seven of Steve Peter Souris’s ten documented professional welterweight bouts (including his TKO pro debut on Nov 30, 1936 and consecutive 1939 KOs). On July 31, 1941, Steve enlisted in the U.S. Army here, trading boxing gloves for USAAF bombardier wings.',
    addresses: [
      'Marigold Gardens (817 W. Grace St., Chicago)',
      'White City Arena (63rd St. & South Park Ave., Chicago)',
      'U.S. Army Induction Station, Chicago (Jul 31, 1941)'
    ],
    events: [
      {
        year: 'Nov 30, 1936',
        title: 'Pro boxing debut — TKO win over Tony Michaels at Marigold Gardens',
        personId: 'steve-p-souris',
        personName: 'Steve Peter Souris',
        lineage: 'souris'
      },
      {
        year: 'Dec 1939',
        title: 'Back-to-back KO victories at White City Arena',
        personId: 'steve-p-souris',
        personName: 'Steve Peter Souris',
        lineage: 'souris'
      },
      {
        year: 'Jul 31, 1941',
        title: 'Enlists in U.S. Army in Chicago',
        personId: 'steve-p-souris',
        personName: 'Steve Peter Souris',
        lineage: 'pow'
      }
    ],
    personIds: ['steve-p-souris'],
    artifactIds: [],
    sources: [
      {
        id: 'src-pl-chi-box',
        label: 'BoxRec — Steve Souris Pro Record (7-2-1)',
        url: 'https://boxrec.com/en/box-pro/157160',
        repository: 'BoxRec'
      },
      {
        id: 'src-pl-chi-enlist',
        label: 'U.S. Army Enlistment Record (Jul 31, 1941)',
        url: 'https://www.familysearch.org/ark:/61903/1:1:K8GW-QPL',
        repository: 'FamilySearch'
      }
    ]
  },
  {
    id: 'raf-kimbolton',
    number: 9,
    name: 'RAF Kimbolton, Cambridgeshire, England',
    shortName: 'RAF Kimbolton, UK',
    region: 'USAAF Station 117 · Eighth Air Force',
    country: 'United Kingdom',
    dateSpan: 'Sep – Oct 1943',
    lat: 52.3017,
    lng: -0.3917,
    lineage: 'pow',
    headline: 'Home base of the 379th Bomb Group ("Triangle K") & 525th Bomb Squadron',
    description:
      'From the concrete runways of RAF Kimbolton (Station 117) in Cambridgeshire, 2nd Lt. Steve P. Souris flew eight perilous heavy-bomber missions between September 9 and October 9, 1943 with the 525th Bomb Squadron. On October 3, brand-new Douglas-built B-17G-10-DL #42-37728 (FR-G) arrived here—just six days before lifting off for Anklam.',
    events: [
      {
        year: 'Sep 9 – Oct 8, 1943',
        title: 'Flies Missions #29–35 to Vitry, Nantes, Emden, Frankfurt & Bremen',
        personId: 'steve-p-souris',
        personName: '2nd Lt. Steve P. Souris',
        lineage: 'pow'
      },
      {
        year: 'Oct 3, 1943',
        title: 'B-17G #42-37728 (FR-G) assigned to 525th BS',
        personId: 'steve-p-souris',
        personName: '2nd Lt. Steve P. Souris',
        lineage: 'pow'
      },
      {
        year: 'Oct 9, 1943',
        title: '07:32 takeoff on Mission #36 to Anklam, Germany',
        personId: 'steve-p-souris',
        personName: 'Lash / Souris 10-Man Crew',
        lineage: 'pow'
      }
    ],
    personIds: ['steve-p-souris'],
    artifactIds: ['art-379-insignia', 'art-379-kimbolton', 'art-379-schweinfurt', 'art-379bga-1203'],
    sources: [
      {
        id: 'src-pl-kimb',
        label: 'American Air Museum — B-17G #42-37728 at RAF Kimbolton',
        url: 'https://www.americanairmuseum.com/archive/aircraft/42-37728',
        repository: 'American Air Museum'
      }
    ]
  },
  {
    id: 'odense-denmark',
    number: 10,
    name: 'Anklam / Odense, Denmark',
    shortName: 'Anklam / Odense, Denmark',
    region: 'Island of Funen · Black Week Shootdown',
    country: 'Denmark / Germany',
    dateSpan: 'Oct 9, 1943 · 12:35 hrs',
    lat: 55.4038,
    lng: 10.4024,
    lineage: 'pow',
    headline: 'Mission #36 Anklam strike & B-17G #42-37728 crash near Odense (MACR #1045)',
    description:
      'Forty-nine minutes after releasing bombs on the Arado Flugzeugwerke plant at Anklam (11:42–11:46 hrs, 13,600 ft) during Eighth Air Force "Black Week," flak-crippled B-17G #42-37728 went down along the Baltic withdrawal leg near Odense on the Danish island of Funen at 12:35 hrs. While neighboring wing bombers suffered tragic losses, all ten men of Lash & Souris’s crew survived.',
    events: [
      {
        year: 'Oct 9, 1943 · 11:42',
        title: '379th BG bombs Arado aircraft factory at Anklam, Germany',
        personId: 'steve-p-souris',
        personName: '2nd Lt. Steve P. Souris',
        lineage: 'pow'
      },
      {
        year: 'Oct 9, 1943 · 12:35',
        title: 'B-17G #42-37728 crashes near Odense, Denmark (MACR #1045); all 10 survive as POWs',
        personId: 'steve-p-souris',
        personName: 'Lash / Souris 10-Man Crew',
        lineage: 'pow'
      }
    ],
    personIds: ['steve-p-souris'],
    artifactIds: ['art-macr-1045', 'art-kerwin-butler', 'art-379bga-1203'],
    sources: [
      {
        id: 'src-pl-macr',
        label: 'NARA Missing Air Crew Report #1045 (NAID 90900598)',
        url: 'https://catalog.archives.gov/id/90900598',
        repository: 'NARA'
      },
      {
        id: 'src-pl-aacm',
        label: 'Army Air Corps Museum — MACR 01045',
        url: 'https://www.armyaircorpsmuseum.org/missing-aircrew-reports/macr-01045-42-37728.cfm',
        repository: 'Army Air Corps Museum'
      }
    ]
  },
  {
    id: 'stalag-luft-3',
    number: 11,
    name: 'Stalag Luft III, Sagan (Żagań), Poland',
    shortName: 'Stalag Luft III, Sagan',
    region: 'Lower Silesia · Luftwaffe Officer POW Camp',
    country: 'Poland (wartime Germany)',
    dateSpan: 'Oct 1943 – Jan 27, 1945',
    lat: 51.6,
    lng: 15.3167,
    lineage: 'pow',
    headline: 'Center Compound captivity & legend of Steve’s "7 daring escapes"',
    description:
      'Set in pine woods 168 km southeast of Berlin, Stalag Luft III was the Luftwaffe’s premier camp for captured Allied flying officers (immortalized in The Great Escape). Held here alongside co-pilot Gene Zepek and navigator Kerwin Butler, 2nd Lt. Steve Souris (recalled by daughter Paulette in Center Compound) endured 15 months before the freezing evacuation of January 27, 1945.',
    events: [
      {
        year: 'Oct 1943 – Jan 1945',
        title: 'Interned at Stalag Luft III; remembered in family & obituaries for 7 daring escapes',
        personId: 'steve-p-souris',
        personName: '2nd Lt. Steve P. Souris',
        lineage: 'pow'
      },
      {
        year: 'Jan 27, 1945',
        title: 'Evacuation into sub-zero blizzard — "The Long March" begins',
        personId: 'steve-p-souris',
        personName: '2nd Lt. Steve P. Souris',
        lineage: 'pow'
      }
    ],
    personIds: ['steve-p-souris'],
    artifactIds: ['art-379bga-1203', 'art-kerwin-butler'],
    sources: [
      {
        id: 'src-pl-sl3',
        label: 'Military Times Hall of Valor — Steve T. Souris (ASN 0-738592)',
        url: 'https://valor.militarytimes.com/recipient/recipient-374868/',
        repository: 'Military Times / NARA'
      }
    ]
  },
  {
    id: 'nuremberg-moosburg',
    number: 12,
    name: 'Stalag XIII-D (Nuremberg) & Stalag VII-A (Moosburg), Germany',
    shortName: 'Nuremberg & Moosburg',
    region: 'Bavaria · Long March Destination & Liberation',
    country: 'Germany',
    dateSpan: 'Feb – Apr 29, 1945',
    lat: 48.4667,
    lng: 11.9333,
    lineage: 'pow',
    headline: '1945 Long March transfer & April 29 liberation by Patton’s 14th Armored Division',
    description:
      'Following the brutal January 27, 1945 winter evacuation from Sagan, Stalag Luft III airmen were marched and packed into boxcars to Stalag XIII-D at Nuremberg-Langwasser and then forced south to Bavaria’s sprawling Stalag VII-A at Moosburg (listed by the 379th BGA as Steve’s final POW camp). On April 29, 1945, Gen. Patton’s 14th Armored Division smashed through the gates and liberated the camp.',
    events: [
      {
        year: 'Feb – Mar 1945',
        title: 'Transferred via Stalag XIII-D (Nuremberg-Langwasser) to Bavaria',
        personId: 'steve-p-souris',
        personName: '2nd Lt. Steve P. Souris',
        lineage: 'pow'
      },
      {
        year: 'Apr 29, 1945',
        title: 'Stalag VII-A (Moosburg) liberated by 14th Armored Division; returned to U.S. control May 1945',
        personId: 'steve-p-souris',
        personName: '2nd Lt. Steve P. Souris',
        lineage: 'pow'
      }
    ],
    personIds: ['steve-p-souris'],
    artifactIds: ['art-379bga-1203'],
    sources: [
      {
        id: 'src-pl-moosburg',
        label: '379th BGA Search #1203 — Final Camp: Stalag 7A (013) Moosburg',
        url: 'http://www.379thbga.org/Looking4%201210-1201%20p21.htm',
        repository: '379th BGA'
      }
    ]
  },
  {
    id: 'bradenton-fl',
    number: 13,
    name: 'Bradenton, Florida',
    shortName: 'Bradenton, Florida',
    region: 'Manatee County · Gulf Coast Retirement',
    country: 'United States',
    dateSpan: '1989 – 2010',
    lat: 27.4989,
    lng: -82.5748,
    lineage: 'union',
    headline: 'Sunlit retirement chapter of both grandfathers — Steve Hasara & Steve Souris',
    description:
      'Remarkably, both grandfathers of the Hasara–Souris union spent their final years on Florida’s Gulf Coast in Bradenton. Steve George Hasara passed away here on January 9, 2000 (age 93), and Steve Peter Souris retired to Perico Bay Club in Bradenton from 1991 until his passing on April 29, 2010 (age 92), laid to rest with full military honors at Florida National Cemetery in Bushnell.',
    addresses: [
      'Perico Bay Club, Bradenton, FL (Steve P. Souris, 1991–2010)',
      'Bradenton, FL 34205 (Steve G. Hasara, until Jan 9, 2000)',
      'Florida National Cemetery, Bushnell, FL (Steve P. Souris military burial)'
    ],
    events: [
      {
        year: '1989 / 1991',
        title: 'Steve P. Souris moves to Florida (Perico Bay Club, Bradenton)',
        personId: 'steve-p-souris',
        personName: 'Steve Peter Souris',
        lineage: 'souris'
      },
      {
        year: 'Jan 9, 2000',
        title: 'Passing of Steve George Hasara (age 93) in Bradenton',
        personId: 'steve-george-hasara',
        personName: 'Steve George Hasara',
        lineage: 'hasara'
      },
      {
        year: 'Apr 29, 2010',
        title: 'Passing of Lt. Steve P. Souris (age 92) — 65 years to the day after Moosburg liberation',
        personId: 'steve-p-souris',
        personName: 'Steve Peter Souris',
        lineage: 'souris'
      }
    ],
    personIds: ['steve-p-souris', 'steve-george-hasara', 'lawrence-hasara', 'celeste-souris'],
    artifactIds: [],
    sources: [
      {
        id: 'src-pl-brad-souris',
        label: 'Bradenton Herald Obituary — Lt. Steve P. Souris (May 2010)',
        url: 'https://www.legacy.com/us/obituaries/bradenton/name/steve-souris-obituary?id=9924750',
        repository: 'Bradenton Herald'
      },
      {
        id: 'src-pl-brad-hasara',
        label: 'Find a Grave — Steve George Hasara (1906–2000)',
        url: 'https://www.findagrave.com/memorial/194790041/steve_george-hasara',
        repository: 'Find a Grave'
      }
    ]
  }
];

export const PLACES_BY_ID: Record<string, Place> = Object.fromEntries(
  PLACES.map((p) => [p.id, p])
);

export const ROUTE_ARCS: RouteArc[] = [
  {
    id: 'hasara-migration',
    label: 'Hasara Migration Arc',
    subtitle: 'Tulčík → Antwerp → New York (1903) → Homestead → Gary (1920) → Bradenton',
    color: '#2B5B6C',
    segments: [
      { fromPlaceId: 'tulcik-slovakia', toPlaceId: 'antwerp-belgium', label: 'Overland to Antwerp', curveOffset: 2.2 },
      { fromPlaceId: 'antwerp-belgium', toPlaceId: 'ellis-island-ny', label: 'SS Vaderland (Jan 1903)', curveOffset: 9.5 },
      { fromPlaceId: 'ellis-island-ny', toPlaceId: 'homestead-pa', label: 'To Carnegie Steel (1903)', curveOffset: 1.5 },
      { fromPlaceId: 'homestead-pa', toPlaceId: 'gary-in', label: 'Move to Gary Works (~1920)', curveOffset: 1.6 },
      { fromPlaceId: 'gary-in', toPlaceId: 'bradenton-fl', label: 'Retirement to Florida', curveOffset: -2.2 }
    ]
  },
  {
    id: 'souris-migration',
    label: 'Souris & Spaliaras Arc',
    subtitle: 'Greece (Lousika / Cythira) → Texas (1915–17) → Gary → Chicago → Bradenton',
    color: '#26467A',
    segments: [
      { fromPlaceId: 'lousika-greece', toPlaceId: 'texas-stop', label: 'Greece to Texas (Souris)', curveOffset: 11 },
      { fromPlaceId: 'texas-stop', toPlaceId: 'gary-in', label: 'Texas to Gary (1917–18)', curveOffset: -3.2 },
      { fromPlaceId: 'lousika-greece', toPlaceId: 'gary-in', label: 'Spaliaras Arrival (1921)', curveOffset: 13 },
      { fromPlaceId: 'gary-in', toPlaceId: 'chicago-il', label: 'Boxing & Enlistment', curveOffset: 0.4 },
      { fromPlaceId: 'gary-in', toPlaceId: 'bradenton-fl', label: 'Perico Bay Club (1989–2010)', curveOffset: 2.5 }
    ]
  },
  {
    id: 'wwii-pow',
    label: 'WWII Combat & POW Route',
    subtitle: 'Chicago → RAF Kimbolton → Anklam / Odense (Oct 9, 1943) → Stalag Luft III → Long March to Moosburg',
    color: '#9E2A2B',
    dashArray: '7 6',
    segments: [
      { fromPlaceId: 'chicago-il', toPlaceId: 'raf-kimbolton', label: 'USAAF Overseas Deployment', curveOffset: 11 },
      { fromPlaceId: 'raf-kimbolton', toPlaceId: 'odense-denmark', label: 'Mission #36 (Oct 9, 1943)', curveOffset: 2.6 },
      { fromPlaceId: 'odense-denmark', toPlaceId: 'stalag-luft-3', label: 'Captured → Stalag Luft III', curveOffset: 1.5 },
      { fromPlaceId: 'stalag-luft-3', toPlaceId: 'nuremberg-moosburg', label: 'Jan 27, 1945 Long March → Liberation', curveOffset: -1.6 }
    ]
  }
];

export interface RegionPreset {
  id: string;
  label: string;
  center: [number, number];
  zoom: number;
}

export const REGION_PRESETS: RegionPreset[] = [
  { id: 'world', label: 'World View', center: [42, -28], zoom: 3 },
  { id: 'midwest', label: 'U.S. Midwest & Gary', center: [40.9, -84.2], zoom: 6 },
  { id: 'europe-wwii', label: 'Europe & WWII', center: [51.8, 9.2], zoom: 5 },
  { id: 'greece-slovakia', label: 'Greece & Slovakia', center: [43.8, 21.4], zoom: 5 }
];
