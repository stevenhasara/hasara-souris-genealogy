import { Person } from '../types/genealogy';

export const PEOPLE: Person[] = [
  // =========================================================================
  // GENERATION 0 — ROOT COUPLE (Center of Fan Chart & Family Tree)
  // =========================================================================
  {
    id: 'lawrence-hasara',
    name: 'Lawrence C. "Larry" Hasara',
    shortName: 'Lawrence "Larry" Hasara',
    displayYears: 'Root · Hasara Line',
    alsoKnownAs: ['Larry Hasara'],
    gender: 'M',
    lineage: 'hasara',
    generation: 0,
    relationToRoot: 'Root Couple (Paternal Line)',
    birthPlace: 'Gary, Lake County, Indiana',
    confidence: 'confirmed',
    summary:
      'Sixth of the seven children of Steve George Hasara and Mary Marcella Lukacs; united the Slovak–Hungarian steel-mill lineage of Gary’s Holy Trinity parish with the Greek–American Souris & Spaliaras lineage through his marriage to Celeste Souris.',
    story: [
      'Lawrence "Larry" Hasara grew up in Gary, Indiana as the sixth of seven children born to Steve George Hasara—an overhead crane operator at the Gary steel mills—and Mary Marcella Lukacs.',
      'Raised in the close-knit Slovak Catholic community centered on Holy Trinity Parish and Bishop Noll Institute, Larry followed five older siblings—Marianne, Stephen, Ronald, Gerald, and Anthony—and preceded his youngest brother Thomas.',
      'Through his marriage to Celeste Souris, daughter of WWII B-17 bombardier and former pro boxer Steve Peter Souris and Goldie Spaliaras, two remarkable immigrant arcs from eastern Slovakia and the Greek Aegean converged in Northwest Indiana.',
      'Together, Larry and Celeste raised three children: Kristen, Trisha, and Steven Lawrence Hasara.'
    ],
    notes: [
      'CRITICAL FAMILY STRUCTURE: Stephen (1936–2010) and Ronald (1938–1983) are Lawrence’s older BROTHERS (sons of Steve George Hasara Sr.), not uncles.',
      'Named in his brother Stephen Harold Hasara’s November 2010 obituary: "Larry Hasara, and wife Celeste (Kristen, Trisha and Steven)."',
      'Tree & Fan Chart Root: This archive centers on Lawrence "Larry" Hasara & Celeste Souris as Generation 0.'
    ],
    parentIds: ['steve-george-hasara', 'mary-lukacs'],
    spouseIds: ['celeste-souris'],
    siblingIds: [
      'marianne-hasara',
      'stephen-harold-hasara',
      'ronald-robert-hasara',
      'gerald-hasara',
      'anthony-hasara',
      'thomas-hasara'
    ],
    marriageInfo: 'Married Celeste Souris; parents of Kristen, Trisha, and Steven Lawrence Hasara',
    sources: [
      {
        id: 'src-obit-stephen-2010',
        label: 'Obituary of Stephen Harold Hasara (Nov 2010) — names Larry & Celeste',
        url: 'https://www.southparkfunerals.com/obituaries/steve-hasara/obituary',
        repository: 'South Park Funeral Home'
      },
      {
        id: 'src-bradenton-2010',
        label: 'Bradenton Herald Obituary of Lt. Steve P. Souris (May 2010)',
        url: 'https://www.legacy.com/us/obituaries/bradenton/name/steve-souris-obituary?id=9924750',
        repository: 'Legacy / Bradenton Herald'
      }
    ],
    artifactIds: [
      'art-steve-1950-census',
      'art-parish-1961-full',
      'art-bn1954-steve',
      'art-bn1965-anthony'
    ],
    placeIds: ['gary-in', 'bradenton-fl']
  },
  {
    id: 'celeste-souris',
    name: 'Celeste (Souris) Hasara',
    shortName: 'Celeste Souris',
    displayYears: 'Root · Souris Line',
    alsoKnownAs: ['Celeste Hasara'],
    gender: 'F',
    lineage: 'souris',
    generation: 0,
    relationToRoot: 'Root Couple (Maternal Line)',
    birthPlace: 'Gary, Lake County, Indiana',
    confidence: 'confirmed',
    summary:
      'Daughter of WWII B-17G bombardier and POW Steve Peter Souris and Goldie Spaliaras; carries the Greek–American heritage of Peter & Persephone Souris and Lousika’s George & Sirmo Spaliaras.',
    story: [
      'Celeste Souris was born to Steve Peter Souris and Goldie Spaliaras in Gary, Indiana, growing up within the vibrant Greek Orthodox community of Sts. Constantine & Helen Church alongside her sister Paulette and brother Peter.',
      'Her maternal grandparents, George and Sirmo (Selberis) Spaliaras, emigrated from Lousika near Patras in Achaea, Greece in 1921, while her paternal grandparents, Peter Emanuel and Persephone Souris, operated a wholesale candy shop on West 5th Avenue in Gary after an earlier stop in Texas.',
      'Her father, 2nd Lt. Steve P. Souris, was a three-time Golden Gloves champion, professional welterweight boxer, and Eighth Air Force B-17G bombardier who survived 18 months as a German POW after being shot down over Denmark in October 1943.',
      'Celeste married Lawrence "Larry" Hasara, uniting the Hasara–Lukacs and Souris–Spaliaras families; together they raised Kristen, Trisha, and Steven Lawrence Hasara.'
    ],
    notes: [
      'Tree & Fan Chart Root: This archive centers on Lawrence "Larry" Hasara & Celeste Souris as Generation 0.',
      'Open family memory to ask Celeste or uncle Peter: whether Steve P. Souris also operated or invested in a go-kart track in Lake County alongside or after Souris Bros Gulf Service Station.'
    ],
    parentIds: ['steve-p-souris', 'goldie-spaliaras'],
    spouseIds: ['lawrence-hasara'],
    siblingIds: ['paulette-souris', 'peter-souris-jr'],
    marriageInfo: 'Married Lawrence "Larry" Hasara; parents of Kristen, Trisha, and Steven Lawrence Hasara',
    sources: [
      {
        id: 'src-souris-bradenton',
        label: 'Bradenton Herald Obituary of Lt. Steve P. Souris (May 2010)',
        url: 'https://www.legacy.com/us/obituaries/bradenton/name/steve-souris-obituary?id=9924750',
        repository: 'Bradenton Herald'
      },
      {
        id: 'src-souris-posttrib',
        label: 'Gary Post-Tribune Obituary of Steve P. Souris (May 2, 2010)',
        url: 'https://www.legacy.com/us/obituaries/post-tribune/name/steve-souris-obituary?id=23401957',
        repository: 'Post-Tribune'
      }
    ],
    artifactIds: [
      'art-macr-1045',
      'art-379bga-1203',
      'art-peter-souris-wwii-1942',
      'art-peter-souris-wwi-1918'
    ],
    placeIds: ['gary-in', 'bradenton-fl']
  },

  // =========================================================================
  // GENERATION 1 — PARENTS OF ROOT COUPLE (Ring 1 of Fan Chart)
  // =========================================================================
  {
    id: 'steve-george-hasara',
    name: 'Stephen George "Steve" Hasara',
    shortName: 'Steve George Hasara',
    displayYears: '1906 – 2000',
    alsoKnownAs: ['Steve G. Hasara', 'Stephen Hasara Sr.', 'Steven Hasara'],
    gender: 'M',
    lineage: 'hasara',
    generation: 1,
    relationToRoot: 'Father of Lawrence Hasara',
    birthDate: 'November 28, 1906',
    birthPlace: 'Homestead, Allegheny County, Pennsylvania',
    deathDate: 'January 9, 2000',
    deathPlace: 'Bradenton, Manatee County, Florida',
    burialPlace: 'Merrillville, Lake County, Indiana',
    occupation: 'Overhead Crane Operator, Steel Mill (confirmed in 1950 Gary Census)',
    residences: [
      'Munhall / Homestead, PA (childhood, 1906–1920)',
      '224 Polk St., Gary, IN (Feb 1931 directory)',
      '1734 Van Buren St., Gary, IN (1940 Census)',
      '321 Monroe St., Apt 1, Gary, IN (1950 Census)',
      'Bradenton, FL (ZIP 34205, retirement until 2000)'
    ],
    confidence: 'confirmed',
    summary:
      'US-born son of Slovak immigrants John & Anna Hasara; worked decades as an overhead crane operator in the Gary steel mills, raised seven children with Mary Lukacs, and served as a Parish Patron of Holy Trinity Slovak Parish.',
    story: [
      'Born November 28, 1906 in Homestead, Pennsylvania—just across the Monongahela River from Pittsburgh—Stephen George "Steve" Hasara was raised in nearby Munhall while his father John labored at Carnegie Steel’s massive Homestead Works.',
      'Around 1920, John and Anna relocated the growing family west to Gary, Indiana, following the expansion of U.S. Steel / Carnegie-Illinois Steel along Lake Michigan.',
      'On October 23, 1929, Steve obtained a Lake County marriage license to wed Mary Marcella Lukacs (License #A-5255; church ceremony return filed June 3, 1930 by Joseph Nemeth). By February 1931, the young couple resided at 224 Polk St., phone 6039.',
      'Decades of family tradition remembering Steve as a steel-mill crane operator were decisively confirmed in the newly located 1950 Gary Census (321 Monroe St., Sheet 19), which lists Steve G. Hasara Sr., age 43, as an "Overhead crane operator — Steel Mill" working 40 hours per week.',
      'Steve and Mary raised seven children—Marianne, Stephen, Ronald, Gerald, Anthony, Lawrence, and Thomas—and welcomed Mary’s father John M. Lukacs and younger sister Theresa into their Monroe Street household in 1950. Active members of Holy Trinity (Slovak) Parish, "Mr. and Mrs. Stephen Hasara Sr." appear on page 226 of the 1961 Golden Jubilee Parish Patrons roster.',
      'After Mary’s passing in 1984, Steve spent his later years in Bradenton, Florida, passing away January 9, 2000 at age 93, and was laid to rest back home in Merrillville, Indiana.'
    ],
    notes: [
      '1940 Census (1734 Van Buren St., ED 95-66, Sheet 8B): Steve Hasara (33, PA, Steel Mill laborer, $1,400 annual wages), Mary (29, OH), Maryann (8), Steve Jr. (4), Ronald (2). Right above them in the same building lived Mary’s parents John & Martha Lukacs.',
      '1950 Census (321 Monroe St., ED 96-35, Sheet 19): Confirms occupation "Overhead crane operator, Steel Mill" — directly validating family oral history!',
      '1929/1930 Lake County Marriage Book (License A-5255): Issued Oct 23, 1929 at Crown Point; solemnized June 3, 1930 by Joseph Nemeth.'
    ],
    parentIds: ['john-hasara', 'anna-pohar'],
    spouseIds: ['mary-lukacs'],
    siblingIds: [
      'mary-h-suzich',
      'anna-albertine-hasara',
      'agnes-hasara-steffus',
      'margaret-hasara-skolak'
    ],
    childrenIds: [
      'marianne-hasara',
      'stephen-harold-hasara',
      'ronald-robert-hasara',
      'gerald-hasara',
      'anthony-hasara',
      'lawrence-hasara',
      'thomas-hasara'
    ],
    marriageInfo: 'Married Mary Marcella Lukacs (License Oct 23, 1929; solemnized Jun 3, 1930, Lake County, IN)',
    sources: [
      {
        id: 'src-fs-steve-tree',
        label: 'FamilySearch Ancestor Profile: Steve George Hasara (273M-3MG)',
        url: 'https://ancestors.familysearch.org/en/273M-3MG/steve-george-hasara-1906-2000',
        repository: 'FamilySearch'
      },
      {
        id: 'src-fag-steve',
        label: 'Find a Grave Memorial #194790041 — Steve George Hasara',
        url: 'https://www.findagrave.com/memorial/194790041/steve_george-hasara',
        repository: 'Find a Grave'
      },
      {
        id: 'src-wt-steve',
        label: 'WikiTree Profile: Stephen George Hasara (Hasara-3)',
        url: 'https://www.wikitree.com/wiki/Hasara-3',
        repository: 'WikiTree'
      },
      {
        id: 'src-ht-1961',
        label: 'The Story of Holy Trinity Parish: 50 Golden Years (1961), p. 226',
        url: 'https://archive.org/details/the-storyof-holy-trinity-parish-50-golden-years-images',
        repository: 'Internet Archive'
      }
    ],
    artifactIds: [
      'art-steve-1950-census',
      'art-steve-1940-census',
      'art-marriage-1929',
      'art-dir-1931-crop',
      'art-dir-1931-page',
      'art-parish-1961-full',
      'art-parish-1961-crop'
    ],
    placeIds: ['homestead-pa', 'gary-in', 'bradenton-fl']
  },
  {
    id: 'mary-lukacs',
    name: 'Mary Marcella (Lukacs) Hasara',
    shortName: 'Mary Lukacs',
    displayYears: '1911 – 1984',
    alsoKnownAs: ['Mary M. Hasara', 'Mary Lukacs'],
    gender: 'F',
    lineage: 'lukacs',
    generation: 1,
    relationToRoot: 'Mother of Lawrence Hasara',
    birthDate: 'April 6, 1911',
    birthPlace: 'Youngstown Township, Trumbull County, Ohio',
    deathDate: 'March 9, 1984',
    deathPlace: 'Merrillville, Lake County, Indiana',
    burialPlace: 'Merrillville, Lake County, Indiana',
    residences: [
      'Youngstown Township, OH (birth, 1911)',
      '224 Polk St., Gary, IN (1931)',
      '1734 Van Buren St., Gary, IN (1940 Census, beside parents John & Martha Lukacs)',
      '321 Monroe St., Gary, IN (1950 Census)'
    ],
    confidence: 'confirmed',
    summary:
      'Ohio-born daughter of Hungarian immigrants John M. and Martha Lukacs; devoted matriarch of seven Hasara children and patron of Gary’s Holy Trinity Parish.',
    story: [
      'Mary Marcella Lukacs was born April 6, 1911 in Youngstown Township, Ohio, to Hungarian-born parents John M. Lukacs and Martha Lukacs. Like the Hasaras, her family followed the steel corridor to Gary, Indiana.',
      'Mary married Steve George Hasara in Lake County, Indiana (marriage license issued October 23, 1929; solemnized June 3, 1930). Together they raised seven children—Marianne, Stephen, Ronald, Gerald, Anthony, Lawrence, and Thomas.',
      'The newly retrieved 1940 and 1950 Gary Censuses solved a long-standing mystery about Mary’s parentage (previously listed as unknown on WikiTree): in 1940, Steve and Mary lived at 1734 Van Buren St. immediately adjacent to her father John Lukacs (52, born Hungary), mother Martha (50, born Hungary), and little sister Theresa (5). By 1950, John M. Lukacs (63) and Theresa (14) had moved right into Steve and Mary’s Monroe Street home.',
      'Mary passed away March 9, 1984 in Merrillville, Indiana at age 72.'
    ],
    notes: [
      'BREAKTHROUGH (Dec 2026): WikiTree (Lukacs-352) listed Mary’s parents as unknown, but the 1940 & 1950 Gary Census scans definitively identify her father John M. Lukacs (b. ~1887, Hungary), mother Martha Lukacs (b. ~1890, Hungary), and sister Theresa L. Lukacs (b. ~1935, IN).'
    ],
    parentIds: ['john-m-lukacs', 'martha-lukacs'],
    spouseIds: ['steve-george-hasara'],
    siblingIds: ['theresa-lukacs'],
    childrenIds: [
      'marianne-hasara',
      'stephen-harold-hasara',
      'ronald-robert-hasara',
      'gerald-hasara',
      'anthony-hasara',
      'lawrence-hasara',
      'thomas-hasara'
    ],
    marriageInfo: 'Married Steve George Hasara (License Oct 23, 1929; solemnized Jun 3, 1930)',
    sources: [
      {
        id: 'src-wt-mary',
        label: 'WikiTree Profile: Mary Marcella (Lukacs) Hasara (Lukacs-352)',
        url: 'https://www.wikitree.com/wiki/Lukacs-352',
        repository: 'WikiTree'
      }
    ],
    artifactIds: [
      'art-marriage-1929',
      'art-steve-1940-census',
      'art-steve-1950-census',
      'art-parish-1961-full',
      'art-parish-1961-crop'
    ],
    placeIds: ['gary-in']
  },
  {
    id: 'steve-p-souris',
    name: '2nd Lt. Steve Peter Souris',
    shortName: 'Steve Peter Souris',
    displayYears: '1918 – 2010',
    alsoKnownAs: ['Lt. Steve P. Souris', '2nd Lt. Steve T. Souris (NARA punchcard)'],
    gender: 'M',
    lineage: 'souris',
    generation: 1,
    relationToRoot: 'Father of Celeste Souris',
    birthDate: 'February 16, 1918',
    birthPlace: 'Gary, Lake County, Indiana',
    deathDate: 'April 29, 2010',
    deathPlace: 'Bradenton, Manatee County, Florida',
    burialPlace: 'Florida National Cemetery, Bushnell, Florida (full military honors)',
    occupation:
      'Carnegie-Illinois Steel (1940) · Pro Welterweight Boxer (7-2-1) · USAAF B-17G Bombardier · Candy Maker (1950) · Co-Owner, Souris Bros Gulf Service Station',
    residences: [
      '1336 Jefferson St., Gary, IN (infancy, 1918–19)',
      '1210 W. 5th Ave., Gary, IN (1940s–1968)',
      'RAF Kimbolton, England (1943)',
      'Stalag Luft III (Sagan) → Nuremberg → Moosburg (POW, 1943–1945)',
      '9413 Arthur St., Crown Point, IN (1970–1989)',
      'Perico Bay Club, Bradenton, FL (1991–2010)'
    ],
    confidence: 'confirmed',
    militaryBadge: 'USAAF B-17G Bombardier · POW (18 mos)',
    militarySummary: {
      branch: 'United States Army Air Forces (USAAF) — Eighth Air Force',
      rank: 'Second Lieutenant (2nd Lt.)',
      asn: '0-738592',
      unit: '525th Bombardment Squadron, 379th Bombardment Group ("Triangle K")',
      aircraft: 'B-17G-10-DL #42-37728 (Squadron Code FR-G)',
      base: 'RAF Kimbolton (AAF Station 117), Cambridgeshire, England',
      macr: 'MACR #1045 (NARA NAID 90900598)',
      powCamps: 'Stalag Luft III (Center Compound, Sagan) → Jan 27, 1945 Long March → Stalag XIII-D (Nuremberg) → Stalag VII-A (Moosburg); liberated Apr 29, 1945',
      awards: ['Prisoner of War Medal', 'USAAF Bombardier Wings (1942)']
    },
    summary:
      'Three-time Golden Gloves champion, 7-2-1 professional welterweight boxer, Eighth Air Force B-17G bombardier shot down over Denmark on Mission #36 (Oct 9, 1943), Stalag Luft III POW remembered for seven daring escape attempts, candy maker, and co-owner of Souris Bros Gulf Service Station.',
    story: [
      'Born February 16, 1918 in Gary, Indiana to Greek immigrants Peter Emanuel and Persephone Souris—just months after the family moved north from Texas—Steve Peter Souris grew up in the Greek Orthodox parish of Sts. Constantine & Helen.',
      'At 5\'8" and a lean 147 pounds, Steve worked at Carnegie-Illinois Steel (the very same steel corporation as John and Steve Hasara!) while carving out a fierce reputation in the Midwest boxing ring. A three-time Golden Gloves champion, he compiled a documented 7–2–1 professional welterweight record (4 KOs/TKOs) between 1936 and 1940 across Chicago’s Marigold Gardens and White City Arena, Hammond Civic Center, and Milwaukee.',
      'He registered for the draft on October 16, 1940 and enlisted in the U.S. Army in Chicago on July 31, 1941, earning his USAAF Bombardier wings in 1942. Assigned to the 525th Bomb Squadron, 379th Bomb Group ("Triangle K") at RAF Kimbolton, England, 2nd Lt. Souris flew eight combat missions in a single blistering month (Sept 9 – Oct 9, 1943) against Vitry-en-Artois, Nantes, Emden, Frankfurt, Bremen, and Anklam.',
      'On October 9, 1943—during the Eighth Air Force’s infamous "Black Week"—Steve flew aboard brand-new B-17G-10-DL #42-37728 (FR-G) on Mission #36 to the Arado aircraft plant at Anklam, Germany. Hit by flak on the withdrawal leg, #42-37728 crashed near Odense, Denmark at 12:35 hours (MACR #1045). Remarkably, all ten crewmen survived as POWs.',
      'Interned for 18 months at Stalag Luft III in Sagan (Żagań, Poland), Steve became legendary in family memory and both his obituaries for "7 daring escapes." On January 27, 1945, he endured the sub-zero "Long March" evacuation toward Stalag XIII-D (Nuremberg) and Stalag VII-A (Moosburg), liberated April 29, 1945 by Patton’s 14th Armored Division.',
      'Returning home to Gary, the 1950 Census finds Steve working as a "candy maker" in his father Peter’s wholesale candy store at 1210 W. 5th Ave. Just days later, on April 24, 1950, he married Goldie Spaliaras in Lake County. With brother Manuel, he later operated Souris Bros Gulf Service Station at 3651 W. 4th Ave. After Goldie’s untimely passing in 1970, Steve eventually retired to Bradenton, Florida, passing away April 29, 2010 at age 92—the exact 65th anniversary of Moosburg’s liberation.'
    ],
    notes: [
      'DOB DISCREPANCY SETTLED: Daughter Paulette’s 2004 email listed 2/16/1917, while 2010 obituaries gave Feb 16, 1918. Both Steve’s Oct 16, 1940 draft card (QPWD-13HY) and Jul 31, 1941 Army enlistment (K8GW-QPL) confirm February 16, 1918.',
      'MIDDLE INITIAL NOTE: NARA WWII POW punchcards transcribed his initial as "Steve T. Souris" (ASN 0-738592); family records, obituaries, and 379th BGA files confirm Steve P. (Peter) Souris.',
      'COINCIDENCE OF DATES: Stalag VII-A Moosburg was liberated on April 29, 1945; Steve passed away exactly 65 years later to the day on April 29, 2010.'
    ],
    parentIds: ['peter-e-souris', 'persephone-souris'],
    spouseIds: ['goldie-spaliaras'],
    siblingIds: [
      'sophie-souris-kambesis',
      'mary-souris-turpa',
      'irene-k-souris-turpa',
      'manuel-p-souris'
    ],
    childrenIds: ['celeste-souris', 'paulette-souris', 'peter-souris-jr'],
    marriageInfo: 'Married Goldie Spaliaras on April 24, 1950 in Lake County, Indiana',
    sources: [
      {
        id: 'src-fs-steve-draft',
        label: 'WWII Draft Registration Card (Oct 16, 1940) — confirms Feb 16, 1918 DOB',
        url: 'https://www.familysearch.org/ark:/61903/1:1:QPWD-13HY',
        repository: 'FamilySearch'
      },
      {
        id: 'src-fs-steve-enlist',
        label: 'U.S. Army Enlistment Record (Jul 31, 1941, Chicago)',
        url: 'https://www.familysearch.org/ark:/61903/1:1:K8GW-QPL',
        repository: 'FamilySearch'
      },
      {
        id: 'src-nara-macr',
        label: 'NARA Catalog — Missing Air Crew Report #1045 (NAID 90900598)',
        url: 'https://catalog.archives.gov/id/90900598',
        repository: 'National Archives (NARA)'
      },
      {
        id: 'src-valor',
        label: 'Military Times Hall of Valor — 2nd Lt. Steve T. Souris (ASN 0-738592)',
        url: 'https://valor.militarytimes.com/recipient/recipient-374868/',
        repository: 'Military Times / NARA'
      },
      {
        id: 'src-aam-4237728',
        label: 'American Air Museum — B-17G-10-DL #42-37728 (FR-G)',
        url: 'https://www.americanairmuseum.com/archive/aircraft/42-37728',
        repository: 'Imperial War Museums'
      },
      {
        id: 'src-aacm-macr',
        label: 'Army Air Corps Museum — MACR 01045 Summary',
        url: 'https://www.armyaircorpsmuseum.org/missing-aircrew-reports/macr-01045-42-37728.cfm',
        repository: 'Army Air Corps Museum'
      },
      {
        id: 'src-boxrec',
        label: 'BoxRec Pro Welterweight Record (ID 157160, 7-2-1)',
        url: 'https://boxrec.com/en/box-pro/157160',
        repository: 'BoxRec'
      },
      {
        id: 'src-boxerlist',
        label: 'BoxerList Bout Log — Steve Souris (1936–1940)',
        url: 'https://boxerlist.com/boxer/steve-souris/123210',
        repository: 'BoxerList'
      },
      {
        id: 'src-fs-1950-souris',
        label: '1950 U.S. Census (Gary, 1210 W. 5th Ave.) — Candy Maker',
        url: 'https://www.familysearch.org/ark:/61903/1:1:6XL6-SB3W',
        repository: 'FamilySearch'
      },
      {
        id: 'src-fs-1950-marriage',
        label: 'Indiana Marriage Record (Apr 24, 1950, Lake County) — Steve & Goldie',
        url: 'https://www.familysearch.org/ark:/61903/1:1:QV9M-KQZV',
        repository: 'FamilySearch'
      },
      {
        id: 'src-bradenton',
        label: 'Bradenton Herald Obituary (May 2010)',
        url: 'https://www.legacy.com/us/obituaries/bradenton/name/steve-souris-obituary?id=9924750',
        repository: 'Legacy.com'
      },
      {
        id: 'src-posttrib',
        label: 'Gary Post-Tribune Obituary (May 2, 2010)',
        url: 'https://www.legacy.com/us/obituaries/post-tribune/name/steve-souris-obituary?id=23401957',
        repository: 'Legacy.com'
      }
    ],
    artifactIds: [
      'art-macr-1045',
      'art-379bga-1203',
      'art-kerwin-butler',
      'art-379-insignia',
      'art-379-schweinfurt',
      'art-379-kimbolton'
    ],
    placeIds: [
      'gary-in',
      'chicago-il',
      'raf-kimbolton',
      'odense-denmark',
      'stalag-luft-3',
      'nuremberg-moosburg',
      'bradenton-fl'
    ]
  },
  {
    id: 'goldie-spaliaras',
    name: 'Goldie (Spaliaras) Souris',
    shortName: 'Goldie Spaliaras',
    displayYears: 'c. 1924 – 1970',
    alsoKnownAs: ['Goldie Souris'],
    gender: 'F',
    lineage: 'spaliaras',
    generation: 1,
    relationToRoot: 'Mother of Celeste Souris',
    birthDate: 'c. 1924–1925',
    birthPlace: 'Gary, Lake County, Indiana',
    deathDate: 'June 1, 1970',
    deathPlace: 'Gary, Lake County, Indiana (age 45)',
    residences: [
      '1057 Jackson St., Gary, IN (childhood, Spaliaras home)',
      '1210 W. 5th Ave., Gary, IN (1950–1968)',
      '9413 Arthur St., Crown Point, IN (Fountain Ridge, by 1970)'
    ],
    confidence: 'confirmed',
    summary:
      'Daughter of Greek immigrants George and Sirmo (Selberis) Spaliaras from Lousika near Patras; married Steve Peter Souris on April 24, 1950 and raised Celeste, Paulette, and Peter.',
    story: [
      'Goldie Spaliaras was born in Gary, Indiana around 1924–1925 to George and Sirmo (Selberis) Spaliaras, who had emigrated from Lousika near Patras, Achaea, Greece in 1921.',
      'Raised in a household steeped in Greek Orthodox faith, music (her father played in Gary’s 1st Local Greek Band), and civic service (her mother was a charter officer of WWII Mothers Unit 109), Goldie married returned WWII veteran Steve Peter Souris on April 24, 1950 in Lake County, Indiana.',
      'Together Steve and Goldie raised three children: Celeste, Paulette, and Peter. Goldie passed away far too young on June 1, 1970 at age 45, deeply mourned across Gary’s Sts. Constantine & Helen community.'
    ],
    notes: [
      'EXACT MARRIAGE DATE CONFIRMED (Dec 2026): FamilySearch Lake County marriage index (QV9M-KQZV) establishes April 24, 1950 as Steve & Goldie’s wedding date.'
    ],
    parentIds: ['george-spaliaras', 'sirmo-spaliaras'],
    spouseIds: ['steve-p-souris'],
    siblingIds: [],
    childrenIds: ['celeste-souris', 'paulette-souris', 'peter-souris-jr'],
    marriageInfo: 'Married Steve Peter Souris on April 24, 1950 in Lake County, Indiana',
    sources: [
      {
        id: 'src-fs-goldie-marr',
        label: 'Indiana Marriage Record (Apr 24, 1950) — Steve Souris & Goldie Spaliaras',
        url: 'https://www.familysearch.org/ark:/61903/1:1:QV9M-KQZV',
        repository: 'FamilySearch'
      },
      {
        id: 'src-lcpl-goldie',
        label: 'Lake County Public Library — Post-Tribune Obituary Index (Jun 1970)',
        url: 'http://engagedpatrons.org/database/LakeCountyObits/Brief.cfm?Browse=Sour&First=&Last=&City=',
        repository: 'Lake County Public Library'
      },
      {
        id: 'src-church-spaliaras',
        label: 'Sts. Constantine & Helen 1913–1975 Jubilee Book — Spaliaras Memorial',
        url: 'https://archive.org/details/saints-constantineand-helen-greek-orthodox-church-19131975-images',
        repository: 'Internet Archive'
      }
    ],
    artifactIds: [],
    placeIds: ['gary-in', 'lousika-greece']
  },

  // =========================================================================
  // GENERATION 2 — GRANDPARENTS OF ROOT COUPLE (Ring 2 of Fan Chart)
  // =========================================================================
  {
    id: 'john-hasara',
    name: 'John George Hasara (János Haszara)',
    shortName: 'John George Hasara',
    displayYears: '1880 – 1955',
    alsoKnownAs: [
      'János Haszara',
      'John Joseph Hasara',
      'Joanues John Jacob Haszara (FamilySearch)'
    ],
    gender: 'M',
    lineage: 'hasara',
    generation: 2,
    relationToRoot: 'Paternal Grandfather of Lawrence Hasara',
    birthDate: 'July 25, 1880',
    birthPlace: 'Tulčík ("Tultszik"), Prešov District, Šariš County, Slovakia (then Kingdom of Hungary)',
    deathDate: 'March 25, 1955',
    deathPlace: 'Gary, Lake County, Indiana',
    burialPlace: 'Oak Hill Cemetery, Gary, Indiana (reported)',
    occupation:
      'Mill Worker — Carnegie Steel Co. Homestead Works (1918) · Carnegie-Illinois Steel Corp., Gary Works (1942)',
    residences: [
      'Tulčík, Šariš County, Slovakia / Hungary (1880–1903)',
      '849 Whitaker Rd., Munhall, PA (Nov 1913 Declaration)',
      '144 Smiths Lane, Munhall, PA (Sept 1918 WWI Draft)',
      '1130 W. 13th Ave., Gary, IN (1942 WWII Draft)'
    ],
    confidence: 'confirmed',
    summary:
      'Slovak immigrant patriarch from Tulčík, Prešov District; sailed from Antwerp aboard the SS Vaderland to New York (Jan 14, 1903) and founded a multi-generation steel-mill legacy from Homestead, PA to Gary, IN.',
    story: [
      'Born July 25, 1880 in the village of Tulčík in eastern Slovakia’s Šariš County (written "Tultszik, Hungary" on his American court papers), János Haszara boarded the Red Star Line steamship SS Vaderland in Antwerp, Belgium and landed at New York on or about January 14, 1903.',
      'For years the family’s exact European home village was an open puzzle—until December 2026, when his Allegheny County Declaration of Intention #22889 (sworn November 2, 1913 in Pittsburgh) decisively proved "Tultszik, Hungary" (Tulčík, Prešov District, Slovakia) as both his birthplace and last foreign residence.',
      'Standing 5\'6", 140 pounds, with black hair and brown eyes, John settled in Munhall/Homestead, Pennsylvania, married Anna Pohar, and worked at Carnegie Steel Co.’s Homestead Works (documented on his Sept 12, 1918 WWI Draft Card).',
      'Around 1920, John and Anna moved their large family (eight children according to a grandchild’s account) west to Gary, Indiana. His 1942 WWII "Old Man’s" Draft Card—taken at age 62—shows him residing at 1130 W. 13th Ave., still working for Gary Works / Carnegie-Illinois Steel Corp., with Andy Hasara just down the block at 1208 W. 13th Ave.',
      'John passed away March 25, 1955 in Gary at age 74, leaving behind an enduring Slovak–American steelworker heritage.'
    ],
    notes: [
      'DEC 2026 BREAKTHROUGH: Declaration of Intention #22889 (FamilySearch 6K9W-G9HP) proved Tulčík, Slovakia, SS Vaderland from Antwerp, and Jan 14, 1903 New York arrival—replacing the earlier approximate 1901 oral memory.',
      'MULTI-GENERATION STEEL LEGACY: John worked at Carnegie Steel Homestead Works (1918) and Carnegie-Illinois Steel Gary Works (1942)—the same company where son Steve operated overhead cranes and where future in-law Steve Souris also worked before WWII!',
      'UNVERIFIED PARENT LEAD: FamilySearch tree 273M-TRN links John to János Haszara (b. 1856) & Mária Fedor (b. 1859) of Tulčík. Five younger siblings (1882–1894) appear in Tulčík Catholic registers, but John’s 1880 baptism awaits raw microfilm inspection.'
    ],
    parentIds: ['janos-haszara-1856', 'maria-fedor-1859'],
    spouseIds: ['anna-pohar'],
    childrenIds: [
      'mary-h-suzich',
      'steve-george-hasara',
      'anna-albertine-hasara',
      'agnes-hasara-steffus',
      'margaret-hasara-skolak'
    ],
    marriageInfo: 'Married Anna Pohar in Pennsylvania; parents of 8 children (5 confirmed by name)',
    sources: [
      {
        id: 'src-fs-decl-1913',
        label: '1913 Declaration of Intention #22889 — Janos Haszara (Tultszik / SS Vaderland)',
        url: 'https://www.familysearch.org/ark:/61903/1:1:6K9W-G9HP',
        repository: 'FamilySearch (U.S. District Court, Western Dist. of PA)'
      },
      {
        id: 'src-fs-john-tree',
        label: 'FamilySearch Tree Profile: Joanues John Jacob Haszara (273M-TRN)',
        url: 'https://www.familysearch.org/en/tree/person/details/273M-TRN',
        repository: 'FamilySearch'
      },
      {
        id: 'src-wt-john',
        label: 'WikiTree Profile: John Joseph Hasara (Hasara-4)',
        url: 'https://www.wikitree.com/wiki/Hasara-4',
        repository: 'WikiTree'
      },
      {
        id: 'src-radix',
        label: 'RadixForum 2008 Account by Grandchild Joe Wirtes',
        url: 'https://www.radixforum.com/places/lopuchov/surnames/haszara',
        repository: 'RadixForum'
      }
    ],
    artifactIds: [
      'art-john-decl-1913-scan',
      'art-john-decl-1913-fs',
      'art-john-wwi-1918',
      'art-john-wwii-1942'
    ],
    placeIds: ['tulcik-slovakia', 'antwerp-belgium', 'ellis-island-ny', 'homestead-pa', 'gary-in']
  },
  {
    id: 'anna-pohar',
    name: 'Anna (Pohar) Hasara',
    shortName: 'Anna Pohar',
    displayYears: '1888 – 1947',
    alsoKnownAs: ['Mrs. Anna Hasara', 'Anna Pohar'],
    gender: 'F',
    lineage: 'hasara',
    generation: 2,
    relationToRoot: 'Paternal Grandmother of Lawrence Hasara',
    birthDate: 'February 20, 1888',
    birthPlace: 'Kingdom of Hungary (Austria-Hungary / Slovakia)',
    deathDate: 'March 22, 1947',
    deathPlace: 'Gary, Lake County, Indiana',
    burialPlace: 'Oak Hill Cemetery, Gary, Indiana (reported)',
    residences: [
      'Homestead / Munhall, PA (144 Smiths Lane in 1918)',
      'Gary, Lake County, IN (from ~1920 until 1947)'
    ],
    confidence: 'confirmed',
    summary:
      'Matriarch of the Gary Hasara family; born in Austria-Hungary, wed John Hasara in Homestead, Pennsylvania, and raised a large family through the migration to Gary’s steel community.',
    story: [
      'Anna Pohar was born February 20, 1888 in the old Kingdom of Hungary (which then encompassed Slovakia). Married as a young woman to John George Hasara in Homestead, Pennsylvania, she bore their first children—including Mary (1904), Steve (1906), Anna (1910), Agnes (1913), and Margaret (1915)—in the Pittsburgh steel valley.',
      'Named as "Mrs. Anna Hasara" of 144 Smiths Lane, Munhall on John’s September 1918 WWI Draft Registration Card, Anna made the move west to Gary, Indiana around 1920.',
      'She passed away March 22, 1947 in Gary at age 59.'
    ],
    notes: [
      'Exact village of birth for Anna Pohar in Hungary/Slovakia remains an open research goal; pulling John & Anna’s Pennsylvania marriage license or Anna’s 1947 Indiana death certificate should reveal her parents’ names and hometown.'
    ],
    spouseIds: ['john-hasara'],
    childrenIds: [
      'mary-h-suzich',
      'steve-george-hasara',
      'anna-albertine-hasara',
      'agnes-hasara-steffus',
      'margaret-hasara-skolak'
    ],
    sources: [
      {
        id: 'src-fag-anna',
        label: 'Find a Grave Memorial #140748500 — Anna Pohar Hasara',
        url: 'https://www.findagrave.com/memorial/140748500/anna-hasara',
        repository: 'Find a Grave'
      }
    ],
    artifactIds: ['art-john-wwi-1918'],
    placeIds: ['homestead-pa', 'gary-in']
  },
  {
    id: 'john-m-lukacs',
    name: 'John M. Lukacs',
    shortName: 'John M. Lukacs',
    displayYears: 'c. 1887 – ?',
    alsoKnownAs: ['John Lukacs'],
    gender: 'M',
    lineage: 'lukacs',
    generation: 2,
    relationToRoot: 'Maternal Grandfather of Lawrence Hasara (via Mary Lukacs)',
    birthDate: 'c. 1887 (age 52 in 1940; age 63 in 1950)',
    birthPlace: 'Hungary',
    occupation: 'Laborer, Steel Mill (1940) · Shearer, Sheet Mill (1950)',
    residences: [
      'Youngstown Township, OH (c. 1911)',
      '1734 Van Buren St., Gary, IN (1940 Census — homeowner, $4,000)',
      '321 Monroe St., Apt 1, Gary, IN (1950 Census — in Steve & Mary Hasara’s household)'
    ],
    confidence: 'confirmed',
    summary:
      'Hungarian-born steelworker and father of Mary Marcella Lukacs; discovered through the 1940 and 1950 Gary Census scans living right beside and then inside Steve & Mary Hasara’s home.',
    story: [
      'Born around 1887 in Hungary, John M. Lukacs immigrated to the United States and settled first in the Ohio steel belt—where daughter Mary Marcella was born in Youngstown Township in 1911—before moving to Gary, Indiana.',
      'In the April 1940 Gary Census, John (52, naturalized citizen) owned the home at 1734 Van Buren Street ($4,000 value), working as a steel mill laborer ($1,300 annual wages) with wife Martha (50, born Hungary) and five-year-old daughter Theresa—while Steve and Mary Hasara rented the adjoining unit in the exact same building.',
      'Ten years later, in the April 1950 Census, John M. Lukacs (63, working 40 hours/week as a shearer in a sheet mill) and 14-year-old Theresa lived directly in Steve and Mary Hasara’s household at 321 Monroe Street.'
    ],
    notes: [
      'NEW PRIMARY DISCOVERY (Dec 2026): Previously unknown on WikiTree; both the 1940 (ED 95-66, Sheet 8B) and 1950 (ED 96-35, Sheet 19) Gary Census scans establish John M. Lukacs as Mary (Lukacs) Hasara’s father.'
    ],
    spouseIds: ['martha-lukacs'],
    childrenIds: ['mary-lukacs', 'theresa-lukacs'],
    sources: [
      {
        id: 'src-1950-lukacs',
        label: '1950 U.S. Census, Gary, IN (ED 96-35, Sheet 19) — Father-in-law in Steve Hasara household',
        repository: 'FamilySearch (Artifact Scan)'
      },
      {
        id: 'src-1940-lukacs',
        label: '1940 U.S. Census, Gary, IN (ED 95-66, Sheet 8B) — 1734 Van Buren St.',
        repository: 'FamilySearch (Artifact Scan)'
      }
    ],
    artifactIds: ['art-steve-1950-census', 'art-steve-1940-census'],
    placeIds: ['gary-in']
  },
  {
    id: 'martha-lukacs',
    name: 'Martha (Mytha) Lukacs',
    shortName: 'Martha Lukacs',
    displayYears: 'c. 1890 – ?',
    alsoKnownAs: ['Mytha Lukacs (1940 Census handwriting)'],
    gender: 'F',
    lineage: 'lukacs',
    generation: 2,
    relationToRoot: 'Maternal Grandmother of Lawrence Hasara (via Mary Lukacs)',
    birthDate: 'c. 1890 (age 50 in 1940 Census)',
    birthPlace: 'Hungary',
    residences: ['1734 Van Buren St., Gary, IN (1940 Census)'],
    confidence: 'probable',
    summary:
      'Hungarian-born wife of John M. Lukacs recorded at 1734 Van Buren St. in the 1940 Gary Census alongside daughter Theresa and next door to Steve & Mary Hasara.',
    story: [
      'Recorded on Line 63 of the April 6, 1940 Gary Census at 1734 Van Buren Street as age 50, born in Hungary, and married to John Lukacs (age 52).',
      'Her handwritten given name reads "Mytha" or "Martha" in the enumerator’s cursive script. Because John M. Lukacs and daughter Theresa lived inside Steve and Mary Hasara’s household by April 1950 without Martha present, she may have passed away between 1940 and 1950 (or remained elsewhere; requires confirmation via Lake County death records).'
    ],
    notes: [
      'Direct reading from 1940 Census scan (ED 95-66, Sheet 8B, Line 63). Further confirmation via 1920/1930 census and Lake County marriage/death records recommended to confirm whether she was Mary’s biological mother (given the 24-year age gap between Mary b. 1911 and Theresa b. ~1935).'
    ],
    spouseIds: ['john-m-lukacs'],
    childrenIds: ['mary-lukacs', 'theresa-lukacs'],
    sources: [
      {
        id: 'src-1940-martha',
        label: '1940 U.S. Census, Gary, IN (ED 95-66, Sheet 8B, Line 63)',
        repository: 'FamilySearch (Artifact Scan)'
      }
    ],
    artifactIds: ['art-steve-1940-census'],
    placeIds: ['gary-in']
  },
  {
    id: 'peter-e-souris',
    name: 'Peter Emanuel Souris',
    shortName: 'Peter E. Souris',
    displayYears: '1881 – 1956',
    alsoKnownAs: ['Pete Emanuel Souris (1918 WWI Draft)', 'Pete E. Souris'],
    gender: 'M',
    lineage: 'souris',
    generation: 2,
    relationToRoot: 'Paternal Grandfather of Celeste Souris',
    birthDate: 'August 11 / November 11, 1881',
    birthPlace: 'Cythira (Kythira), Greece (per 1942 WWII Draft Card; verify via 1944 Naturalization)',
    deathDate: 'August 26, 1956',
    deathPlace: 'Gary, Lake County, Indiana (age 75)',
    occupation:
      'Coffee House / Pool Hall Proprietor (1918) · Personal Proprietor, Wholesale Candy Store (1210 W. 5th Ave., 1950 Census)',
    residences: [
      'Greece (birth, 1881)',
      'Texas (c. 1915–1917 — daughters Mary & Sophie born)',
      '33 W. 7th Ave. & 1336 Jefferson St., Gary, IN (1918–1919)',
      '1210 W. 5th Ave., Gary, IN (1942–1956; business at 1301 W. 5th Ave. in 1942)'
    ],
    confidence: 'confirmed',
    summary:
      'Greek immigrant entrepreneur who lived in Texas (1915–1917) before settling in Gary, Indiana, where he ran a coffee house, co-owned Souris & Marsillos, and operated the beloved Souris wholesale candy shop on West 5th Avenue.',
    story: [
      'Peter Emanuel Souris (signed "Pete Emanuel Souris" on his 1918 WWI Draft Card) was born in Greece in 1881. His 1942 WWII Draft Registration Card carries a remarkable handwritten clue in Box 6 (Place of Birth): "Cythira, Greece"—pointing directly to the Ionian island of Kythira (to be cross-checked against his 1944 Hammond naturalization petition).',
      'Before ever reaching Northwest Indiana, the 1930 U.S. Census reveals an unexpected chapter: Peter and wife Persephone spent 1915–1917 in Texas, where their older daughters Mary and Sophie were born.',
      'Arriving in Gary right before son Steve’s birth in February 1918, Peter operated a self-employed "Coffee House" at 33 W. 7th Ave. (1918 WWI Draft Card) and co-owned the Souris & Marsillos pool hall at the same address while residing at 1336 Jefferson Street.',
      'Family tradition fondly remembered Peter’s candy shop in Gary—and the 1950 Gary Census (1210 W. 5th Ave.) triumphantly confirmed it! Peter E. Souris (68) is listed as "Personal Proprietor" of a wholesale candy store, employing his returned war-hero son Steve (32) as "candy maker."',
      'A lifetime pillar of Sts. Constantine & Helen Greek Orthodox Church, Peter passed away August 26, 1956 in Gary at age 75.'
    ],
    notes: [
      'PRIMARY SCAN DISCOVERY: His 1942 WWII Draft Card (Line 6) explicitly writes "Cythira, Greece" (Kythira island), and his 1918 WWI Draft Card reveals his full middle name "Emanuel" (explaining son Manuel’s name!).',
      'OPEN RESEARCH LEAD: Pull the 1944 Hammond, IN Naturalization record (FamilySearch QVM8-WFHS) to cross-verify "Cythira" and learn his exact arrival ship, port, and year.',
      'DOB variation across his own two draft cards: Aug 11, 1881 (1918 WWI card) vs. Nov 11, 1881 (1942 WWII card).'
    ],
    spouseIds: ['persephone-souris'],
    childrenIds: [
      'sophie-souris-kambesis',
      'mary-souris-turpa',
      'steve-p-souris',
      'irene-k-souris-turpa',
      'manuel-p-souris'
    ],
    sources: [
      {
        id: 'src-fs-1930-souris',
        label: '1930 U.S. Census (Gary, IN) — reveals Texas births of Mary & Sophie',
        url: 'https://www.familysearch.org/ark:/61903/1:1:XH9C-784',
        repository: 'FamilySearch'
      },
      {
        id: 'src-fs-1950-peter',
        label: '1950 U.S. Census (1210 W. 5th Ave.) — Wholesale Candy Store Proprietor',
        url: 'https://www.familysearch.org/ark:/61903/1:1:6XL6-SB3W',
        repository: 'FamilySearch'
      },
      {
        id: 'src-fs-1944-nat-lead',
        label: '1944 Hammond Naturalization Index (Open Lead for Greek Hometown)',
        url: 'https://www.familysearch.org/ark:/61903/1:1:QVM8-WFHS',
        repository: 'FamilySearch'
      },
      {
        id: 'src-dir-1918-souris',
        label: 'Smith’s Directory of Gary, 1918–1919, p. 522',
        url: 'https://archive.org/details/gary-city-directory-19181919-volume-3-images',
        repository: 'Internet Archive'
      }
    ],
    artifactIds: ['art-peter-souris-wwi-1918', 'art-peter-souris-wwii-1942'],
    placeIds: ['lousika-greece', 'texas-stop', 'gary-in']
  },
  {
    id: 'persephone-souris',
    name: 'Persephone Souris',
    shortName: 'Persephone Souris',
    displayYears: 'c. 1890 – 1969',
    alsoKnownAs: ['Persefony P. Souris (1918 WWI Draft)', 'Pershephone Souris'],
    gender: 'F',
    lineage: 'souris',
    generation: 2,
    relationToRoot: 'Paternal Grandmother of Celeste Souris',
    birthDate: 'c. 1890–1891',
    birthPlace: 'Greece',
    deathDate: 'March 21, 1969',
    deathPlace: 'Gary, Lake County, Indiana (age 78)',
    residences: [
      'Texas (c. 1915–1917)',
      '33 W. 7th Ave. / 1336 Jefferson St., Gary, IN (1918–1919)',
      '1210 W. 5th Ave., Gary, IN (1940s–1969)'
    ],
    confidence: 'confirmed',
    summary:
      'Greek-born matriarch of the Souris family; journeyed from Greece to Texas and Gary, Indiana, raising five children and anchoring the family home at 1210 W. 5th Avenue for decades.',
    story: [
      'Persephone Souris was born in Greece around 1890–1891. Married to Peter Emanuel Souris, she spent several years in Texas around 1915–1917—where daughters Mary and Sophie were born—before moving north to Gary, Indiana ahead of Steve’s February 1918 birth.',
      'Listed as "Persefony P. Souris (Wife)" on Peter’s September 12, 1918 WWI Draft Card, she presided over the bustling family home at 1210 W. 5th Avenue—shared across generations with sons Steve and Manuel and son-in-law George Turpa—and remained a lifetime member of Sts. Constantine & Helen Greek Orthodox Church.',
      'Persephone passed away March 21, 1969 in Gary at age 78.'
    ],
    notes: [
      'Exact maiden name and Greek hometown await retrieval of her 1969 Indiana death certificate and Peter’s 1944 Hammond naturalization file.'
    ],
    spouseIds: ['peter-e-souris'],
    childrenIds: [
      'sophie-souris-kambesis',
      'mary-souris-turpa',
      'steve-p-souris',
      'irene-k-souris-turpa',
      'manuel-p-souris'
    ],
    sources: [
      {
        id: 'src-lcpl-persephone',
        label: 'Gary Post-Tribune Obituary Index (Mar 22–23, 1969)',
        url: 'http://engagedpatrons.org/database/LakeCountyObits/Brief.cfm?Browse=Sour&First=&Last=&City=',
        repository: 'Lake County Public Library'
      }
    ],
    artifactIds: ['art-peter-souris-wwi-1918'],
    placeIds: ['lousika-greece', 'texas-stop', 'gary-in']
  },
  {
    id: 'george-spaliaras',
    name: 'George Spaliaras',
    shortName: 'George Spaliaras',
    displayYears: 'c. 1893 – 1964',
    gender: 'M',
    lineage: 'spaliaras',
    generation: 2,
    relationToRoot: 'Maternal Grandfather of Celeste Souris',
    birthDate: 'c. 1893–1894',
    birthPlace: 'Lousika (Lusika), near Patras, Achaea, Greece',
    deathDate: 'April 22, 1964',
    deathPlace: 'Gary, Lake County, Indiana (age 70)',
    occupation: 'American Bridge Co. (retired) · Musician, Gary’s 1st Local Greek Band',
    residences: [
      'Lousika, Achaea, Greece (until 1921)',
      '1057 Jackson St., Gary, IN (1939)',
      '452 Fillmore St., Gary, IN (1964)'
    ],
    confidence: 'confirmed',
    summary:
      'Born in Lousika near Patras, Greece; arrived in Gary in 1921, worked for American Bridge Co., and filled Northwest Indiana’s Greek community with music in Gary’s 1st Local Greek Band.',
    story: [
      'George Spaliaras was born around 1893–1894 in the village of Lousika (spelled "Lusika" in parish records), near the port city of Patras in Achaea on Greece’s Peloponnese peninsula.',
      'Arriving in Gary, Indiana in 1921 with his wife Sirmo (Selberis) Spaliaras, George worked for and retired from the American Bridge Company while throwing himself into community life—serving as charter member and past secretary of Syllogos Nomotagon and playing music in Gary’s 1st Local Greek Band and a 1940s "Modern" dance band.',
      'George and Sirmo raised five children—Dena, Tom, Michael, Bessie, and Goldie (mother of Celeste). George passed away April 22, 1964 in Gary at age 70.'
    ],
    notes: [
      'Documented in The First Sixty-Two Years of Saints Constantine and Helen Greek Orthodox Church of Merrillville, Indiana, 1913–1975 (Spaliaras Family Memorial).'
    ],
    spouseIds: ['sirmo-spaliaras'],
    childrenIds: ['goldie-spaliaras'],
    sources: [
      {
        id: 'src-church-1975-george',
        label: 'Sts. Constantine & Helen 1913–1975 Jubilee Book — George & Sirmo Spaliaras',
        url: 'https://archive.org/details/saints-constantineand-helen-greek-orthodox-church-19131975-images',
        repository: 'Internet Archive'
      },
      {
        id: 'src-lcpl-george',
        label: 'Post-Tribune Obituary Index (Apr 23, 1964, p. C4)',
        url: 'http://engagedpatrons.org/database/LakeCountyObits/Brief.cfm?Browse=Spal&First=&Last=&City=',
        repository: 'Lake County Public Library'
      }
    ],
    artifactIds: [],
    placeIds: ['lousika-greece', 'gary-in']
  },
  {
    id: 'sirmo-spaliaras',
    name: 'Sirmo (Selberis) Spaliaras',
    shortName: 'Sirmo Spaliaras',
    displayYears: '? – 1971',
    alsoKnownAs: ['Sirmo Selberis'],
    gender: 'F',
    lineage: 'spaliaras',
    generation: 2,
    relationToRoot: 'Maternal Grandmother of Celeste Souris',
    birthPlace: 'Lousika (Lusika), near Patras, Achaea, Greece',
    deathDate: 'March 29, 1971',
    deathPlace: 'Gary, Lake County, Indiana',
    residences: [
      'Lousika, Achaea, Greece (until 1921)',
      '1057 Jackson St. & 452 Fillmore St., Gary, IN'
    ],
    confidence: 'confirmed',
    summary:
      'Born in Lousika, Achaea, Greece; immigrated to Gary in 1921 with husband George Spaliaras, served as charter officer of World War II Mothers Unit 109, and lifetime member of Philoptochos.',
    story: [
      'Born Sirmo Selberis in Lousika near Patras, Achaea, Greece, Sirmo immigrated to Gary, Indiana with her husband George Spaliaras in 1921.',
      'Deeply devoted to her parish of Sts. Constantine & Helen, she was a lifetime member of the Philoptochos Ladies Society and served as charter member and past treasurer of World War II Mothers (Unit 109), photographed with the unit in 1943 during the height of the war.',
      'She outlived her husband George (1964) and tragically her daughter Goldie (June 1970), passing away March 29, 1971 in Gary.'
    ],
    notes: [
      'Children of George & Sirmo Spaliaras: Dena (m. Nick Adams), Tom G. (d. 2002), Michael G. "Mike" (~1919–2006), Bessie (~1926–1981), and Goldie (~1924/25–1970).'
    ],
    spouseIds: ['george-spaliaras'],
    childrenIds: ['goldie-spaliaras'],
    sources: [
      {
        id: 'src-church-1975-sirmo',
        label: 'Sts. Constantine & Helen 1913–1975 Jubilee Book — Spaliaras Memorial & 1943 WWII Mothers',
        url: 'https://archive.org/details/saints-constantineand-helen-greek-orthodox-church-19131975-images',
        repository: 'Internet Archive'
      }
    ],
    artifactIds: [],
    placeIds: ['lousika-greece', 'gary-in']
  },

  // =========================================================================
  // GENERATION 3 — UNVERIFIED LEAD COUPLE (Ring 3 of Fan Chart — Clearly Badged!)
  // =========================================================================
  {
    id: 'janos-haszara-1856',
    name: 'János Haszara (Unverified Lead)',
    shortName: 'János Haszara',
    displayYears: 'b. 1856 · Lead to Verify',
    gender: 'M',
    lineage: 'hasara',
    generation: 3,
    relationToRoot: 'Candidate Great-Grandfather of Lawrence Hasara (UNVERIFIED LEAD)',
    birthDate: '1856 (per FamilySearch tree 273M-TRN)',
    birthPlace: 'Tulčík, Šariš County, Slovakia',
    confidence: 'lead',
    summary:
      'LEAD TO VERIFY — NOT YET PROVEN: Listed on FamilySearch tree 273M-TRN as father of John George Hasara (1880–1955). Five younger children (1882–1894) are confirmed in Tulčík parish registers, but John’s 1880 baptism has not yet been read on microfilm.',
    story: [
      'FamilySearch Tree profile 273M-TRN attaches János Haszara (b. 1856) and Mária Fedor (b. 1859)—recorded as married November 13, 1879 in Tulčík, Slovakia—as the parents of John George Hasara (b. July 25, 1880).',
      'Strong circumstantial evidence supports this hypothesis: five younger children of János Haszara and Mária Fedor born between 1882 and 1894 are indexed in the Tulčík Roman Catholic parish registers, and John’s 1913 Declaration of Intention proves he was born in Tulčík on July 25, 1880—just eight months after their November 1879 marriage.',
      'However, because John’s own 1880 baptism and their 1879 marriage are not yet digitally indexed, this relationship MUST be treated strictly as an Unverified Lead until the raw Tulčík microfilm pages are inspected.'
    ],
    notes: [
      'VERIFICATION STATUS: UNVERIFIED LEAD. Do not cite as proven until Tulčík Catholic baptism register (July 1880) and marriage register (Nov 13, 1879) microfilm frames are directly read on FamilySearch.'
    ],
    spouseIds: ['maria-fedor-1859'],
    childrenIds: ['john-hasara'],
    marriageInfo: 'Unverified lead: married Mária Fedor Nov 13, 1879 in Tulčík, Slovakia (pending microfilm check)',
    sources: [
      {
        id: 'src-fs-lead-273m',
        label: 'FamilySearch Tree 273M-TRN (Lead Only — requires Tulčík microfilm verification)',
        url: 'https://www.familysearch.org/en/tree/person/details/273M-TRN',
        repository: 'FamilySearch'
      }
    ],
    artifactIds: ['art-john-decl-1913-scan'],
    placeIds: ['tulcik-slovakia']
  },
  {
    id: 'maria-fedor-1859',
    name: 'Mária Fedor (Unverified Lead)',
    shortName: 'Mária Fedor',
    displayYears: 'b. 1859 · Lead to Verify',
    gender: 'F',
    lineage: 'hasara',
    generation: 3,
    relationToRoot: 'Candidate Great-Grandmother of Lawrence Hasara (UNVERIFIED LEAD)',
    birthDate: '1859 (per FamilySearch tree 273M-TRN)',
    birthPlace: 'Tulčík, Šariš County, Slovakia',
    confidence: 'lead',
    summary:
      'LEAD TO VERIFY — NOT YET PROVEN: Listed on FamilySearch tree 273M-TRN as wife of János Haszara (b. 1856) and candidate mother of John George Hasara (1880–1955).',
    story: [
      'Named alongside János Haszara in Tulčík Roman Catholic parish indices as mother of five children baptized between 1882 and 1894.',
      'Direct inspection of the unindexed 1879 marriage entry and July 1880 baptism entry on Tulčík parish microfilm is required to confirm Mária Fedor as the mother of John George Hasara.'
    ],
    notes: [
      'VERIFICATION STATUS: UNVERIFIED LEAD. Pending raw Tulčík Catholic parish microfilm confirmation.'
    ],
    spouseIds: ['janos-haszara-1856'],
    childrenIds: ['john-hasara'],
    sources: [
      {
        id: 'src-fs-lead-maria',
        label: 'FamilySearch Tree 273M-TRN (Lead Only)',
        url: 'https://www.familysearch.org/en/tree/person/details/273M-TRN',
        repository: 'FamilySearch'
      }
    ],
    artifactIds: ['art-john-decl-1913-scan'],
    placeIds: ['tulcik-slovakia']
  },

  // =========================================================================
  // SIBLINGS OF LAWRENCE "LARRY" HASARA (The 7 Children of Steve & Mary Hasara)
  // =========================================================================
  {
    id: 'marianne-hasara',
    name: 'Marianne Margaret Hasara',
    shortName: 'Marianne Hasara',
    displayYears: '1931 – 2004',
    alsoKnownAs: ['Mary A. Hasara (1950 Census)', 'Marianne Gillespie', 'Lee Taylor'],
    gender: 'F',
    lineage: 'hasara',
    generation: 0,
    relationToRoot: 'Oldest Sister of Lawrence Hasara (Child #1 of 7)',
    birthDate: 'May 21, 1931',
    birthPlace: 'Gary, Lake County, Indiana',
    deathDate: 'August 17, 2004',
    occupation: 'Telephone Operator, Telephone Company (1950 Census, age 18)',
    confidence: 'confirmed',
    summary:
      'Eldest child and only daughter of Steve George Hasara and Mary Marcella Lukacs; listed at age 8 in the 1940 Census and working as a telephone operator at age 18 in the 1950 Census.',
    story: [
      'Born May 21, 1931 in Gary, Indiana, Marianne Margaret Hasara was the eldest of the seven children of Steve George Hasara and Mary Marcella Lukacs, and Lawrence’s only sister.',
      'Recorded as "Maryann" (age 8) in the 1940 Gary Census and "Mary A." (age 18, working 40 hours per week as a telephone operator for the telephone company) in the 1950 Census, she was known later in life as Marianne Gillespie and Lee Taylor.',
      'She passed away August 17, 2004 at age 73.'
    ],
    notes: [
      'Social Security Applications & Claims Index lists parents "STEVEN G (father) and MARY LUKACS" and names Marianne Margaret Hasara / Marianne Gillespie / Lee Taylor.',
      'Confirmed by Steven Lawrence Hasara (Dec 23, 2026) as his father Lawrence’s oldest sister.'
    ],
    parentIds: ['steve-george-hasara', 'mary-lukacs'],
    siblingIds: [
      'stephen-harold-hasara',
      'ronald-robert-hasara',
      'gerald-hasara',
      'anthony-hasara',
      'lawrence-hasara',
      'thomas-hasara'
    ],
    sources: [
      {
        id: 'src-sbn-marianne',
        label: 'SS Applications & Claims Index Transcription — Marianne Margaret Hasara',
        url: 'https://sortedbyname.com/letter_h/hasara/index_4.html',
        repository: 'SortedByName'
      }
    ],
    artifactIds: ['art-steve-1940-census', 'art-steve-1950-census'],
    placeIds: ['gary-in']
  },
  {
    id: 'stephen-harold-hasara',
    name: 'Stephen Harold "Steve" Hasara',
    shortName: 'Stephen (Steve) Hasara',
    displayYears: '1936 – 2010',
    alsoKnownAs: ['Steve Hasara Jr.'],
    gender: 'M',
    lineage: 'hasara',
    generation: 0,
    relationToRoot: 'Older Brother of Lawrence Hasara (Child #2 of 7)',
    birthDate: 'February 12, 1936',
    birthPlace: 'Gary, Lake County, Indiana',
    deathDate: 'November 16, 2010',
    deathPlace: 'Alvin / Pearland area, Texas',
    occupation: 'Purdue Electrical Engineer · NASA / Lockheed Aerospace; worked summers at U.S. Steel',
    confidence: 'confirmed',
    summary:
      'Second child and eldest son of Steve & Mary Hasara; Bishop Noll Class of 1954 (Holy Trinity, Gary), Purdue electrical engineering graduate, and NASA/Lockheed aerospace engineer in Texas.',
    story: [
      'Born February 12, 1936 in Gary, Indiana, Stephen Harold "Steve" Hasara was the second child of Steve George Hasara and Mary Marcella Lukacs—and Lawrence’s eldest brother.',
      'Featured with his senior portrait in the 1954 Bishop Noll Institute yearbook (p. 31: "STEVE HASARA, Holy Trinity, Gary. Football 1; Bi-Phy-Chem 2-3-4; Science Fair 2; Intramurals 1"), he worked summers at U.S. Steel before earning an electrical engineering degree at Purdue University and working on NASA/Lockheed programs in Texas.',
      'His November 2010 obituary proved an anchor document for reconstructing all seven children of Steve & Mary Hasara.'
    ],
    notes: [
      'IMPORTANT: Stephen is a SON of Steve George Hasara Sr. (and older brother of Lawrence), NOT Steve Sr.’s brother!'
    ],
    parentIds: ['steve-george-hasara', 'mary-lukacs'],
    siblingIds: [
      'marianne-hasara',
      'ronald-robert-hasara',
      'gerald-hasara',
      'anthony-hasara',
      'lawrence-hasara',
      'thomas-hasara'
    ],
    marriageInfo: 'Married Mary Lou (Fisk) Hasara',
    sources: [
      {
        id: 'src-obit-stephen',
        label: 'South Park Funeral Home Obituary — Mr. Steve Hasara (1936–2010)',
        url: 'https://www.southparkfunerals.com/obituaries/steve-hasara/obituary',
        repository: 'South Park Funeral Home'
      },
      {
        id: 'src-bn-1954-s',
        label: 'Bishop Noll Institute 1954 Yearbook, p. 31',
        url: 'https://archive.org/details/classmates-yearbook-55960-1954-bishop-noll-institute',
        repository: 'Internet Archive'
      },
      {
        id: 'src-wt-stephen',
        label: 'WikiTree: Stephen Harold Hasara (Hasara-2)',
        url: 'https://www.wikitree.com/wiki/Hasara-2',
        repository: 'WikiTree'
      }
    ],
    artifactIds: ['art-bn1954-steve', 'art-steve-1940-census', 'art-steve-1950-census'],
    placeIds: ['gary-in']
  },
  {
    id: 'ronald-robert-hasara',
    name: 'Ronald Robert "Ron" Hasara',
    shortName: 'Ronald (Ron) Hasara',
    displayYears: '1938 – 1983',
    alsoKnownAs: ['Ron Hasara'],
    gender: 'M',
    lineage: 'hasara',
    generation: 0,
    relationToRoot: 'Older Brother of Lawrence Hasara (Child #3 of 7)',
    birthDate: 'June 29, 1938',
    birthPlace: 'Gary, Lake County, Indiana',
    deathDate: 'April 11, 1983',
    residences: ['5940 McKinley, Gary, IN (1969–70 directory)'],
    confidence: 'confirmed',
    summary:
      'Third child of Steve & Mary Hasara; Bishop Noll Class of 1956 (Holy Trinity, Gary) where he played Band, Football, Baseball, and joined Bi-Phy-Chem and French Club.',
    story: [
      'Born June 29, 1938 in Gary, Indiana, Ronald Robert "Ron" Hasara appears at age 2 in the 1940 Census and age 11 in the 1950 Census.',
      'Photographed in both the 1954 (underclassman, p. 58) and 1956 (senior, p. 39) Bishop Noll Institute yearbooks from Holy Trinity Parish, Ron was active in Band (2–4), French Club (4), Bi-Phy-Chem (3–4), Booster Club (4), Football (1), Baseball (2–3), and Science Fair (3–4).',
      'Married to Marian J. Hasara (d. 2026), Ron passed away on April 11, 1983 at age 44.'
    ],
    notes: [
      'IMPORTANT: Ronald is a SON of Steve George Hasara Sr. (and older brother of Lawrence), NOT Steve Sr.’s brother!'
    ],
    parentIds: ['steve-george-hasara', 'mary-lukacs'],
    siblingIds: [
      'marianne-hasara',
      'stephen-harold-hasara',
      'gerald-hasara',
      'anthony-hasara',
      'lawrence-hasara',
      'thomas-hasara'
    ],
    marriageInfo: 'Married Marian J. Hasara',
    sources: [
      {
        id: 'src-bn-1956-r',
        label: 'Bishop Noll Institute 1956 Yearbook, p. 39',
        url: 'https://archive.org/details/classmates-yearbook-34250-1956-bishop-noll-institute',
        repository: 'Internet Archive'
      }
    ],
    artifactIds: [
      'art-bn1956-ron',
      'art-bn1954-ron',
      'art-steve-1940-census',
      'art-steve-1950-census'
    ],
    placeIds: ['gary-in']
  },
  {
    id: 'gerald-hasara',
    name: 'Gerald Wayne "Jerry" Hasara',
    shortName: 'Gerald (Jerry) Hasara',
    displayYears: '1944 – 2007',
    alsoKnownAs: ['Gerald W. Hasara', 'Jerry Hasara'],
    gender: 'M',
    lineage: 'hasara',
    generation: 0,
    relationToRoot: 'Older Brother of Lawrence Hasara (Child #4 of 7)',
    birthDate: 'May 1944 (17 May)',
    birthPlace: 'Gary, Lake County, Indiana',
    deathDate: 'July 2007',
    confidence: 'probable',
    summary:
      'Fourth child of Steve & Mary Hasara; recorded as "Gerald W" (age 5) in the April 1950 Gary Census and listed in the 1960 Bishop Noll yearbook.',
    story: [
      'Born in May 1944 in Gary, Indiana, Gerald Wayne "Jerry" Hasara appears as a five-year-old on Line 23 of the 1950 Gary Census at 321 Monroe Street.',
      'He attended Bishop Noll Institute (1960 yearbook) and passed away in July 2007 at age 63—accounting for the second predeceased brother noted in Stephen Harold Hasara’s 2010 obituary.'
    ],
    notes: [
      'Distinct from Gerald Lawrence Hasara (1939–2014) of Mahanoy City, PA / Conroe, TX, who belonged to an unrelated Schuylkill County Hasara line.'
    ],
    parentIds: ['steve-george-hasara', 'mary-lukacs'],
    siblingIds: [
      'marianne-hasara',
      'stephen-harold-hasara',
      'ronald-robert-hasara',
      'anthony-hasara',
      'lawrence-hasara',
      'thomas-hasara'
    ],
    sources: [
      {
        id: 'src-bn-1960-g',
        label: 'Bishop Noll Institute 1960 Yearbook',
        url: 'https://archive.org/details/classmates-yearbook-38910-1960-bishop-noll-institute',
        repository: 'Internet Archive'
      }
    ],
    artifactIds: ['art-steve-1950-census'],
    placeIds: ['gary-in']
  },
  {
    id: 'anthony-hasara',
    name: 'Anthony "Tony" Hasara',
    shortName: 'Anthony (Tony) Hasara',
    displayYears: 'b. c. 1947',
    alsoKnownAs: ['Tony Hasara'],
    gender: 'M',
    lineage: 'hasara',
    generation: 0,
    relationToRoot: 'Older Brother of Lawrence Hasara (Child #5 of 7)',
    birthDate: 'c. 1947–1948 (age 2 in April 1950 Census)',
    birthPlace: 'Gary, Lake County, Indiana',
    confidence: 'confirmed',
    summary:
      'Fifth child of Steve & Mary Hasara; recorded as age 2 in the 1950 Gary Census and pictured in the 1965 Bishop Noll Institute yearbook (p. 128).',
    story: [
      'Born around 1947–1948 in Gary, Indiana, Anthony "Tony" Hasara is listed as a two-year-old in the April 1950 Gary Census at 321 Monroe Street.',
      'His senior portrait appears on page 128 of the 1965 Bishop Noll Institute yearbook, and he is named as surviving brother "Tony Hasara" in Stephen’s 2010 obituary.'
    ],
    notes: [
      'Age 2 in April 1950 Census aligns cleanly with graduating Bishop Noll Institute in June 1965.'
    ],
    parentIds: ['steve-george-hasara', 'mary-lukacs'],
    siblingIds: [
      'marianne-hasara',
      'stephen-harold-hasara',
      'ronald-robert-hasara',
      'gerald-hasara',
      'lawrence-hasara',
      'thomas-hasara'
    ],
    sources: [
      {
        id: 'src-bn-1965-a',
        label: 'Bishop Noll Institute 1965 Yearbook, p. 128',
        url: 'https://archive.org/details/classmates-yearbook-34388-1965-bishop-noll-institute',
        repository: 'Internet Archive'
      }
    ],
    artifactIds: ['art-bn1965-anthony', 'art-steve-1950-census'],
    placeIds: ['gary-in']
  },
  {
    id: 'thomas-hasara',
    name: 'Thomas "Tom" Hasara',
    shortName: 'Thomas (Tom) Hasara',
    displayYears: 'Youngest of 7',
    alsoKnownAs: ['Tom Hasara'],
    gender: 'M',
    lineage: 'hasara',
    generation: 0,
    relationToRoot: 'Younger Brother of Lawrence Hasara (Child #7 of 7)',
    birthPlace: 'Gary, Lake County, Indiana',
    confidence: 'confirmed',
    summary:
      'Seventh and youngest child of Steve George Hasara and Mary Marcella Lukacs; married to Elaine.',
    story: [
      'Thomas "Tom" Hasara was the youngest of the seven children born to Steve George Hasara and Mary Marcella Lukacs in Gary, Indiana, following Lawrence.',
      'Named in his brother Stephen Harold Hasara’s 2010 obituary as "Tom Hasara, and wife Elaine."'
    ],
    notes: ['Born after the April 1950 Gary Census alongside brother Lawrence.'],
    parentIds: ['steve-george-hasara', 'mary-lukacs'],
    siblingIds: [
      'marianne-hasara',
      'stephen-harold-hasara',
      'ronald-robert-hasara',
      'gerald-hasara',
      'anthony-hasara',
      'lawrence-hasara'
    ],
    marriageInfo: 'Married Elaine Hasara',
    sources: [
      {
        id: 'src-obit-tom',
        label: '2010 Obituary of Stephen Harold Hasara',
        url: 'https://www.southparkfunerals.com/obituaries/steve-hasara/obituary',
        repository: 'South Park Funeral Home'
      }
    ],
    artifactIds: [],
    placeIds: ['gary-in']
  },

  // =========================================================================
  // SIBLINGS OF CELESTE SOURIS
  // =========================================================================
  {
    id: 'paulette-souris',
    name: 'Paulette (Souris) Horrigan',
    shortName: 'Paulette Souris',
    displayYears: 'Souris Sibling',
    alsoKnownAs: ['Paulette Souris Henry', 'Paulette Horrigan'],
    gender: 'F',
    lineage: 'souris',
    generation: 0,
    relationToRoot: 'Sister of Celeste Souris',
    birthPlace: 'Gary, Lake County, Indiana',
    confidence: 'confirmed',
    summary:
      'Daughter of Steve Peter Souris and Goldie Spaliaras; her June 17, 2004 inquiry to the 379th Bomb Group Association unlocked her father’s complete 8-mission log and 10-man B-17G crew roster.',
    story: [
      'Paulette Souris is the daughter of 2nd Lt. Steve P. Souris and Goldie Spaliaras and sister to Celeste and Peter. Married to Patrick Horrigan (mother of Ryan and Tyler).',
      'Genealogy researchers owe Paulette immense gratitude: on June 17, 2004 (as Paulette Souris Henry), she emailed the 379th Bomb Group Association asking about her father’s "war perils," POW camps, and seven escapes. The Association’s reply the very next day (Search #1203) permanently preserved his full eight combat missions (29–36) and ten-man crew list on the public record.'
    ],
    notes: [
      'See Artifact: 379th BGA "Looking4" Search #1203 (June 17–18, 2004).'
    ],
    parentIds: ['steve-p-souris', 'goldie-spaliaras'],
    siblingIds: ['celeste-souris', 'peter-souris-jr'],
    marriageInfo: 'Married Patrick Horrigan (children: Ryan, Tyler)',
    sources: [
      {
        id: 'src-379-paulette',
        label: '379th BGA Looking4 Search #1203 (June 17–18, 2004)',
        url: 'http://www.379thbga.org/Looking4%201210-1201%20p21.htm',
        repository: '379th Bomb Group Association'
      }
    ],
    artifactIds: ['art-379bga-1203'],
    placeIds: ['gary-in']
  },
  {
    id: 'peter-souris-jr',
    name: 'Peter Souris',
    shortName: 'Peter Souris',
    displayYears: 'Souris Sibling',
    gender: 'M',
    lineage: 'souris',
    generation: 0,
    relationToRoot: 'Brother of Celeste Souris',
    birthPlace: 'Gary, Lake County, Indiana',
    confidence: 'confirmed',
    summary:
      'Son of Steve Peter Souris and Goldie Spaliaras, named in honor of his grandfather Peter Emanuel Souris; married to Lisa (parents of Lauren and Tyler).',
    story: [
      'Peter Souris is the son of Steve Peter Souris and Goldie Spaliaras and brother to Celeste and Paulette, carrying forward the name of his Greek-immigrant grandfather Peter Emanuel Souris.',
      'Married to Lisa, with children Lauren and Tyler.'
    ],
    notes: [
      'Named in his father Lt. Steve P. Souris’s May 2010 obituaries.'
    ],
    parentIds: ['steve-p-souris', 'goldie-spaliaras'],
    siblingIds: ['celeste-souris', 'paulette-souris'],
    marriageInfo: 'Married Lisa (children: Lauren, Tyler)',
    sources: [
      {
        id: 'src-peter-jr-obit',
        label: 'Bradenton Herald Obituary of Lt. Steve P. Souris (May 2010)',
        url: 'https://www.legacy.com/us/obituaries/bradenton/name/steve-souris-obituary?id=9924750',
        repository: 'Legacy.com'
      }
    ],
    artifactIds: [],
    placeIds: ['gary-in']
  },

  // =========================================================================
  // EXTENDED GENERATION 1 SIBLINGS (Aunts & Uncles of Larry & Celeste)
  // =========================================================================
  {
    id: 'sophie-souris-kambesis',
    name: 'Sophie (Souris) Kambis',
    shortName: 'Sophie Souris',
    displayYears: 'c. 1915 – bef. 2010',
    alsoKnownAs: ['Sophie Kambis', 'Sophie Kambesis', 'Sophie Cambis'],
    gender: 'F',
    lineage: 'souris',
    generation: 1,
    relationToRoot: 'Aunt of Celeste Souris (Older Sister of Steve P. Souris)',
    birthDate: 'c. 1915–1917',
    birthPlace: 'Texas (per 1930 Census)',
    deathDate: 'Before 2010',
    residences: ['Texas (birth)', 'Gary, IN', '6145 Noble, Hammond, IN (1942)'],
    confidence: 'confirmed',
    summary:
      'Born in Texas during Peter & Persephone Souris’s pre-Gary stop; named as emergency contact on Peter’s 1942 WWII Draft Card ("Sophie Kambis, 6145 Noble, Hammond, Ind.").',
    story: [
      'Born in Texas around 1915–1917 (confirmed by the 1930 Gary Census), Sophie moved to Gary as a toddler and was photographed around 1924 in the Sts. Constantine & Helen Greek School class alongside siblings Steve and Mary.',
      'Her married address—6145 Noble, Hammond, Indiana—appears in her father’s own handwriting on Box 7 of his 1942 WWII Draft Registration Card.'
    ],
    notes: ['Predeceased brother Steve before April 2010.'],
    parentIds: ['peter-e-souris', 'persephone-souris'],
    siblingIds: ['mary-souris-turpa', 'steve-p-souris', 'irene-k-souris-turpa', 'manuel-p-souris'],
    sources: [
      {
        id: 'src-1930-sophie',
        label: '1930 U.S. Census (Gary, IN) — Texas birthplace',
        url: 'https://www.familysearch.org/ark:/61903/1:1:XH9C-784',
        repository: 'FamilySearch'
      }
    ],
    artifactIds: ['art-peter-souris-wwii-1942'],
    placeIds: ['texas-stop', 'gary-in']
  },
  {
    id: 'mary-souris-turpa',
    name: 'Mary (Souris) Turpa',
    shortName: 'Mary Souris',
    displayYears: 'c. 1915 – bef. 2010',
    gender: 'F',
    lineage: 'souris',
    generation: 1,
    relationToRoot: 'Aunt of Celeste Souris (Older Sister of Steve P. Souris)',
    birthDate: 'c. 1915–1917',
    birthPlace: 'Texas (per 1930 Census)',
    deathDate: 'Before 2010',
    confidence: 'confirmed',
    summary:
      'Born in Texas before the Souris family relocated to Gary, Indiana; photographed in the ~1924 Sts. Constantine & Helen Greek School class alongside siblings Steve and Sophie.',
    story: [
      'Born in Texas around 1915–1917 to Peter Emanuel and Persephone Souris, Mary grew up in Gary’s Greek Orthodox parish and married into the Turpa family.'
    ],
    notes: ['Predeceased brother Steve before April 2010.'],
    parentIds: ['peter-e-souris', 'persephone-souris'],
    siblingIds: ['sophie-souris-kambesis', 'steve-p-souris', 'irene-k-souris-turpa', 'manuel-p-souris'],
    sources: [
      {
        id: 'src-1930-mary',
        label: '1930 U.S. Census (Gary, IN) — Texas birthplace',
        url: 'https://www.familysearch.org/ark:/61903/1:1:XH9C-784',
        repository: 'FamilySearch'
      }
    ],
    artifactIds: [],
    placeIds: ['texas-stop', 'gary-in']
  },
  {
    id: 'irene-k-souris-turpa',
    name: 'Irene K. (Souris) Turpa',
    shortName: 'Irene Souris',
    displayYears: '1920 – 2017',
    gender: 'F',
    lineage: 'souris',
    generation: 1,
    relationToRoot: 'Aunt of Celeste Souris (Sister of Steve P. Souris)',
    birthDate: 'December 5, 1920',
    birthPlace: 'Gary, Lake County, Indiana',
    deathDate: 'February 17, 2017',
    deathPlace: 'Valparaiso, Indiana (age 96)',
    confidence: 'confirmed',
    summary:
      'Horace Mann High School Class of 1938; married George Turpa on June 16, 1946 and lived to age 96.',
    story: [
      'Born December 5, 1920 in Gary, Indiana, Irene graduated from Horace Mann High School in 1938 and married George Turpa on June 16, 1946. Mother of Father George Turpa and Pete Turpa, she lived a vibrant 96 years.'
    ],
    notes: ['Passed away February 17, 2017 in Valparaiso, Indiana.'],
    parentIds: ['peter-e-souris', 'persephone-souris'],
    siblingIds: ['sophie-souris-kambesis', 'mary-souris-turpa', 'steve-p-souris', 'manuel-p-souris'],
    sources: [
      {
        id: 'src-irene-obit',
        label: 'Horace Mann HS In Memory — Irene K. (Souris) Turpa',
        url: 'https://www.alumniclass.com/horace-mann-high-school-horsemen-gary-in/in-memory-view/?p=88532',
        repository: 'AlumniClass'
      }
    ],
    artifactIds: [],
    placeIds: ['gary-in']
  },
  {
    id: 'manuel-p-souris',
    name: 'Manuel P. Souris',
    shortName: 'Manuel Souris',
    displayYears: '1924 – 2013',
    gender: 'M',
    lineage: 'souris',
    generation: 1,
    relationToRoot: 'Uncle of Celeste Souris (Brother of Steve P. Souris)',
    birthDate: 'May 21, 1924',
    birthPlace: 'Gary, Lake County, Indiana',
    deathDate: 'September 3, 2013',
    deathPlace: 'Hobart, Indiana (age 89)',
    occupation: 'WWII U.S. Army Veteran · Co-Owner, Souris Bros Gulf Service Station',
    confidence: 'confirmed',
    summary:
      'Youngest child of Peter & Persephone Souris; enlisted in the U.S. Army at age 17 during WWII and later partnered with brother Steve in Souris Bros Gulf Service Station at 3651 W. 4th Ave., Gary.',
    story: [
      'Born May 21, 1924 in Gary, Manuel P. Souris attended Horace Mann High School and enlisted in the U.S. Army at just 17 during World War II.',
      'After the war, Manuel teamed up with his brother Steve to run Souris Bros Gulf Service Station at 3651 W. 4th Ave., Gary (verified in 1958–1965 directories). He passed away September 3, 2013 in Hobart, Indiana at age 89.'
    ],
    notes: ['Likely named for his father’s middle name, Emanuel (seen on Peter’s 1918 WWI Draft Card).'],
    parentIds: ['peter-e-souris', 'persephone-souris'],
    siblingIds: ['sophie-souris-kambesis', 'mary-souris-turpa', 'steve-p-souris', 'irene-k-souris-turpa'],
    sources: [
      {
        id: 'src-manuel-obit',
        label: 'Gary Post-Tribune Obituary — Manuel P. Souris (Sep 8, 2013)',
        url: 'https://www.legacy.com/us/obituaries/post-tribune/name/manuel-souris-obituary?id=13709379',
        repository: 'Legacy.com'
      }
    ],
    artifactIds: [],
    placeIds: ['gary-in']
  },
  {
    id: 'theresa-lukacs',
    name: 'Theresa L. Lukacs',
    shortName: 'Theresa Lukacs',
    displayYears: 'b. c. 1935',
    gender: 'F',
    lineage: 'lukacs',
    generation: 1,
    relationToRoot: 'Aunt of Lawrence Hasara (Younger Sister of Mary Lukacs)',
    birthDate: 'c. 1935–1936 (age 5 in 1940; age 14 in 1950)',
    birthPlace: 'Indiana',
    confidence: 'confirmed',
    summary:
      'Younger sister of Mary Marcella Lukacs; lived at 1734 Van Buren St. with parents John & Martha Lukacs in 1940 and moved into Steve & Mary Hasara’s 321 Monroe St. home by 1950.',
    story: [
      'Recorded as a five-year-old daughter of John and Martha Lukacs in the 1940 Gary Census (next door to Steve and Mary Hasara) and as "Sister-in-law, age 14" living inside Steve and Mary Hasara’s Monroe Street household in April 1950.'
    ],
    notes: ['Discovered directly via the 1940 and 1950 Gary Census scans.'],
    parentIds: ['john-m-lukacs', 'martha-lukacs'],
    siblingIds: ['mary-lukacs'],
    sources: [
      {
        id: 'src-1950-theresa',
        label: '1950 U.S. Census, Gary, IN (ED 96-35, Sheet 19, Line 26)',
        repository: 'FamilySearch (Artifact Scan)'
      }
    ],
    artifactIds: ['art-steve-1940-census', 'art-steve-1950-census'],
    placeIds: ['gary-in']
  },
  {
    id: 'mary-h-suzich',
    name: 'Mary H. (Hasara) Suzich',
    shortName: 'Mary H. Suzich',
    displayYears: '1904 – 1982',
    gender: 'F',
    lineage: 'hasara',
    generation: 1,
    relationToRoot: 'Aunt of Lawrence Hasara (Sister of Steve G. Hasara)',
    birthDate: 'April 2, 1904',
    birthPlace: 'Pennsylvania',
    deathDate: 'February 16, 1982',
    confidence: 'probable',
    summary: 'Eldest known daughter of John & Anna Hasara; married Rade Suzich in Gary by 1922.',
    story: [
      'Born April 2, 1904, Mary married Rade Suzich and lived at 1646 Massachusetts Street in Gary by 1922.'
    ],
    notes: ['1922 Gary City Directory: "Suzich Rade (Mary H) h 1646 Massachusetts."'],
    parentIds: ['john-hasara', 'anna-pohar'],
    siblingIds: ['steve-george-hasara', 'anna-albertine-hasara', 'agnes-hasara-steffus', 'margaret-hasara-skolak'],
    sources: [],
    artifactIds: [],
    placeIds: ['homestead-pa', 'gary-in']
  },
  {
    id: 'anna-albertine-hasara',
    name: 'Anna Albertine (Hasara) Wirtes / Mears',
    shortName: 'Anna A. Hasara',
    displayYears: '1910 – 1990',
    gender: 'F',
    lineage: 'hasara',
    generation: 1,
    relationToRoot: 'Aunt of Lawrence Hasara (Sister of Steve G. Hasara)',
    birthDate: 'October 3, 1910',
    birthPlace: 'Pennsylvania',
    deathDate: 'December 18, 1990',
    confidence: 'probable',
    summary: 'Daughter of John & Anna Hasara; her child Joe Wirtes posted the 2008 RadixForum family history preserving the Homestead-to-Gary migration.',
    story: [
      'Born October 3, 1910 in Pennsylvania, Anna Albertine Hasara moved with her parents to Gary around 1920. Her son Joe Wirtes shared invaluable family testimony on RadixForum in 2006–2008.'
    ],
    notes: ['Find a Grave lists married name Mears; 2008 forum poster signed as Joe Wirtes.'],
    parentIds: ['john-hasara', 'anna-pohar'],
    siblingIds: ['mary-h-suzich', 'steve-george-hasara', 'agnes-hasara-steffus', 'margaret-hasara-skolak'],
    sources: [
      {
        id: 'src-radix-anna',
        label: 'RadixForum Lopuchov/Haszara Thread (2008)',
        url: 'https://www.radixforum.com/places/lopuchov/surnames/haszara',
        repository: 'RadixForum'
      }
    ],
    artifactIds: [],
    placeIds: ['homestead-pa', 'gary-in']
  },
  {
    id: 'agnes-hasara-steffus',
    name: 'Agnes Frances (Hasara) Steffus',
    shortName: 'Agnes Steffus',
    displayYears: '1913 – 1969',
    gender: 'F',
    lineage: 'hasara',
    generation: 1,
    relationToRoot: 'Aunt of Lawrence Hasara (Sister of Steve G. Hasara)',
    birthDate: '1913',
    birthPlace: 'Pennsylvania',
    deathDate: '1969',
    confidence: 'probable',
    summary: 'Daughter of John & Anna Hasara; married surname Steffus.',
    story: ['Born in 1913 in Pennsylvania to John and Anna (Pohar) Hasara; moved to Gary around 1920.'],
    notes: ['Documented via Find a Grave family links.'],
    parentIds: ['john-hasara', 'anna-pohar'],
    siblingIds: ['mary-h-suzich', 'steve-george-hasara', 'anna-albertine-hasara', 'margaret-hasara-skolak'],
    sources: [],
    artifactIds: [],
    placeIds: ['homestead-pa', 'gary-in']
  },
  {
    id: 'margaret-hasara-skolak',
    name: 'Margaret Martina "Nan" (Hasara) Skolak',
    shortName: 'Margaret Skolak',
    displayYears: '1915 – 1993',
    gender: 'F',
    lineage: 'hasara',
    generation: 1,
    relationToRoot: 'Aunt of Lawrence Hasara (Sister of Steve G. Hasara)',
    birthDate: 'December 18, 1915',
    birthPlace: 'Homestead, Allegheny County, Pennsylvania',
    deathDate: 'May 1, 1993',
    confidence: 'probable',
    summary: 'Born in Homestead, PA in December 1915, helping date the family’s move to Gary to ~1920.',
    story: [
      'Born December 18, 1915 in Homestead, Pennsylvania to John and Anna (Pohar) Hasara, Margaret Martina "Nan" moved to Gary as a young child and married into the Skolak family.'
    ],
    notes: ['Her 1915 Homestead birth confirms the family stayed in Allegheny County through WWI.'],
    parentIds: ['john-hasara', 'anna-pohar'],
    siblingIds: ['mary-h-suzich', 'steve-george-hasara', 'anna-albertine-hasara', 'agnes-hasara-steffus'],
    sources: [
      {
        id: 'src-fag-margaret',
        label: 'Find a Grave Memorial #156210209 — Margaret Martina Skolak',
        url: 'https://www.findagrave.com/memorial/156210209/margaret_martina-skolak',
        repository: 'Find a Grave'
      }
    ],
    artifactIds: [],
    placeIds: ['homestead-pa', 'gary-in']
  }
];

export const PEOPLE_BY_ID: Record<string, Person> = Object.fromEntries(
  PEOPLE.map((p) => [p.id, p])
);

export const HASARA_SEVEN_CHILDREN_IDS = [
  'marianne-hasara',
  'stephen-harold-hasara',
  'ronald-robert-hasara',
  'gerald-hasara',
  'anthony-hasara',
  'lawrence-hasara',
  'thomas-hasara'
] as const;

export const SOURIS_THREE_CHILDREN_IDS = [
  'celeste-souris',
  'paulette-souris',
  'peter-souris-jr'
] as const;
