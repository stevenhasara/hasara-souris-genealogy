import { Artifact } from '../types/genealogy';

export const ARTIFACTS: Artifact[] = [
  // =========================================================================
  // HASARA LINE — PRIMARY FAMILYSEARCH & ARCHIVAL SCANS
  // =========================================================================
  {
    id: 'art-john-decl-1913-scan',
    catalogCode: 'HS-1913-01',
    title: 'Declaration of Intention #22889 — János Haszara (Proof of Tulčík & SS Vaderland)',
    shortTitle: '1913 Declaration of Intention #22889',
    date: 'November 2, 1913',
    sortYear: 1913,
    category: 'Hasara Line',
    lineage: 'hasara',
    archiveSource: 'U.S. District Court, Western District of Pennsylvania (Pittsburgh) · FamilySearch',
    imagePath: '/hasara-souris-genealogy/artifacts/hasara/familysearch/john_haszara_naturalization_1913_tulcsik_3Q9M-CSM5-J9FG-V.jpg',
    documentType: 'primary-scan',
    badgeText: 'Primary Proof · Village Breakthrough',
    summary:
      'The single most decisive Hasara discovery: original court ledger page 489 proving John George Hasara (János Haszara) was born July 25, 1880 in "Tultszik, Hungary" (Tulčík, Slovakia), sailed from Antwerp aboard the SS Vaderland, and arrived in New York on January 14, 1903.',
    transcription: [
      'No. 22889 — UNITED STATES OF AMERICA — DECLARATION OF INTENTION (Page 489)',
      'State of Pennsylvania, Western District of Pennsylvania — In the District Court of the United States.',
      'I, Janos Haszara, aged 33 years, occupation Laborer, do declare on oath that my personal description is: Color White, complexion fair, height 5 feet 6 inches, weight 140 pounds, color of hair Black, color of eyes Brown, other visible distinctive marks None.',
      'I was born in Tultszik Hungary on the 25th day of July, anno Domini 1880; I now reside at 849 Whitaker Rd. Munhall, Pennsylvania.',
      'I emigrated to the United States of America from Antwerp on the vessel Vaderland; my last foreign residence was Tultszik Hungary.',
      'I arrived at the port of New York, in the State of New York, on or about the 14th day of January, anno Domini 1903.',
      'Original signature: Janos Haszara — Subscribed and sworn to before me at Pittsburgh, Pa., this 2nd day of November, anno Domini 1913. Wm. T. Lindsey, Clerk.'
    ],
    significance:
      'Settles the ancestral home village of the Hasara line as Tulčík, Prešov District (Šariš County), eastern Slovakia, and corrects the approximate 1901 oral memory to the exact January 14, 1903 SS Vaderland voyage.',
    boundingBoxes: [
      {
        id: 'bb-decl-name',
        label: 'Declarant & Physical Description',
        extractedText: 'Janos Haszara, age 33, Laborer · 5\'6", 140 lbs, Black hair, Brown eyes',
        significance: 'Original Hungarian-orthography spelling signed in his own hand at the bottom.',
        x: 56,
        y: 30,
        w: 40,
        h: 9,
        accent: 'hasara'
      },
      {
        id: 'bb-decl-village',
        label: 'Verified Birth Village & DOB',
        extractedText: 'Born in Tultszik Hungary · 25th day of July, 1880 · Resides 849 Whitaker Rd., Munhall, PA',
        significance: 'Primary legal proof of Tulčík, Slovakia as the Hasara ancestral hometown.',
        x: 56,
        y: 41.5,
        w: 40,
        h: 6.2,
        accent: 'amber'
      },
      {
        id: 'bb-decl-ship',
        label: 'Port & Transatlantic Vessel',
        extractedText: 'Emigrated from Antwerp on vessel Vaderland · Last foreign residence: Tultszik Hungary',
        significance: 'Identifies the Red Star Line steamship SS Vaderland for manifest lookup.',
        x: 56,
        y: 48,
        w: 39,
        h: 6.2,
        accent: 'hasara'
      },
      {
        id: 'bb-decl-arrival',
        label: 'New York Arrival Date',
        extractedText: 'Port of New York · on or about the 14th day of January, 1903',
        significance: 'Exact U.S. arrival date (January 14, 1903).',
        x: 56,
        y: 61,
        w: 40,
        h: 6.5,
        accent: 'hasara'
      },
      {
        id: 'bb-decl-sig',
        label: 'Original Signature & Sworn Date',
        extractedText: 'Signed "Janos Haszara" · Pittsburgh, Pa., 2nd November 1913',
        significance: 'Authentic autograph of great-grandfather John George Hasara.',
        x: 68,
        y: 72.5,
        w: 27,
        h: 8.5,
        accent: 'lukacs'
      }
    ],
    personIds: ['john-hasara', 'janos-haszara-1856', 'maria-fedor-1859'],
    placeIds: ['tulcik-slovakia', 'antwerp-belgium', 'ellis-island-ny', 'homestead-pa'],
    sources: [
      {
        id: 'src-art-decl',
        label: 'FamilySearch Record 6K9W-G9HP — Janos Haszara Declaration #22889',
        url: 'https://www.familysearch.org/ark:/61903/1:1:6K9W-G9HP',
        repository: 'FamilySearch'
      }
    ]
  },
  {
    id: 'art-john-decl-1913-fs',
    catalogCode: 'HS-1913-02',
    title: 'FamilySearch Record View — Janos Haszara Declaration #22889 (Tree 273M-TRN)',
    shortTitle: '1913 Declaration (FamilySearch Index)',
    date: 'November 2, 1913',
    sortYear: 1913,
    category: 'Hasara Line',
    lineage: 'hasara',
    archiveSource: 'FamilySearch Film #0077784145, Image 248 of 257 · Attached to 273M-TRN',
    imagePath: '/hasara-souris-genealogy/artifacts/hasara/familysearch/janos_haszara_declaration_of_intention_1913.png',
    documentType: 'primary-scan',
    badgeText: 'Indexed Proof · 273M-TRN',
    summary:
      'FamilySearch archival capture showing Declaration #22889 side-by-side with its indexed metadata linked directly to tree profile 273M-TRN ("Joanues John Jacob Haszara, 1880–1955").',
    transcription: [
      'Film #0077784145, Item 4, Image 248 of 257 — Naturalization service, record of declaration of intention: Pittsburgh.',
      'Primary Name: Janos Haszara · Attached in Tree to: Joanues John Jacob Haszara (1880–1955, 273M-TRN).',
      'Naturalization Event: Pittsburgh, Pennsylvania, 2 Nov 1913.',
      'Birth Event: Tultszik, Hungary, 25 Jul 1880.'
    ],
    significance:
      'Documents the exact FamilySearch microfilm citation (#0077784145, Image 248) and tree attachment linking Janos Haszara’s 1913 Declaration directly to John Hasara of Gary.',
    boundingBoxes: [
      {
        id: 'bb-fs-decl-meta',
        label: 'Indexed FamilySearch Metadata',
        extractedText: 'Attached to 273M-TRN · Naturalization: 2 Nov 1913 · Birth: Tultszik, Hungary, 25 Jul 1880',
        significance: 'Provides permanent microfilm and tree ID reference.',
        x: 81.5,
        y: 15,
        w: 17.5,
        h: 82,
        accent: 'hasara'
      },
      {
        id: 'bb-fs-decl-page',
        label: 'Microfilm Image 248 (Page 489)',
        extractedText: 'Declaration of Intention No. 22889 — Janos Haszara',
        significance: 'Right-hand court volume sheet filmed on #0077784145.',
        x: 41.5,
        y: 17,
        w: 27,
        h: 70,
        accent: 'amber'
      }
    ],
    personIds: ['john-hasara'],
    placeIds: ['tulcik-slovakia', 'homestead-pa'],
    sources: [
      {
        id: 'src-art-decl-fs',
        label: 'FamilySearch Tree Profile 273M-TRN',
        url: 'https://www.familysearch.org/en/tree/person/details/273M-TRN',
        repository: 'FamilySearch'
      }
    ]
  },
  {
    id: 'art-john-wwi-1918',
    catalogCode: 'HS-1918-01',
    title: 'WWI Draft Registration Card — John Hasara (Carnegie Steel Homestead Works)',
    shortTitle: 'John Hasara WWI Draft Card (1918)',
    date: 'September 12, 1918',
    sortYear: 1918,
    category: 'Hasara Line',
    lineage: 'hasara',
    archiveSource: 'Selective Service System · Local Board Div. No. 7, Homestead, PA · FamilySearch',
    imagePath: '/hasara-souris-genealogy/artifacts/hasara/familysearch/john_hasara_WWI_draft_card_front_33SQ-G1NB-9KCX.jpg',
    documentType: 'primary-scan',
    badgeText: 'Primary Scan · Steel Mill Proof',
    summary:
      'Original World War I draft card (Serial #2897) signed by John Hasara in Homestead, PA on September 12, 1918, documenting his work as a Mill Worker for Carnegie Steel Co. (Homestead Works) and naming wife Mrs. Anna Hasara.',
    transcription: [
      'Serial Number 2897 · Order Number 25 · Name: John Hasara',
      'Permanent Home Address: 144 Smiths Lane, Munhall, Alleg., Pa.',
      'Age: 38 · Date of Birth: July 26, 1880 [1-day variation vs. July 25] · Alien Declarant (subject of Austria).',
      'Present Occupation: Mill Worker · Employer’s Name: Carnegie Steel Co. · Place of Employment: Homestead Wks, Munhall, Alleg., Pa.',
      'Nearest Relative: Mrs. Anna Hasara, 144 Smiths Lane, Munhall, Alleg., Pa. · Signature: John Hasara.',
      'Registrar’s Report: Medium height, Medium build, Dark Brown eyes, Brown hair. Registered Sept. 12, 1918 — Local Board Div. No. 7, Homestead, PA.'
    ],
    significance:
      'Anchors the first chapter of the family’s multi-generation steel mill legacy at Carnegie Steel’s Homestead Works and confirms wife Anna Hasara and Munhall residence just two years before the move to Gary.',
    boundingBoxes: [
      {
        id: 'bb-jwwi-name',
        label: 'Registrant & Munhall Address',
        extractedText: 'John Hasara · 144 Smiths Lane, Munhall, Alleg., Pa. · Age 38, July 26, 1880',
        significance: 'Confirms Munhall residence during WWI.',
        x: 3.5,
        y: 16,
        w: 31.5,
        h: 21,
        accent: 'hasara'
      },
      {
        id: 'bb-jwwi-steel',
        label: 'Carnegie Steel Co. — Homestead Works',
        extractedText: 'Mill Worker · Carnegie Steel Co. · Homestead Wks, Munhall, PA',
        significance: 'Primary proof of John’s Carnegie Steel employment in Pennsylvania.',
        x: 3.5,
        y: 62,
        w: 31.5,
        h: 12,
        accent: 'amber'
      },
      {
        id: 'bb-jwwi-anna',
        label: 'Nearest Relative: Mrs. Anna Hasara',
        extractedText: 'Mrs. Anna Hasara · 144 Smiths Lane, Munhall, Alleg., Pa.',
        significance: 'Primary record naming Anna (Pohar) Hasara alongside John’s signature.',
        x: 3.5,
        y: 74,
        w: 31.5,
        h: 16,
        accent: 'lukacs'
      },
      {
        id: 'bb-jwwi-stamp',
        label: 'Homestead Board Stamp & Date',
        extractedText: 'Sept. 12, 1918 · Local Board for Div. No. 7, Homestead, PA',
        significance: 'Confirms exact registration date and district.',
        x: 66,
        y: 56,
        w: 28,
        h: 34,
        accent: 'hasara'
      }
    ],
    personIds: ['john-hasara', 'anna-pohar'],
    placeIds: ['homestead-pa'],
    sources: [
      {
        id: 'src-art-jwwi',
        label: 'U.S. WWI Draft Registration Cards, 1917–1918 (Allegheny Co., PA)',
        url: 'https://www.familysearch.org/en/tree/person/details/273M-TRN',
        repository: 'FamilySearch'
      }
    ]
  },
  {
    id: 'art-john-wwii-1942',
    catalogCode: 'HS-1942-01',
    title: 'WWII "Old Man’s" Draft Card — John George Hasara (Gary Works, 1130 W. 13th Ave.)',
    shortTitle: 'John Hasara WWII Draft Card (1942)',
    date: 'April 1942',
    sortYear: 1942,
    category: 'Hasara Line',
    lineage: 'hasara',
    archiveSource: 'Selective Service Fourth Registration (1942) · Lake County, IN · FamilySearch',
    imagePath: '/hasara-souris-genealogy/artifacts/hasara/familysearch/john_george_hasara_WWII_draft_card_S3HT-DC33-Q8R.jpg',
    documentType: 'primary-scan',
    badgeText: 'Primary Scan · Gary Works',
    summary:
      '1942 Fourth Registration card (Serial U-3741) proving 62-year-old John George Hasara resided at 1130 W. 13th Ave., Gary, Indiana and continued working at Gary Works / Carnegie-Illinois Steel Corp.',
    transcription: [
      'Serial Number U-3741 · Name: John George Hasara',
      'Place of Residence: 1130 West 13th Ave, Gary, Lake, Indiana',
      'Telephone: None · Age: 62 yrs · Date of Birth: July 25, 1880 · Place of Birth: Checka Slovakia',
      'Person Who Will Always Know Your Address: Andy Hasara, 1208 - 13 Ave, Gary, Indiana',
      'Employer’s Name: Gary Works · Place of Employment: Ill. Steel Corp, Gary, Lake, Ind.',
      'Registrant’s Signature: John G. Hasara'
    ],
    significance:
      'Documents John’s Gary address (1130 W. 13th Ave.), confirms his full name "John George Hasara," proves continued service at Gary Works (Carnegie-Illinois Steel), and links Andy Hasara down the street at 1208 W. 13th Ave.',
    boundingBoxes: [
      {
        id: 'bb-jwwii-addr',
        label: 'Name & Gary Residence',
        extractedText: 'John George Hasara · 1130 West 13th Ave, Gary, Lake, Indiana',
        significance: 'Confirms John’s middle name George and exact Gary street address.',
        x: 8,
        y: 16,
        w: 84,
        h: 16,
        accent: 'hasara'
      },
      {
        id: 'bb-jwwii-dob',
        label: 'Exact Birthdate & Czechoslovakia',
        extractedText: 'Age 62 yrs · July 25, 1880 · Checka Slovakia',
        significance: 'Matches 1913 Declaration date exactly (July 25, 1880).',
        x: 37,
        y: 47,
        w: 56,
        h: 13,
        accent: 'amber'
      },
      {
        id: 'bb-jwwii-andy',
        label: 'Contact: Andy Hasara (1208 W. 13th Ave.)',
        extractedText: 'Andy Hasara, 1208 - 13 Ave, Gary, Indiana',
        significance: 'Resolves directory mystery—Andy Hasara at 1208 W. 13th Ave. was John’s close relative living blocks away.',
        x: 9,
        y: 60,
        w: 82,
        h: 8.5,
        accent: 'lukacs'
      },
      {
        id: 'bb-jwwii-mill',
        label: 'Employer: Gary Works / Illinois Steel Corp.',
        extractedText: 'Gary Works · Ill. Steel Corp, Gary, Lake, Ind. · Signed John G. Hasara',
        significance: 'Multi-generation steel mill legacy continuing at age 62.',
        x: 9,
        y: 68.5,
        w: 85,
        h: 22,
        accent: 'hasara'
      }
    ],
    personIds: ['john-hasara'],
    placeIds: ['gary-in'],
    sources: [
      {
        id: 'src-art-jwwii',
        label: 'U.S. WWII Draft Registration Cards, 1942 — John George Hasara (Film 4135572_01760)',
        url: 'https://www.familysearch.org/en/tree/person/details/273M-TRN',
        repository: 'FamilySearch'
      }
    ]
  },
  {
    id: 'art-marriage-1929',
    catalogCode: 'HS-1929-01',
    title: 'Lake County Marriage Record (License #A-5255) — Steven Hasara & Mary Lukacs',
    shortTitle: '1929–30 Hasara & Lukacs Marriage',
    date: 'Oct 23, 1929 / Jun 3, 1930',
    sortYear: 1929,
    category: 'Hasara Line',
    lineage: 'lukacs',
    archiveSource: 'Lake County Circuit Court Marriage Register, Crown Point, IN · p. 46 · FamilySearch',
    imagePath: '/hasara-souris-genealogy/artifacts/hasara/familysearch/steve_hasara_mary_lukacs_marriage_1929_3QS7-99XF-NV7H.jpg',
    documentType: 'primary-scan',
    badgeText: 'Primary Vital Record',
    summary:
      'Official Lake County marriage register (Page 46, License #A-5255) uniting Steven Hasara and Mary Lukacs—license issued October 23, 1929 at Crown Point and marriage ceremony solemnized June 3, 1930 by Joseph Nemeth.',
    transcription: [
      'Page 46 — License No. A 5255 · Application Rec. 328 · STATE OF INDIANA, LAKE COUNTY, SS:',
      'You are hereby authorized to join together as Husband and Wife, Steven Hasara and Mary Lukacs, according to the laws of the State of Indiana.',
      'IN TESTIMONY WHEREOF, I, ALVINA M. KILLIGREW, Clerk of the Lake Circuit Court, hereunto subscribe my name and affix the seal of said Court, at Crown Point, this OCT 23 1929.',
      'And on the 6th day of June 1930, the following Certificate was returned and filed: This certifies that I joined in Marriage, as Husband and Wife, Steven Hasara and Mary Lukacs, on the 3 day of June, A.D. 1930. — Joseph Nemeth.'
    ],
    significance:
      'Unites the Slovak Hasara and Hungarian Lukacs lines and reveals the charming archival nuance that while their license was issued October 23, 1929, their return certificate was solemnized June 3, 1930.',
    boundingBoxes: [
      {
        id: 'bb-marr-names',
        label: 'License #A-5255: Steven Hasara & Mary Lukacs',
        extractedText: 'License No. A 5255 · Steven Hasara and Mary Lukacs · Issued OCT 23 1929',
        significance: 'Official Crown Point marriage license authorizing the union.',
        x: 10.5,
        y: 35,
        w: 36.5,
        h: 17,
        accent: 'lukacs'
      },
      {
        id: 'bb-marr-return',
        label: 'Marriage Return Certificate (June 3, 1930)',
        extractedText: 'Joined in Marriage: Steven Hasara and Mary Lukacs · 3 day of June 1930 · Joseph Nemeth',
        significance: 'Solemnization certificate filed June 6, 1930.',
        x: 10.5,
        y: 52.5,
        w: 36.5,
        h: 10,
        accent: 'hasara'
      }
    ],
    personIds: ['steve-george-hasara', 'mary-lukacs'],
    placeIds: ['gary-in'],
    sources: [
      {
        id: 'src-art-marr',
        label: 'Indiana Marriages, 1811–2019 (Lake County Register, p. 46, #A-5255)',
        url: 'https://www.wikitree.com/wiki/Hasara-3',
        repository: 'FamilySearch / Lake County Clerk'
      }
    ]
  },
  {
    id: 'art-steve-1940-census',
    catalogCode: 'HS-1940-01',
    title: '1940 U.S. Census, Gary, IN — Steve & Mary Hasara + John & Martha Lukacs (1734 Van Buren St.)',
    shortTitle: '1940 Gary Census (Hasara & Lukacs)',
    date: 'April 6, 1940',
    sortYear: 1940,
    category: 'Hasara Line',
    lineage: 'hasara',
    archiveSource: 'Sixteenth Census of the United States: 1940 · Gary, Ward 5, ED 95-66, Sheet 8B',
    imagePath: '/hasara-souris-genealogy/artifacts/hasara/familysearch/steve_hasara_1940_census_gary_3QS7-L9MB-V69L.jpg',
    documentType: 'primary-scan',
    badgeText: 'Primary Scan · Lukacs Parents Found',
    summary:
      'Breakthrough 1940 Gary Census sheet capturing two adjoining households at 1734 Van Buren Street: John & Martha Lukacs (born Hungary) with 5-year-old Theresa on Lines 62–64, immediately followed by Steve & Mary Hasara with Marianne (8), Steve Jr. (4), and Ronald (2) on Lines 65–69.',
    transcription: [
      'State: Indiana · County: Lake · Incorporated place: Gary, Ward 5 · ED 95-66, Sheet 8B · Enumerated April 6, 1940.',
      'Lines 62–64 — 1734 Van Buren Street (Owned, $4,000): Lukacs, John (Head, 52, Hungary, Laborer, Steel Mill, $1,300); Martha/Mytha (Wife, 50, Hungary); Theresa (Daughter, 5, Indiana).',
      'Lines 65–69 — 1734 Van Buren Street (Rented, $13/mo): Hasara, Steve (Head, 33, Pennsylvania, Laborer, Steel Mill, $1,400); Mary (Wife, 29, Ohio); Maryann (Daughter, 8, Indiana); Steve Jr. (Son, 4, Indiana); Ronald (Son, 2, Indiana).'
    ],
    significance:
      'Solves Mary Lukacs’s parentage (identifying both John and Martha Lukacs from Hungary) and documents the young Hasara family’s first three children on Van Buren Street.',
    boundingBoxes: [
      {
        id: 'bb-1940-lukacs',
        label: 'Lines 62–64: John & Martha Lukacs Household',
        extractedText: '1734 Van Buren St. · Lukacs, John (52, Hungary, Steel Mill) · Martha (50, Hungary) · Theresa (5, IN)',
        significance: 'Identifies Mary (Lukacs) Hasara’s Hungarian-born parents living right next door!',
        x: 7,
        y: 51.5,
        w: 84,
        h: 4.5,
        accent: 'lukacs'
      },
      {
        id: 'bb-1940-hasara',
        label: 'Lines 65–69: Steve & Mary Hasara Household',
        extractedText: 'Hasara, Steve (33, PA, Steel Mill, $1400) · Mary (29, OH) · Maryann (8) · Steve Jr. (4) · Ronald (2)',
        significance: 'Documents Steve & Mary’s first three children and steel mill wages.',
        x: 7,
        y: 55.8,
        w: 84,
        h: 7.2,
        accent: 'hasara'
      }
    ],
    personIds: [
      'steve-george-hasara',
      'mary-lukacs',
      'john-m-lukacs',
      'martha-lukacs',
      'theresa-lukacs',
      'marianne-hasara',
      'stephen-harold-hasara',
      'ronald-robert-hasara'
    ],
    placeIds: ['gary-in'],
    sources: [
      {
        id: 'src-art-1940',
        label: '1940 U.S. Federal Census — Gary, Lake Co., IN, ED 95-66, Sheet 8B',
        url: 'https://ancestors.familysearch.org/en/273M-3MG/steve-george-hasara-1906-2000',
        repository: 'FamilySearch / NARA'
      }
    ]
  },
  {
    id: 'art-steve-1950-census',
    catalogCode: 'HS-1950-01',
    title: '1950 U.S. Census, Gary, IN — Steve G. Hasara Sr. ("Overhead Crane Operator, Steel Mill")',
    shortTitle: '1950 Gary Census (Crane Operator Proof)',
    date: 'April 17, 1950',
    sortYear: 1950,
    category: 'Hasara Line',
    lineage: 'hasara',
    archiveSource: '1950 Census of Population and Housing · Gary, ED 96-35, Sheet 19 (321 Monroe St.)',
    imagePath: '/hasara-souris-genealogy/artifacts/hasara/familysearch/steve_hasara_1950_census_gary_3QHJ-5QHW-Q98J-Y.jpg',
    documentType: 'primary-scan',
    badgeText: 'Primary Proof · Crane Operator',
    summary:
      'Crown-jewel 1950 Gary Census sheet (321 Monroe St.) proving Steve G. Hasara Sr. worked as an "Overhead crane operator — Steel Mill," listing children Marianne, Stephen Jr., Ronald, Gerald W., and Anthony, plus father-in-law John M. Lukacs (63, Hungary) and sister-in-law Theresa L. Lukacs (14).',
    transcription: [
      'State: Indiana · County: Lake · Gary · ED 96-35, Sheet 19 · Enumerated April 17, 1950 · Monroe St.',
      'Lines 18–26 — 321 Monroe St., Apt 1:',
      '  Hasara, Steve G. Sr. (Head, 43, Pennsylvania) — Overhead crane operator, Steel Mill (40 hrs/wk)',
      '  Hasara, Mary M. (Wife, 39, Ohio)',
      '  Hasara, Mary A. [Marianne] (Daughter, 18, Indiana) — Telephone operator, Telephone company',
      '  Hasara, Stephen G. Jr. (Son, 14, Indiana) · Ronald (Son, 11) · Gerald W. (Son, 5) · Anthony (Son, 2)',
      '  Lukacs, John M. (Father-in-law, 63, Hungary) — Shearer, Sheet Mill (40 hrs/wk)',
      '  Lukacs, Theresa L. (Sister-in-law, 14, Indiana)'
    ],
    significance:
      'Confirms family oral history word-for-word ("Overhead crane operator, Steel Mill") and proves multi-generational care as Steve & Mary welcomed John M. Lukacs and young Theresa into their Monroe Street home.',
    boundingBoxes: [
      {
        id: 'bb-1950-steve',
        label: 'Steve G. Hasara Sr. — Overhead Crane Operator',
        extractedText: '321 Monroe St. · Hasara, Steve G. Sr. (43, PA) · Overhead crane operator · Steel Mill',
        significance: 'Primary federal confirmation of Steve’s steel-mill crane operator career!',
        x: 9.5,
        y: 47.2,
        w: 84,
        h: 3.1,
        accent: 'amber'
      },
      {
        id: 'bb-1950-kids',
        label: 'Five Older Hasara Children (Before Larry & Tom)',
        extractedText: 'Mary A. (18, Telephone operator) · Stephen Jr. (14) · Ronald (11) · Gerald W. (5) · Anthony (2)',
        significance: 'Documents all five siblings born before April 1950 (Lawrence & Thomas arrived afterward).',
        x: 19,
        y: 49.8,
        w: 74,
        h: 6.4,
        accent: 'hasara'
      },
      {
        id: 'bb-1950-lukacs',
        label: 'Father-in-Law John M. Lukacs & Sister-in-Law Theresa',
        extractedText: 'Lukacs, John M. (Father-in-law, 63, Hungary, Shearer, Sheet Mill) · Theresa L. (Sister-in-law, 14)',
        significance: 'Confirms John M. Lukacs as Mary’s father and proves multigenerational household.',
        x: 19,
        y: 56.1,
        w: 74,
        h: 3.4,
        accent: 'lukacs'
      }
    ],
    personIds: [
      'steve-george-hasara',
      'mary-lukacs',
      'marianne-hasara',
      'stephen-harold-hasara',
      'ronald-robert-hasara',
      'gerald-hasara',
      'anthony-hasara',
      'john-m-lukacs',
      'theresa-lukacs'
    ],
    placeIds: ['gary-in'],
    sources: [
      {
        id: 'src-art-1950-hasara',
        label: '1950 U.S. Federal Census — Gary, IN, ED 96-35, Sheet 19',
        url: 'https://ancestors.familysearch.org/en/273M-3MG/steve-george-hasara-1906-2000',
        repository: 'FamilySearch / NARA'
      }
    ]
  },

  // =========================================================================
  // SOURIS LINE — FAMILYSEARCH DRAFT CARDS
  // =========================================================================
  {
    id: 'art-peter-souris-wwi-1918',
    catalogCode: 'SR-1918-01',
    title: 'WWI Draft Card — Pete Emanuel Souris (33 W. 7th Ave. Coffee House & Wife Persefony)',
    shortTitle: 'Peter Souris WWI Draft Card (1918)',
    date: 'September 12, 1918',
    sortYear: 1918,
    category: 'Souris Line',
    lineage: 'souris',
    archiveSource: 'Indiana WWI Selective Service Cards · Local Board Div. 1, Gary · FamilySearch Image 1373',
    imagePath: '/hasara-souris-genealogy/artifacts/souris/familysearch/peter_souris_wwi_draft_1918.png',
    documentType: 'primary-scan',
    badgeText: 'Primary Scan · Full Middle Name',
    summary:
      'September 12, 1918 draft card revealing great-grandfather Peter’s full name—"Pete Emanuel Souris"—born August 11, 1881, citizen of Greece, self-employed Coffee House owner at 33 W. 7th Ave., Gary, and naming wife Persefony P. Souris.',
    transcription: [
      'Serial Number 1361 · Order Number 2263 · Name: Pete Emanuel Souris',
      'Permanent Home Address: 33 W 7th, Gary, Lake, Ind.',
      'Age: 37 · Date of Birth: Aug 11th 1881 · Alien Non-declarant · Citizen/subject of: Greece',
      'Present Occupation: Coffee House · Employer: Myself · Place: 33 W 7th, Gary, Lake, Ind.',
      'Nearest Relative: Persefony P. Souris (Wife), 33 W 7th, Gary, Lake, Ind.',
      'Signature: Pete Emanuel Souris · Physical: Tall, Medium build, Brown eyes, Black hair · Registered 9/12/18, Local Board Div. No. 1, Gary Federal Bldg.'
    ],
    significance:
      'Reveals what the "E." in Peter E. Souris stood for ("Emanuel"), confirms he was already established in Gary seven months after Steve’s Feb 1918 birth, and shows his earliest Greek coffee house business at 33 W. 7th Ave.',
    boundingBoxes: [
      {
        id: 'bb-ps18-name',
        label: 'Full Name: Pete Emanuel Souris',
        extractedText: 'Pete Emanuel Souris · 33 W 7th, Gary, Lake, Ind. · Age 37, Aug 11th 1881',
        significance: 'Reveals his middle name Emanuel—carried forward in son Manuel P. Souris.',
        x: 4.5,
        y: 27,
        w: 28,
        h: 16,
        accent: 'souris'
      },
      {
        id: 'bb-ps18-occ',
        label: 'Greece Citizenship & Self-Employed Coffee House',
        extractedText: 'Citizen of Greece · Occupation: Coffee House · Employer: Myself · 33 W 7th',
        significance: 'Matches the 1918–19 Gary Directory listing for Souris & Marsillos at 33 W. 7th Ave.',
        x: 4.5,
        y: 57,
        w: 28,
        h: 13.5,
        accent: 'amber'
      },
      {
        id: 'bb-ps18-wife',
        label: 'Wife Persefony P. Souris & Autograph',
        extractedText: 'Persefony P. Souris (Wife) · Signed: Pete Emanuel Souris',
        significance: 'Early primary record of wife Persephone alongside Peter’s flowing signature.',
        x: 4.5,
        y: 70.5,
        w: 28.5,
        h: 13,
        accent: 'spaliaras'
      }
    ],
    personIds: ['peter-e-souris', 'persephone-souris'],
    placeIds: ['gary-in'],
    sources: [
      {
        id: 'src-art-ps18',
        label: 'Indiana WWI Selective Service System Draft Cards (Image 1373)',
        url: 'https://www.familysearch.org/ark:/61903/1:1:XH9C-784',
        repository: 'FamilySearch'
      }
    ]
  },
  {
    id: 'art-peter-souris-wwii-1942',
    catalogCode: 'SR-1942-01',
    title: 'WWII Draft Card — Pete E. Souris ("Cythira, Greece" & 1210 W. 5th Ave.)',
    shortTitle: 'Peter Souris WWII Draft Card (1942)',
    date: 'April 1942',
    sortYear: 1942,
    category: 'Souris Line',
    lineage: 'souris',
    archiveSource: 'Indiana WWII Draft Registrations 1942 · Film 4135709_04595 · FamilySearch',
    imagePath: '/hasara-souris-genealogy/artifacts/souris/familysearch/peter_souris_wwii_draft_1942.png',
    documentType: 'primary-scan',
    badgeText: 'Primary Scan · "Cythira, Greece" Clue',
    summary:
      '1942 WWII Draft Registration Card (Serial U-3639) for Pete E. Souris of 1210 W. 5th Ave., Gary—bearing a thrilling handwritten clue in Box 6: Place of Birth "Cythira, Greece" (Kythira island), plus "Own Business" at 1301 W. 5th Ave. and daughter Sophie Kambis in Hammond.',
    transcription: [
      'Serial Number U-3639 · Name: PETE (None) SOURIS',
      'Place of Residence: 1210 W. 5th Ave, Gary, Lake, Ind. · Telephone: 2-7832',
      'Age: 60 · Date of Birth: Nov. 11, 1881 · Place of Birth: Cythira, Greece',
      'Person Who Will Always Know Your Address: Sophie Kambis, 6145 Noble, Hammond, Ind.',
      'Employer: Own Business · Place of Employment: 1301 W. 5th Ave, Gary, Lake, Ind.',
      'Registrant’s Signature: Pete E. Souris'
    ],
    significance:
      'Box 6’s handwritten "Cythira, Greece" offers the sharpest clue yet to Peter’s exact Greek island homeland (Kythira), awaiting final confirmation from his 1944 Hammond naturalization file (QVM8-WFHS). Also documents the 1210 & 1301 W. 5th Ave. Souris family addresses.',
    boundingBoxes: [
      {
        id: 'bb-ps42-res',
        label: '1210 W. 5th Ave. Family Home',
        extractedText: 'PETE SOURIS · 1210 W. 5th Ave, Gary, Lake, Ind.',
        significance: 'The enduring Souris family home and later 1950 wholesale candy store address.',
        x: 17.5,
        y: 31,
        w: 44,
        h: 14,
        accent: 'souris'
      },
      {
        id: 'bb-ps42-cythira',
        label: 'Box 6: "Cythira, Greece" (Kythira Island Clue!)',
        extractedText: 'Place of Birth: Cythira, Greece · Age 60 · Nov. 11, 1881',
        significance: 'Directly names Cythira (Kythira), Greece—key lead to verify against 1944 Hammond naturalization!',
        x: 47.5,
        y: 52,
        w: 15.5,
        h: 10.5,
        accent: 'amber'
      },
      {
        id: 'bb-ps42-sophie',
        label: 'Daughter Sophie Kambis & Own Business (1301 W. 5th Ave.)',
        extractedText: 'Sophie Kambis, 6145 Noble, Hammond, Ind. · Own Business, 1301 W. 5th Ave. · Signed Pete E. Souris',
        significance: 'Links Texas-born daughter Sophie Kambis and Peter’s West 5th Ave. commercial storefront.',
        x: 18,
        y: 62,
        w: 46,
        h: 20,
        accent: 'spaliaras'
      }
    ],
    personIds: ['peter-e-souris', 'sophie-souris-kambesis'],
    placeIds: ['gary-in', 'lousika-greece'],
    sources: [
      {
        id: 'src-art-ps42',
        label: '1944 Hammond Naturalization Lead (Cross-check Cythira)',
        url: 'https://www.familysearch.org/ark:/61903/1:1:QVM8-WFHS',
        repository: 'FamilySearch'
      },
      {
        id: 'src-art-ps50',
        label: '1950 Gary Census — 1210 W. 5th Ave. Wholesale Candy Store',
        url: 'https://www.familysearch.org/ark:/61903/1:1:6XL6-SB3W',
        repository: 'FamilySearch'
      }
    ]
  },

  // =========================================================================
  // WWII & POW — STEVE PETER SOURIS, B-17G #42-37728 & 379TH BOMB GROUP
  // =========================================================================
  {
    id: 'art-macr-1045',
    catalogCode: 'WWII-1943-01',
    title: 'Missing Air Crew Report (MACR) #1045 — Official NARA M1380 Cover Sheet',
    shortTitle: 'NARA MACR #1045 Cover Sheet',
    date: 'October 9, 1943',
    sortYear: 1943,
    category: 'WWII & POW',
    lineage: 'pow',
    archiveSource: 'National Archives (NARA) · RG 92, M1380 Sheet 00346 · NAID 90900598',
    imagePath: '/hasara-souris-genealogy/artifacts/souris/macr_1045/macr_1045_p01_web.jpg',
    fullResPath: '/hasara-souris-genealogy/artifacts/souris/macr_1045/macr_1045_p01.jpg',
    documentType: 'primary-scan',
    badgeText: 'NARA Official Scan · NAID 90900598',
    summary:
      'Declassified National Archives microfiche cover sheet for Missing Air Crew Report #1045, logging the October 9, 1943 loss of B-17G #42-37728 (FR-G) and 2nd Lt. Steve P. Souris’s 10-man crew near Odense, Denmark.',
    transcription: [
      'Top Left Handwritten Index: "1045"',
      'Top Center: [CONFIDENTIAL — lined out upon declassification]',
      'Top Right Archival File Code: "5/30/21-6 / A54-233 / 6" (indicating 6 total pages in original paper dossier)',
      'Declassification Stamp: "Classification changed to UNCLASSIFIED by E. A. [redacted], Lt. Col., AG"',
      'Bottom Center: [RESTRICTED / CONFIDENTIAL — lined out]'
    ],
    significance:
      'Official National Archives record of the October 9, 1943 shootdown. Archival inspection revealed M1380 filmed only this cover sheet; the "/ 6" annotation proves 5 remaining textual pages (eyewitness statements & crash map) survive at NARA College Park.',
    boundingBoxes: [
      {
        id: 'bb-macr-num',
        label: 'MACR File Number: 1045',
        extractedText: '1045 — B-17G-10-DL #42-37728 (FR-G), 525th BS / 379th BG, Oct 9, 1943',
        significance: 'Matches NARA catalog NAID 90900598 and Army Air Corps Museum MACR 01045.',
        x: 2,
        y: 1,
        w: 22,
        h: 7,
        accent: 'pow'
      },
      {
        id: 'bb-macr-code',
        label: '6-Page Dossier Code (5/30/21-6 / A54-233 / 6)',
        extractedText: '5/30/21-6 · A54-233 · 6 pages total',
        significance: 'Proves 5 additional textual pages exist in RG 92 at NARA Archives II (College Park).',
        x: 70,
        y: 5,
        w: 26,
        h: 17,
        accent: 'amber'
      },
      {
        id: 'bb-macr-declass',
        label: 'War Department Declassification Stamp',
        extractedText: 'Classification changed [to Unclassified] by Adjutant General Officer',
        significance: 'Wartime Confidential/Restricted markings cancelled after WWII.',
        x: 54,
        y: 20.5,
        w: 33,
        h: 10,
        accent: 'souris'
      }
    ],
    personIds: ['steve-p-souris'],
    placeIds: ['odense-denmark', 'raf-kimbolton'],
    sources: [
      {
        id: 'src-art-nara',
        label: 'National Archives Catalog — MACR 1045 (NAID 90900598)',
        url: 'https://catalog.archives.gov/id/90900598',
        repository: 'NARA'
      },
      {
        id: 'src-art-aacm',
        label: 'Army Air Corps Museum — MACR 01045 Index',
        url: 'https://www.armyaircorpsmuseum.org/missing-aircrew-reports/macr-01045-42-37728.cfm',
        repository: 'Army Air Corps Museum'
      }
    ]
  },
  {
    id: 'art-379bga-1203',
    catalogCode: 'WWII-2004-01',
    title: '379th Bomb Group Association "Looking4" Search #1203 — Paulette Souris Inquiry & Full Mission/Crew Reply',
    shortTitle: '379th BGA Search #1203 (8 Missions & Crew)',
    date: 'June 17–18, 2004',
    sortYear: 2004,
    category: 'WWII & POW',
    lineage: 'pow',
    archiveSource: '379th Bomb Group Association Official Website (Archived Correspondence)',
    htmlDocPath: '/hasara-souris-genealogy/artifacts/souris/379th_bga/looking4_search_1203_steve_p_souris.htm',
    documentType: 'correspondence',
    badgeText: 'Primary Unit Record · 8 Missions',
    summary:
      'Verbatim June 2004 correspondence between Steve’s daughter Paulette Souris Henry and 379th BGA archivist Mike—confirming all 8 combat missions (29–36, Sept 9–Oct 9, 1943), aircraft #42-37728 (FR-G), the complete 10-man crew roster, and final POW camp Stalag 7A Moosburg.',
    transcription: [
      'SEARCH NO. 1203 — STEVE P SOURIS',
      'From: Paulette Souris Henry · Sent: Thursday, June 17, 2004 8:13 AM · To: Responding4@379thbga.org',
      '"Please help me with the details of my father’s war perils. 2nd Lt. Steve P. Souris (2/16/1917) Gary, IN. He was a bombardier on B17 shot down over Germany in October of \'43. POW escaped 7 times. Stalag Luft III (center, I believe he said) and Mooseburg and Neurenburg?"',
      '---',
      'Reply — Responding4, 6/18/04 (Mike, 379th BGA):',
      '"Paulette, Lt Steve P Souris, Bombardier, was in the 379th Bombardment Group and flew 8 missions with the 525th Bomb Squadron from 9/09/43 to 10/09/43. The following are the crew on their last mission to Anklam, Germany on 10/09/43 in aircraft 42-37728 (FR-G):"',
      '• Lash, James K. — 2nd Lt, P, O-737972, Seattle, WA, POW Stalag 1 (032)',
      '• Zepak [Zepek], Eugene M. — 2nd Lt, CP, O-680794, North Irwin, PA, POW Stalag 3 (033)',
      '• Butler, Kerwin O. — 2nd Lt, N, O-669985, Enid, OK, POW Stalag 3 (033)',
      '• Souris, Steve P. — 2nd Lt, B, O-738592, Gary, IN, POW Stalag 7A (013) Moosberg',
      '• Howell, John F. (T/Sgt, RO) · Blair, Ralph J. (S/Sgt, TT) · Culley, James F. (S/Sgt, BT) · Irvin, Benjamin B. (T/Sgt, RW) · Preston, Lawrence L. (S/Sgt, LW) · Reggie, John J. (S/Sgt, TG) — ALL 10 SURVIVED AS POWs.',
      '"Our records indicate that Lt Steve P Souris flew the following 8 missions with the 525th Bomb Squadron: 29, 30, 31, 32, 33, 34, 35 & 36."'
    ],
    significance:
      'Preserves the exact list of Steve’s eight combat missions, every crewmate’s serial number and hometown, Paulette’s firsthand recollection of Stalag Luft III Center Compound and 7 escapes, and official confirmation of Stalag VII-A Moosburg.',
    boundingBoxes: [],
    personIds: ['steve-p-souris', 'paulette-souris'],
    placeIds: ['raf-kimbolton', 'odense-denmark', 'stalag-luft-3', 'nuremberg-moosburg'],
    sources: [
      {
        id: 'src-art-379-1203',
        label: '379th BGA Looking4 Page 21 (Search #1203)',
        url: 'http://www.379thbga.org/Looking4%201210-1201%20p21.htm',
        repository: '379th Bomb Group Association'
      }
    ]
  },
  {
    id: 'art-kerwin-butler',
    catalogCode: 'WWII-1943-02',
    title: 'Portrait of 2nd Lt. Kerwin O. Butler — Navigator & Nose-Compartment Crewmate on B-17G #42-37728',
    shortTitle: 'Navigator Kerwin O. Butler (Apr 1943)',
    date: 'April 1943',
    sortYear: 1943,
    category: 'WWII & POW',
    lineage: 'pow',
    archiveSource: 'American Air Museum in Britain (Imperial War Museums) · Object UPL 36382',
    imagePath: '/hasara-souris-genealogy/artifacts/souris/kerwin_butler_upl36382.webp',
    documentType: 'photo',
    badgeText: 'Crewmate Portrait · UPL 36382',
    summary:
      'April 1943 portrait of 2nd Lt. Kerwin O. Butler (ASN O-669985, Enid, Oklahoma), Navigator aboard B-17G #42-37728—the man who sat knee-to-knee with Bombardier Steve P. Souris in the plexiglass nose on the October 9, 1943 Anklam mission and shared captivity at Stalag Luft III.',
    transcription: [
      'Subject: 2nd Lt. Kerwin O. Butler, USAAF Navigator (wings visible on left breast pocket; USAAF Hap Arnold winged-star patch on left shoulder).',
      'Serial: O-669985 · Hometown: Enid, Oklahoma · Unit: 525th BS / 379th BG · POW Camp: Stalag Luft III.'
    ],
    significance:
      'In a B-17G, the bombardier and navigator shared the cramped forward nose compartment—making Kerwin Butler Steve’s closest companion during the flak barrage over Anklam and the bailout over Odense.',
    boundingBoxes: [
      {
        id: 'bb-butler-wings',
        label: 'USAAF Navigator Wings',
        extractedText: 'Silver USAAF Navigator wings worn above left uniform pocket (April 1943)',
        significance: 'Mirrored Steve Souris’s Bombardier wings worn in the same nose compartment.',
        x: 50,
        y: 81,
        w: 20,
        h: 9,
        accent: 'souris'
      },
      {
        id: 'bb-butler-patch',
        label: 'USAAF Shoulder Sleeve Insignia',
        extractedText: 'Army Air Forces winged white star insignia',
        significance: 'Worn by all Eighth Air Force combat officers in 1943.',
        x: 82,
        y: 68,
        w: 15,
        h: 15,
        accent: 'pow'
      }
    ],
    personIds: ['steve-p-souris'],
    placeIds: ['raf-kimbolton', 'odense-denmark', 'stalag-luft-3'],
    sources: [
      {
        id: 'src-art-butler',
        label: 'American Air Museum — B-17G #42-37728 & UPL 36382',
        url: 'https://www.americanairmuseum.com/archive/aircraft/42-37728',
        repository: 'Imperial War Museums'
      }
    ]
  },
  {
    id: 'art-379-insignia',
    catalogCode: 'WWII-1943-03',
    title: '379th Bombardment Group (Heavy) Official Unit Patch — "Potestas Accuratioque"',
    shortTitle: '379th Bomb Group Insignia Patch',
    date: '1943–1945',
    sortYear: 1943,
    category: 'WWII & POW',
    lineage: 'pow',
    archiveSource: 'American Air Museum · Roger Freeman Collection (FRE 5122)',
    imagePath: '/hasara-souris-genealogy/artifacts/souris/379th_photos/aam_379th_insignia.webp',
    documentType: 'photo',
    badgeText: 'Unit Emblem · FRE 5122',
    summary:
      'Official embroidered patch of the 379th Bombardment Group ("Triangle K"), stationed at RAF Kimbolton, England—bearing the Latin motto "Potestas Accuratioque" ("Power and Accuracy") beneath a B-17 silhouette sighting over a stylized bombsight target.',
    transcription: [
      'Scroll Motto: POTESTAS ACCURATIOQUE ("Power and Accuracy")',
      'Emblem: Four-engine B-17 heavy bomber flying over an aerial target crosshairs ring.'
    ],
    significance:
      'Captures the precision-bombardment ethos of the 379th BG, the highest-scoring bomb group in the Eighth Air Force—whose bombardiers like 2nd Lt. Steve Souris relied on the Norden bombsight.',
    boundingBoxes: [
      {
        id: 'bb-patch-b17',
        label: 'B-17 Silhouette & Crosshairs',
        extractedText: 'Four-engine B-17 Flying Fortress aligned over target reticle',
        significance: 'Symbolizes high-altitude precision daylight bombardment.',
        x: 20,
        y: 19,
        w: 58,
        h: 46,
        accent: 'souris'
      },
      {
        id: 'bb-patch-motto',
        label: 'Unit Motto: Potestas Accuratioque',
        extractedText: 'POTESTAS ACCURATIOQUE — "Power and Accuracy"',
        significance: 'Official motto of the 379th Bombardment Group (Heavy).',
        x: 15,
        y: 72,
        w: 68,
        h: 15,
        accent: 'amber'
      }
    ],
    personIds: ['steve-p-souris'],
    placeIds: ['raf-kimbolton'],
    sources: [
      {
        id: 'src-art-patch',
        label: 'American Air Museum — 379th Bomb Group (FRE 5122)',
        url: 'https://www.americanairmuseum.com/archive/unit/379th-bomb-group',
        repository: 'Imperial War Museums'
      }
    ]
  },
  {
    id: 'art-379-schweinfurt',
    catalogCode: 'WWII-1943-04',
    title: 'Representative Formation Photo: 379th Bomb Group ("Triangle K") B-17s Over Europe (Aug 17, 1943)',
    shortTitle: '379th BG "Triangle K" Formation (1943)',
    date: 'August 17, 1943',
    sortYear: 1943,
    category: 'WWII & POW',
    lineage: 'pow',
    archiveSource: 'USAAF Official Photo via Wikimedia Commons (Representative Unit Photo)',
    imagePath: '/hasara-souris-genealogy/artifacts/souris/379th_photos/commons_379th_triangle_k_schweinfurt_1943-08-17.jpg',
    documentType: 'photo',
    badgeText: 'Representative · Same Era & Group',
    summary:
      'Dramatic USAAF combat photograph of camouflaged 379th Bomb Group B-17s—with the "Triangle K" tail emblem clearly visible on the lead bomber—taken just three weeks before Steve Souris flew his first combat mission from RAF Kimbolton.',
    transcription: [
      'USAAF Combat Photo — 379th Bomb Group (Heavy) B-17 formation over Germany, August 17, 1943 (Schweinfurt raid).',
      'NOTE: Representative photograph of Steve’s exact unit and Olive Drab camouflaged finish from autumn 1943; not identified as #42-37728.'
    ],
    significance:
      'Shows the exact visual environment of Steve Souris’s eight unescorted missions in September–October 1943: dark olive-drab B-17s holding tight combat box formations above European cloud decks.',
    boundingBoxes: [
      {
        id: 'bb-schw-tail',
        label: '"Triangle K" Tail Marking (379th BG)',
        extractedText: 'White Triangle K on olive-drab vertical stabilizer',
        significance: 'Exact 1st Bombardment Division group tail marking flown by Steve’s 525th BS.',
        x: 19,
        y: 30,
        w: 6,
        h: 8,
        accent: 'pow'
      }
    ],
    personIds: ['steve-p-souris'],
    placeIds: ['raf-kimbolton'],
    sources: [
      {
        id: 'src-art-schw',
        label: 'Wikimedia Commons — B-17s during the Schweinfurt mission',
        url: 'https://commons.wikimedia.org/wiki/File:B-17s_during_the_Schweinfurt_mission.jpg',
        repository: 'Wikimedia Commons'
      }
    ]
  },
  {
    id: 'art-379-kimbolton',
    catalogCode: 'WWII-1944-01',
    title: 'Representative Aircraft Photo: 379th BG B-17G at RAF Kimbolton ("Triangle K" Tail)',
    shortTitle: '379th BG B-17G at RAF Kimbolton',
    date: '1944–1945 (Representative)',
    sortYear: 1944,
    category: 'WWII & POW',
    lineage: 'pow',
    archiveSource: 'USAAF Color Photo via Wikimedia Commons (Representative — 524th BS, WA code)',
    imagePath: '/hasara-souris-genealogy/artifacts/souris/379th_photos/commons_379th_b17g_kimbolton.jpg',
    documentType: 'photo',
    badgeText: 'Representative · B-17G Model',
    summary:
      'Rare wartime color photograph of a 379th Bomb Group B-17G parked on the hardstand at RAF Kimbolton, showing the chin turret and Bombardier’s plexiglass nose compartment identical to Steve’s B-17G-10-DL #42-37728 (though in later 1944 natural metal and 524th BS "WA" code rather than Steve’s 1943 olive-drab "FR-G").',
    transcription: [
      'Aircraft pictured: 379th BG B-17G (#42-97229, Squadron Code WA-Q, 524th BS) at RAF Kimbolton.',
      'NOTE: Representative B-17G reference showing the Bombardier’s plexiglass nose, chin turret, and Triangle K tail. Steve’s #42-37728 carried Olive Drab camouflage and white "FR-G" fuselage letters.'
    ],
    significance:
      'Lets family members see the exact B-17G nose turret and glass bombardier station where 2nd Lt. Steve Souris sat on October 9, 1943, plus the RAF Kimbolton airfield itself.',
    boundingBoxes: [
      {
        id: 'bb-kimb-nose',
        label: 'Bombardier’s Plexiglass Nose & Chin Turret',
        extractedText: 'B-17G forward glass nose — station of the Bombardier & Navigator',
        significance: 'Steve Souris’s combat station on Mission #36 (Anklam).',
        x: 1,
        y: 32,
        w: 15,
        h: 32,
        accent: 'souris'
      },
      {
        id: 'bb-kimb-tail',
        label: '379th Bomb Group "Triangle K" Stabilizer',
        extractedText: 'Triangle K · RAF Kimbolton (Station 117)',
        significance: 'Unmistakable emblem of the 379th Bombardment Group.',
        x: 76,
        y: 18,
        w: 13,
        h: 38,
        accent: 'pow'
      }
    ],
    personIds: ['steve-p-souris'],
    placeIds: ['raf-kimbolton'],
    sources: [
      {
        id: 'src-art-kimb',
        label: 'Wikimedia Commons — 379th Bomb Group B-17G at Kimbolton',
        url: 'https://commons.wikimedia.org/wiki/File:379th_Bomb_Group,_B17_1.jpg',
        repository: 'Wikimedia Commons'
      }
    ]
  },

  // =========================================================================
  // YEARBOOKS, DIRECTORIES & PARISH RECORDS
  // =========================================================================
  {
    id: 'art-dir-1931-crop',
    catalogCode: 'YD-1931-01',
    title: 'Gary Telephone Directory (Feb 1931) — Detail: "Hasara Steve r 224 Polk … 6039"',
    shortTitle: '1931 Gary Directory — 224 Polk St. (Crop)',
    date: 'February 1931',
    sortYear: 1931,
    category: 'Yearbooks & Directories',
    lineage: 'hasara',
    archiveSource: 'Gary Telephone Directory, February 1931, p. 22 · Internet Archive',
    imagePath: '/hasara-souris-genealogy/artifacts/hasara/gary_directories/gary_directory_feb1931_hasara_crop.png',
    documentType: 'directory',
    badgeText: 'Directory · Newlyweds Home',
    summary:
      'Close-up crop from the February 1931 Gary telephone directory capturing Steve and Mary Hasara’s earliest known married home—"Hasara Steve r 224 Polk … 6039"—three months before the birth of their first child, Marianne.',
    transcription: [
      'Hasanbegovich Salih N r 120 W 8th av ........... 2-7288',
      'Hasara Steve r 224 Polk ............................ 6039',
      'Haskell Harold H r 249 W 46th av ................. 4-1329'
    ],
    significance:
      'Pinpoints Steve and Mary’s newlywed address (224 Polk St.) and four-digit 1931 phone number (6039) right before Marianne’s May 21, 1931 birth.',
    boundingBoxes: [
      {
        id: 'bb-dir-crop',
        label: 'Newlywed Entry: 224 Polk St.',
        extractedText: 'Hasara Steve r 224 Polk ........... 6039',
        significance: 'First documented Gary residence for Steve & Mary Hasara.',
        x: 11,
        y: 52,
        w: 79,
        h: 9,
        accent: 'hasara'
      }
    ],
    personIds: ['steve-george-hasara', 'mary-lukacs'],
    placeIds: ['gary-in'],
    sources: [
      {
        id: 'src-art-dir31',
        label: 'Gary Directory, February 1931 (Internet Archive)',
        url: 'https://archive.org/details/gary-directory-february-1931-images',
        repository: 'Internet Archive'
      }
    ]
  },
  {
    id: 'art-dir-1931-page',
    catalogCode: 'YD-1931-02',
    title: 'Gary Telephone Directory (Feb 1931) — Full Two-Page Spread (pp. 22–23)',
    shortTitle: '1931 Gary Directory — Full Spread',
    date: 'February 1931',
    sortYear: 1931,
    category: 'Yearbooks & Directories',
    lineage: 'hasara',
    archiveSource: 'Gary Telephone Directory, February 1931, pp. 22–23 · Internet Archive',
    imagePath: '/hasara-souris-genealogy/artifacts/hasara/gary_directories/gary_directory_feb1931_page-24.png',
    documentType: 'directory',
    badgeText: 'Directory · Full Page',
    summary:
      'Full two-page spread from the February 1931 Gary telephone directory (Hammons–Herr), showing "Hasara Steve r 224 Polk" at the very bottom of the second column on page 22 beneath Depression-era Gary Auto Livery ads.',
    transcription: [
      'Page 22 (HAMMONS–HASKELL), bottom of Column 2: "Hasara Steve r 224 Polk .......... 6039"'
    ],
    significance:
      'Preserves the full period context of Depression-era Gary in 1931.',
    boundingBoxes: [
      {
        id: 'bb-dir-full',
        label: 'Bottom of Column 2, Page 22',
        extractedText: 'Hasara Steve r 224 Polk — 6039',
        significance: 'Exact position on the full archival spread.',
        x: 29,
        y: 87.5,
        w: 21,
        h: 3.2,
        accent: 'hasara'
      }
    ],
    personIds: ['steve-george-hasara'],
    placeIds: ['gary-in'],
    sources: [
      {
        id: 'src-art-dir31-p',
        label: 'Gary Directory, February 1931 (Internet Archive)',
        url: 'https://archive.org/details/gary-directory-february-1931-images',
        repository: 'Internet Archive'
      }
    ]
  },
  {
    id: 'art-bn1954-steve',
    catalogCode: 'YD-1954-01',
    title: 'Bishop Noll Institute 1954 Yearbook (p. 31) — Senior Portrait of Steve Hasara (Son of Steve Sr.)',
    shortTitle: 'Bishop Noll 1954 — Steve Hasara (Son)',
    date: '1954',
    sortYear: 1954,
    category: 'Yearbooks & Directories',
    lineage: 'hasara',
    archiveSource: 'Bishop Noll Institute Yearbook, 1954, p. 31 · Internet Archive',
    imagePath: '/hasara-souris-genealogy/artifacts/hasara/yearbooks/bishop_noll_1954_printed31_steve_hasara-033.png',
    documentType: 'yearbook',
    badgeText: 'Yearbook · Holy Trinity Parish',
    summary:
      'Senior bio and portrait (middle of 2nd photo row) of Stephen Harold "Steve" Hasara—eldest son of Steve & Mary Hasara and older brother of Lawrence—explicitly identifying his home parish as "Holy Trinity, Gary."',
    transcription: [
      'STEVE HASARA — Holy Trinity, Gary.',
      'Football 1; Bi-Phy-Chem 2-3-4; Science Fair 2; Intramurals 1.',
      'Portrait: Row 2, Column 3 (center portrait wearing patterned tie and jacket).'
    ],
    significance:
      'Links the Hasara children directly to Holy Trinity Slovak Parish and shows Steve Jr.’s early love of science (Bi-Phy-Chem 2-3-4) that led to Purdue Electrical Engineering and NASA/Lockheed.',
    boundingBoxes: [
      {
        id: 'bb-bn54s-bio',
        label: 'Senior Bio: Steve Hasara, Holy Trinity, Gary',
        extractedText: 'STEVE HASARA · Holy Trinity, Gary · Football 1; Bi-Phy-Chem 2-3-4; Science Fair 2',
        significance: 'Confirms Slovak parish membership and science honours.',
        x: 40,
        y: 21,
        w: 18,
        h: 7,
        accent: 'hasara'
      },
      {
        id: 'bb-bn54s-photo',
        label: 'Senior Portrait of Stephen Harold Hasara',
        extractedText: 'Middle portrait, 2nd photo row (Class of 1954)',
        significance: 'Authentic 1954 photograph of Lawrence’s eldest brother.',
        x: 39,
        y: 62,
        w: 18.5,
        h: 17,
        accent: 'amber'
      }
    ],
    personIds: ['stephen-harold-hasara', 'steve-george-hasara'],
    placeIds: ['gary-in'],
    sources: [
      {
        id: 'src-art-bn54',
        label: '1954 Bishop Noll Institute Yearbook (Internet Archive)',
        url: 'https://archive.org/details/classmates-yearbook-55960-1954-bishop-noll-institute',
        repository: 'Internet Archive'
      }
    ]
  },
  {
    id: 'art-bn1954-ron',
    catalogCode: 'YD-1954-02',
    title: 'Bishop Noll Institute 1954 Yearbook (p. 58) — Underclassman Portrait of Ronald Hasara',
    shortTitle: 'Bishop Noll 1954 — Ronald Hasara',
    date: '1954',
    sortYear: 1954,
    category: 'Yearbooks & Directories',
    lineage: 'hasara',
    archiveSource: 'Bishop Noll Institute Yearbook, 1954, p. 58 · Internet Archive',
    imagePath: '/hasara-souris-genealogy/artifacts/hasara/yearbooks/bishop_noll_1954_printed58_ronald_hasara-060.png',
    documentType: 'yearbook',
    badgeText: 'Yearbook · Sophomore Portrait',
    summary:
      'Page 58 of the 1954 Bishop Noll yearbook listing sophomore Ronald Hasara (8th row, 2nd portrait from left)—the third child of Steve & Mary Hasara and older brother of Lawrence.',
    transcription: [
      'Row 8 Names: Ray Haack, Ronald Hasara, John Heiberger, Bud Heinemann, Jerry Hejnowski, Kathleen Hicks.',
      'Portrait: Row 8, Column 2 (2nd from left).'
    ],
    significance:
      'Captures Ronald Robert Hasara at age 15 during the same school year his older brother Steve graduated.',
    boundingBoxes: [
      {
        id: 'bb-bn54r-name',
        label: 'Underclassman Listing: Ronald Hasara',
        extractedText: 'Ronald Hasara (Row 8, 2nd listing)',
        significance: 'Confirms Ronald attending Bishop Noll alongside brother Steve.',
        x: 6,
        y: 76.5,
        w: 15,
        h: 2.5,
        accent: 'hasara'
      },
      {
        id: 'bb-bn54r-photo',
        label: 'Sophomore Portrait of Ronald Hasara',
        extractedText: 'Row 8, Column 2 portrait',
        significance: '1954 underclass portrait of Ronald Robert Hasara.',
        x: 42.5,
        y: 74.5,
        w: 11.5,
        h: 9.8,
        accent: 'amber'
      }
    ],
    personIds: ['ronald-robert-hasara'],
    placeIds: ['gary-in'],
    sources: [
      {
        id: 'src-art-bn54-r',
        label: '1954 Bishop Noll Institute Yearbook (Internet Archive)',
        url: 'https://archive.org/details/classmates-yearbook-55960-1954-bishop-noll-institute',
        repository: 'Internet Archive'
      }
    ]
  },
  {
    id: 'art-bn1956-ron',
    catalogCode: 'YD-1956-01',
    title: 'Bishop Noll Institute 1956 Yearbook (p. 39) — Senior Portrait of Ron Hasara',
    shortTitle: 'Bishop Noll 1956 — Ron Hasara (Senior)',
    date: '1956',
    sortYear: 1956,
    category: 'Yearbooks & Directories',
    lineage: 'hasara',
    archiveSource: 'Bishop Noll Institute Yearbook, 1956, p. 39 · Internet Archive',
    imagePath: '/hasara-souris-genealogy/artifacts/hasara/yearbooks/bishop_noll_1956_printed39_ron_hasara-042.png',
    documentType: 'yearbook',
    badgeText: 'Yearbook · Class of 1956',
    summary:
      'Senior bio and portrait (2nd photo row, 2nd from left) of Ron Hasara from Holy Trinity, Gary—recording his vibrant high school life across Band, French Club, Bi-Phy-Chem, Football, Baseball, and Science Fair.',
    transcription: [
      'RON HASARA — Holy Trinity, Gary.',
      'Band 2, 3, 4; French Club 4; Bi-Phy-Chem 3, 4; Booster Club 4; Football 1; Baseball 2, 3; Science Fair 3, 4.',
      'Portrait: Row 2, Column 2 (smiling in light jacket and dark tie).'
    ],
    significance:
      'Reinforces the Hasara family’s devotion to Holy Trinity Parish and Bishop Noll across multiple sons.',
    boundingBoxes: [
      {
        id: 'bb-bn56r-bio',
        label: 'Senior Bio: Ron Hasara, Holy Trinity, Gary',
        extractedText: 'RON HASARA · Holy Trinity, Gary · Band 2-4, French Club 4, Bi-Phy-Chem 3-4, Baseball 2-3',
        significance: 'Second Hasara son explicitly tied to Holy Trinity Parish.',
        x: 19,
        y: 16,
        w: 19.5,
        h: 8,
        accent: 'hasara'
      },
      {
        id: 'bb-bn56r-photo',
        label: 'Senior Portrait of Ronald Robert Hasara',
        extractedText: 'Row 2, Column 2 senior portrait (1956)',
        significance: 'Warm graduating portrait of Ron Hasara.',
        x: 22.5,
        y: 62,
        w: 17,
        h: 16,
        accent: 'amber'
      }
    ],
    personIds: ['ronald-robert-hasara'],
    placeIds: ['gary-in'],
    sources: [
      {
        id: 'src-art-bn56',
        label: '1956 Bishop Noll Institute Yearbook (Internet Archive)',
        url: 'https://archive.org/details/classmates-yearbook-34250-1956-bishop-noll-institute',
        repository: 'Internet Archive'
      }
    ]
  },
  {
    id: 'art-parish-1961-full',
    catalogCode: 'YD-1961-01',
    title: 'Holy Trinity Parish 50 Golden Years (1961, p. 226) — Parish Patrons Roster',
    shortTitle: '1961 Holy Trinity Jubilee (p. 226)',
    date: '1961',
    sortYear: 1961,
    category: 'Yearbooks & Directories',
    lineage: 'hasara',
    archiveSource: 'The Story of Holy Trinity Parish: 50 Golden Years (Gary, IN, 1961), p. 226',
    imagePath: '/hasara-souris-genealogy/artifacts/hasara/parish/holy_trinity_parish_1961_p226_parish_patrons_stephen_hasara_sr.png',
    documentType: 'directory',
    badgeText: 'Slovak Parish Proof · 1961',
    summary:
      'Page 226 of the 1961 Golden Jubilee book of Holy Trinity (Slovak) Roman Catholic Parish in Gary, listing "Mr. and Mrs. Stephen Hasara Sr." among the Parish Patrons.',
    transcription: [
      'PARISH PATRONS — Page 226 (Left Column):',
      '... Mr. and Mrs. Harold Gross / Mr. George Hamara / Mr. and Mrs. Stephen Hasara Sr. / Mr. John Hirsh / Mrs. George Holan ...'
    ],
    significance:
      'Holy Trinity Parish was founded explicitly "for people of Slovak descent"—confirming the Hasara family’s Slovak Catholic identity in Gary and distinguishing Steve Sr. from son Stephen Jr.',
    boundingBoxes: [
      {
        id: 'bb-ht-full',
        label: 'Parish Patron Entry: Mr. and Mrs. Stephen Hasara Sr.',
        extractedText: 'Mr. and Mrs. Stephen Hasara Sr. (Left column, line 39)',
        significance: 'Confirms Slovak parish patronage in Gary, 1961.',
        x: 11.5,
        y: 66.5,
        w: 30,
        h: 2.3,
        accent: 'hasara'
      }
    ],
    personIds: ['steve-george-hasara', 'mary-lukacs'],
    placeIds: ['gary-in'],
    sources: [
      {
        id: 'src-art-ht',
        label: 'The Story of Holy Trinity Parish: 50 Golden Years (1961)',
        url: 'https://archive.org/details/the-storyof-holy-trinity-parish-50-golden-years-images',
        repository: 'Internet Archive'
      }
    ]
  },
  {
    id: 'art-parish-1961-crop',
    catalogCode: 'YD-1961-02',
    title: 'Holy Trinity Parish 1961 Golden Jubilee — Detail Crop: "Mr. and Mrs. Stephen Hasara Sr."',
    shortTitle: '1961 Holy Trinity Patrons (Crop)',
    date: '1961',
    sortYear: 1961,
    category: 'Yearbooks & Directories',
    lineage: 'hasara',
    archiveSource: 'The Story of Holy Trinity Parish: 50 Golden Years (1961), p. 226 (Crop)',
    imagePath: '/hasara-souris-genealogy/artifacts/hasara/parish/holy_trinity_parish_1961_p226_stephen_hasara_sr_crop.png',
    documentType: 'directory',
    badgeText: 'Slovak Parish · Detail Crop',
    summary:
      'High-contrast detail excerpt from page 226 of Holy Trinity Parish’s 1961 Golden Jubilee book highlighting "Mr. and Mrs. Stephen Hasara Sr."',
    transcription: [
      'Mr. and Mrs. Harold Gross',
      'Mr. George Hamara',
      'Mr. and Mrs. Stephen Hasara Sr.',
      'Mr. John Hirsh'
    ],
    significance:
      'Ideal heirloom snippet for the Summary monograph, illustrating the family’s civic and parish standing.',
    boundingBoxes: [
      {
        id: 'bb-ht-crop',
        label: 'Exact Printed Patron Line',
        extractedText: 'Mr. and Mrs. Stephen Hasara Sr.',
        significance: 'Letterpress printing from the 1961 Gary Slovak parish jubilee volume.',
        x: 6,
        y: 57,
        w: 82,
        h: 13,
        accent: 'hasara'
      }
    ],
    personIds: ['steve-george-hasara', 'mary-lukacs'],
    placeIds: ['gary-in'],
    sources: [
      {
        id: 'src-art-ht-c',
        label: 'The Story of Holy Trinity Parish: 50 Golden Years (1961)',
        url: 'https://archive.org/details/the-storyof-holy-trinity-parish-50-golden-years-images',
        repository: 'Internet Archive'
      }
    ]
  },
  {
    id: 'art-bn1965-anthony',
    catalogCode: 'YD-1965-01',
    title: 'Bishop Noll Institute 1965 Yearbook (p. 128) — Senior Portrait of Anthony "Tony" Hasara',
    shortTitle: 'Bishop Noll 1965 — Anthony Hasara',
    date: '1965',
    sortYear: 1965,
    category: 'Yearbooks & Directories',
    lineage: 'hasara',
    archiveSource: 'Bishop Noll Institute Yearbook, 1965, p. 128 · Internet Archive',
    imagePath: '/hasara-souris-genealogy/artifacts/hasara/yearbooks/bishop_noll_1965_printed128_anthony_hasara-144.png',
    documentType: 'yearbook',
    badgeText: 'Yearbook · Class of 1965',
    summary:
      'Page 128 of the 1965 Bishop Noll Institute yearbook featuring the senior portrait of Anthony "Tony" Hasara (bottom-left corner)—fifth child of Steve & Mary Hasara and older brother of Lawrence.',
    transcription: [
      'Bottom-Left Portrait (Page 128): "Anthony Hasara"'
    ],
    significance:
      'Matches the 2-year-old "Anthony" in the April 1950 Gary Census and visually preserves the third documented Bishop Noll graduating brother.',
    boundingBoxes: [
      {
        id: 'bb-bn65a',
        label: 'Anthony "Tony" Hasara — Class of 1965',
        extractedText: 'Anthony Hasara (bottom-left portrait, p. 128)',
        significance: 'Fifth of the seven children of Steve & Mary Hasara.',
        x: 11,
        y: 76,
        w: 19,
        h: 19,
        accent: 'hasara'
      }
    ],
    personIds: ['anthony-hasara'],
    placeIds: ['gary-in'],
    sources: [
      {
        id: 'src-art-bn65',
        label: '1965 Bishop Noll Institute Yearbook (Internet Archive)',
        url: 'https://archive.org/details/classmates-yearbook-34388-1965-bishop-noll-institute',
        repository: 'Internet Archive'
      }
    ]
  },
  {
    id: 'art-lw1961-marylou',
    catalogCode: 'YD-1961-03',
    title: 'Lew Wallace High School 1961 Yearbook (p. 103) — Mary Lou Hasara (Unlinked Gary Relative)',
    shortTitle: 'Lew Wallace 1961 — Mary Lou Hasara (Unlinked)',
    date: '1961',
    sortYear: 1961,
    category: 'Yearbooks & Directories',
    lineage: 'hasara',
    archiveSource: 'Lew Wallace High School Yearbook (Gary, IN), 1961, p. 103 · Internet Archive',
    imagePath: '/hasara-souris-genealogy/artifacts/hasara/yearbooks/lew_wallace_1961_p107_marylou-107.png',
    documentType: 'context-lead',
    badgeText: 'Unlinked Gary Household · Context',
    summary:
      'Preserved for archival completeness: Lew Wallace HS Class of ’61 listing for Mary Lou Hasara ("Olympians; White Caps v. pres."). Carefully flagged as UNLINKED—likely belonging to another Gary Hasara branch (such as Andy or Joseph Hasara’s household).',
    transcription: [
      'MARY LOU HASARA — Olympians; White Caps v. pres. (Portrait: 4th photo row, 3rd from left).'
    ],
    significance:
      'Demonstrates disciplined genealogical standards: distinguishing Steve & Mary’s verified seven children (Holy Trinity / Bishop Noll) from collateral Gary Hasara households.',
    boundingBoxes: [
      {
        id: 'bb-lw-bio',
        label: 'Unlinked Listing: Mary Lou Hasara',
        extractedText: 'MARY LOU HASARA · Olympians; White Caps v. pres.',
        significance: 'Collateral Gary Hasara family—kept separate from Steve & Mary’s 7 verified children.',
        x: 5,
        y: 74,
        w: 24,
        h: 3.5,
        accent: 'amber'
      },
      {
        id: 'bb-lw-photo',
        label: 'Portrait (Row 4, Col 3)',
        extractedText: 'Mary Lou Hasara — Lew Wallace HS Class of ’61',
        significance: 'Collateral Gary relative for future branch research.',
        x: 66.5,
        y: 67.5,
        w: 13,
        h: 12.5,
        accent: 'amber'
      }
    ],
    personIds: [],
    placeIds: ['gary-in'],
    sources: [
      {
        id: 'src-art-lw61',
        label: 'Lew Wallace High School 1961 Yearbook (Internet Archive)',
        repository: 'Internet Archive'
      }
    ]
  },

  // =========================================================================
  // SLOVAKIA SURNAME CONTEXT & ARCHIVAL ORIGIN RECORDS
  // =========================================================================
  {
    id: 'art-nat-michael-upor',
    catalogCode: 'SL-1925-01',
    title: 'Lake County Naturalization Card — Michael Hasaras ("Upor, Czecho Slovakia")',
    shortTitle: 'East Chicago Naturalization — Michael Hasaras',
    date: 'November 10, 1925',
    sortYear: 1925,
    category: 'Hasara Line',
    lineage: 'hasara',
    archiveSource: 'Indiana State Archives · Lake County Naturalization Index (FromThePage)',
    imagePath: '/hasara-souris-genealogy/artifacts/hasara/slovakia/lake_county_naturalization_index_michael_hasaras_upor_czecho_slovakia.jpg',
    documentType: 'context-lead',
    badgeText: 'Slovak Surname Context · Unlinked',
    summary:
      'Lake County naturalization index card for Michael Hasaras (b. Sept 24, 1884, East Chicago, IN) giving birthplace "Upor, Czecho Slovakia." Before John’s 1913 Tulčík declaration was found, this card pointed researchers directly to eastern Slovakia’s Šariš–Zemplín border.',
    transcription: [
      'HASARAS, MICHAEL · Book 19, Page 173 · Certificate 2167453 · November 10, 1925',
      '524-142nd Street, East Chicago, Indiana',
      'BIRTH: September 24, 1884 — Upor, Czecho Slovakia'
    ],
    significance:
      'Contextual eastern Slovak surname evidence (NOT linked directly to John Hasara, whose own village is now proven to be Tulčík, ~45 miles northwest in Šariš County).',
    boundingBoxes: [
      {
        id: 'bb-mupor',
        label: 'East Chicago Hasara Origin Card',
        extractedText: 'HASARAS, MICHAEL · Born Sept 24, 1884 · Upor, Czecho Slovakia',
        significance: 'Helped narrow the Hasara surname to eastern Slovakia before Tulčík was proven.',
        x: 7,
        y: 9,
        w: 54,
        h: 46,
        accent: 'amber'
      }
    ],
    personIds: [],
    placeIds: ['tulcik-slovakia'],
    sources: [
      {
        id: 'src-art-mupor',
        label: 'FromThePage — Indiana Archives Lake County Index (Page 705185)',
        url: 'https://fromthepage.com/display/display_page?page_id=705185',
        repository: 'Indiana State Archives'
      }
    ]
  },
  {
    id: 'art-nat-mike-zemplin',
    catalogCode: 'SL-1925-02',
    title: 'Lake County Naturalization Card — Mike Hasara ("Zemphinski, Austria")',
    shortTitle: 'East Chicago Naturalization — Mike Hasara',
    date: 'c. 1925',
    sortYear: 1925,
    category: 'Hasara Line',
    lineage: 'hasara',
    archiveSource: 'Indiana State Archives · Lake County Naturalization Index (FromThePage)',
    imagePath: '/hasara-souris-genealogy/artifacts/hasara/slovakia/lake_county_naturalization_index_mike_hasara_zemplinski_austria.jpg',
    documentType: 'context-lead',
    badgeText: 'Slovak Surname Context · Unlinked',
    summary:
      'Second Lake County index card for the same East Chicago man (Mike Hasara, b. Sept 24, 1884, 523 Emlyn Place), writing his county of origin phonetically as "Zemphinski [Zemplín], Austria."',
    transcription: [
      'Hasara, Mike · Book 22 page 293 · 523 Emlyn Place, East Chicago, Indiana',
      'BIRTH: September 24, 1884 — Zemphinski, Austria'
    ],
    significance:
      'Illustrates how eastern Slovak counties (Zemplín & neighboring Šariš) appeared under Austrian/Hungarian spellings on Lake County court cards.',
    boundingBoxes: [
      {
        id: 'bb-mzemp',
        label: 'Zemplín County Phonetic Spelling',
        extractedText: 'Hasara, Mike · Born Sept 24, 1884 · Zemphinski, Austria',
        significance: 'Context card demonstrating Austro-Hungarian borderland naming.',
        x: 2,
        y: 8,
        w: 55,
        h: 54,
        accent: 'amber'
      }
    ],
    personIds: [],
    placeIds: ['tulcik-slovakia'],
    sources: [
      {
        id: 'src-art-mzemp',
        label: 'FromThePage — Lake County Index 2 (Page 795304)',
        url: 'https://www.fromthepage.com/indianaarchives/lake-county-naturalization-records/lake-index-2-last-names-har-hoy/display/795304',
        repository: 'Indiana State Archives'
      }
    ]
  },
  {
    id: 'art-cisarik-1715-crop',
    catalogCode: 'SL-1715-01',
    title: '1715 Hungarian Kingdom Tax Census Excerpt — "Petrus Haszara" (Úpor, Eastern Slovakia)',
    shortTitle: '1715 Slovak Census — Petrus Haszara (Crop)',
    date: '1715 (2005 Transcription)',
    sortYear: 1715,
    category: 'Hasara Line',
    lineage: 'hasara',
    archiveSource: 'Juraj Cisarik Eastern Slovakia Gazetteer (cisarik.com)',
    imagePath: '/hasara-souris-genealogy/artifacts/hasara/slovakia/cisarik_upor_1715_census_crop.png',
    documentType: 'context-lead',
    badgeText: '1715 Surname Antiquity · Context',
    summary:
      'Archival crop of the 1715 census transcription for Úpor (Zemplín, eastern Slovakia), recording "Petrus Haszara"—proving the Haszara spelling has over three centuries of documented roots in eastern Slovakia.',
    transcription: [
      'SURNAMES from CENSUS records in 1715:',
      'Franciscus Timko · Ignatius Lypovszki · Lucas Hegedös · Petrus Haszara · Gregorius Béres · Stephanus Suhora'
    ],
    significance:
      'Confirms 300+ years of Haszara surname continuity in the eastern Slovak Šariš–Zemplín corridor.',
    boundingBoxes: [
      {
        id: 'bb-1715-petrus',
        label: '1715 Census Entry: Petrus Haszara',
        extractedText: 'SURNAMES from CENSUS records in 1715: ... Petrus Haszara ...',
        significance: 'Demonstrates deep historical roots of the Haszara orthography in eastern Slovakia.',
        x: 20,
        y: 50,
        w: 62,
        h: 13,
        accent: 'hasara'
      }
    ],
    personIds: [],
    placeIds: ['tulcik-slovakia'],
    sources: [
      {
        id: 'src-art-cisarik',
        label: 'cisarik.com — Úpor (Zemplín) 1715 Census Surnames',
        url: 'https://www.cisarik.com/0_Upor_Trebisov_KI_Zemplen_Zemplin.html',
        repository: 'cisarik.com'
      }
    ]
  },
  {
    id: 'art-cisarik-1715-full',
    catalogCode: 'SL-1715-02',
    title: 'Eastern Slovakia Village Gazetteer — Full Úpor Reference Page (cisarik.com)',
    shortTitle: 'Eastern Slovakia Village Gazetteer (Full)',
    date: '1715 / 2005 Reference',
    sortYear: 1715,
    category: 'Hasara Line',
    lineage: 'hasara',
    archiveSource: 'Juraj Cisarik Eastern Slovakia Gazetteer (cisarik.com)',
    imagePath: '/hasara-souris-genealogy/artifacts/hasara/slovakia/cisarik_upor_zemplen_page_1715_census_petrus_haszara.png',
    documentType: 'context-lead',
    badgeText: 'Slovak Gazetteer · Full Page',
    summary:
      'Full preserved reference sheet from cisarik.com showing modern phone-book distributions of Hasara/Haszara across eastern Slovakia alongside the 1715 census transcription.',
    transcription: [
      'Úpor (joined to Zemplínska Nová Ves, Košice / former Zemplín County).',
      'SURNAMES from CENSUS records in 1715: Franciscus Timko, Ignatius Lypovszki, Lucas Hegedös, Petrus Haszara, Gregorius Béres, Stephanus Suhora.'
    ],
    significance:
      'Documents the geographic cluster of Hasara/Haszara villages around Prešov and eastern Slovakia.',
    boundingBoxes: [
      {
        id: 'bb-cis-bottom',
        label: '1715 Census Block',
        extractedText: 'Petrus Haszara (1715 census)',
        significance: 'Historical surname baseline in eastern Slovakia.',
        x: 22,
        y: 82.5,
        w: 62,
        h: 3.5,
        accent: 'hasara'
      }
    ],
    personIds: [],
    placeIds: ['tulcik-slovakia'],
    sources: [
      {
        id: 'src-art-cisarik-f',
        label: 'cisarik.com — Úpor Gazetteer Page',
        url: 'https://www.cisarik.com/0_Upor_Trebisov_KI_Zemplen_Zemplin.html',
        repository: 'cisarik.com'
      }
    ]
  }
];

export const ARTIFACTS_BY_ID: Record<string, Artifact> = Object.fromEntries(
  ARTIFACTS.map((a) => [a.id, a])
);

