import { BoxingBout, CombatMission, CrewMember, OpenLead } from '../types/genealogy';

export const B17_CREW: CrewMember[] = [
  {
    position: 'Pilot',
    name: 'James K. "Jim" Lash',
    rank: '2nd Lt.',
    serial: 'O-737972',
    hometown: 'Seattle, WA',
    powCamp: 'Stalag Luft I (Barth-Vogelsang)'
  },
  {
    position: 'Co-Pilot',
    name: 'Eugene M. "Gene" Zepek',
    rank: '2nd Lt.',
    serial: 'O-680794',
    hometown: 'North Irwin, PA',
    powCamp: 'Stalag Luft III (Sagan) → Nuremberg-Langwasser',
    note: 'Spelled "Zepak" in 379th BGA reply; NARA POW file confirms Long March transfer'
  },
  {
    position: 'Navigator',
    name: 'Kerwin O. Butler',
    rank: '2nd Lt.',
    serial: 'O-669985',
    hometown: 'Enid, OK',
    powCamp: 'Stalag Luft III (Sagan)',
    note: 'April 1943 uniform portrait preserved in American Air Museum (UPL 36382)'
  },
  {
    position: 'Bombardier',
    name: 'Steve P. Souris',
    rank: '2nd Lt.',
    serial: 'O-738592',
    hometown: 'Gary, IN',
    powCamp: 'Stalag Luft III (Center) → Nuremberg → Stalag VII-A (Moosburg)',
    isSteve: true,
    note: 'POW 18 months (Oct 9, 1943 – May 1945); remembered for 7 daring escapes; Prisoner of War Medal'
  },
  {
    position: 'Radio Operator',
    name: 'John F. Howell',
    rank: 'T/Sgt.',
    serial: '33272926',
    hometown: 'Meadville, PA',
    powCamp: 'Stalag 17B (Krems-Gneixendorf)'
  },
  {
    position: 'Flight Engineer / Top Turret',
    name: 'Ralph J. Blair',
    rank: 'S/Sgt.',
    serial: '37303719',
    hometown: 'Glenwood, MN',
    powCamp: 'POW (camp not specified in BGA roster)'
  },
  {
    position: 'Ball Turret Gunner',
    name: 'James F. "Jim" Culley',
    rank: 'S/Sgt.',
    serial: '33249718',
    hometown: 'Cresson, PA',
    powCamp: 'Stalag 17B'
  },
  {
    position: 'Right Waist Gunner',
    name: 'Benjamin B. "Ben" Irvin',
    rank: 'T/Sgt.',
    serial: '34036658',
    hometown: 'Concord, NC',
    powCamp: 'Stalag 17B'
  },
  {
    position: 'Left Waist Gunner',
    name: 'Lawrence L. "Larry" Preston',
    rank: 'S/Sgt.',
    serial: '35516465',
    hometown: 'Cleveland, OH',
    powCamp: 'Stalag Luft III'
  },
  {
    position: 'Tail Gunner',
    name: 'John J. Reggie',
    rank: 'S/Sgt.',
    serial: '13116380',
    hometown: 'Swoyersville, PA',
    powCamp: 'Stalag 17B'
  }
];

export const COMBAT_MISSIONS: CombatMission[] = [
  {
    missionNumber: 29,
    date: 'September 9, 1943',
    target: 'Vitry-en-Artois — Airdrome',
    country: 'France',
    aircraft: '525th BS B-17 (serial unrecorded)',
    outcome: 'Returned to RAF Kimbolton'
  },
  {
    missionNumber: 30,
    date: 'September 16, 1943',
    target: 'Nantes — Ball Bearing Plant',
    country: 'France',
    aircraft: '525th BS B-17 (serial unrecorded)',
    outcome: 'Returned to RAF Kimbolton'
  },
  {
    missionNumber: 31,
    date: 'September 23, 1943',
    target: 'Nantes / Rennes — Shipping & Airfield',
    country: 'France',
    aircraft: '525th BS B-17 (serial unrecorded)',
    outcome: 'Returned to RAF Kimbolton'
  },
  {
    missionNumber: 32,
    date: 'September 27, 1943',
    target: 'Emden — Port Area',
    country: 'Germany',
    aircraft: '525th BS B-17 (serial unrecorded)',
    outcome: 'Returned to RAF Kimbolton'
  },
  {
    missionNumber: 33,
    date: 'October 2, 1943',
    target: 'Emden — Port Area',
    country: 'Germany',
    aircraft: '525th BS B-17 (serial unrecorded)',
    outcome: 'Returned to RAF Kimbolton'
  },
  {
    missionNumber: 34,
    date: 'October 4, 1943',
    target: 'Frankfurt — Rail Transport & Screw Factory',
    country: 'Germany',
    aircraft: '525th BS B-17 (serial unrecorded)',
    outcome: 'Returned to RAF Kimbolton'
  },
  {
    missionNumber: 35,
    date: 'October 8, 1943',
    target: 'Bremen — U-Boat Pens ("Black Week" Day 1)',
    country: 'Germany',
    aircraft: '525th BS B-17 (serial unrecorded)',
    outcome: 'Returned to RAF Kimbolton'
  },
  {
    missionNumber: 36,
    date: 'October 9, 1943',
    target: 'Anklam — Arado Flugzeugwerke Aircraft Plant ("Black Week" Day 2)',
    country: 'Germany',
    aircraft: 'B-17G-10-DL #42-37728 (FR-G)',
    outcome: 'Hit by flak; crashed near Odense, Denmark at 12:35 hrs (MACR #1045). All 10 crew survived as POWs.',
    isFinal: true
  }
];

export const BOXING_BOUTS: BoxingBout[] = [
  {
    date: 'Nov 30, 1936',
    opponent: 'Tony Michaels',
    venue: 'Marigold Gardens, Chicago, IL',
    result: 'WIN',
    method: 'TKO',
    note: 'Pro debut (age 18)'
  },
  {
    date: 'Jan 18, 1937',
    opponent: 'Tommy Howell',
    venue: 'Marigold Gardens, Chicago, IL',
    result: 'LOSS',
    method: 'Points'
  },
  {
    date: 'Jun 14, 1937',
    opponent: 'George White',
    venue: 'Marigold Gardens Outdoor Arena, Chicago, IL',
    result: 'WIN',
    method: 'Points'
  },
  {
    date: 'Dec 1, 1939',
    opponent: 'Bob Furey',
    venue: 'White City Arena, Chicago, IL',
    result: 'WIN',
    method: 'KO'
  },
  {
    date: 'Dec 15, 1939',
    opponent: 'Harry Tunero',
    venue: 'White City Arena, Chicago, IL',
    result: 'WIN',
    method: 'KO'
  },
  {
    date: 'Dec 29, 1939',
    opponent: 'Jack Penneau',
    venue: 'Civic Center, Hammond, IN',
    result: 'WIN',
    method: 'Points'
  },
  {
    date: 'Feb 12, 1940',
    opponent: 'Johnny Rock',
    venue: 'Civic Center, Hammond, IN',
    result: 'WIN',
    method: 'TKO'
  },
  {
    date: 'Feb 26, 1940',
    opponent: 'Eddie Kozole',
    venue: 'Marigold Gardens, Chicago, IL',
    result: 'LOSS',
    method: 'Points'
  },
  {
    date: 'Mar 1, 1940',
    opponent: 'Carl Schumacher',
    venue: 'Auditorium, Milwaukee, WI',
    result: 'WIN',
    method: 'Points'
  },
  {
    date: 'Apr 5, 1940',
    opponent: 'George Feltes',
    venue: 'White City Arena, Chicago, IL',
    result: 'DRAW',
    method: 'Points',
    note: 'Final documented pro bout before WWII service'
  }
];

export const OPEN_RESEARCH_LEADS: OpenLead[] = [
  {
    id: 'lead-peter-1944-nat',
    title: 'Peter E. Souris — 1944 Hammond Naturalization Petition (Confirm Greek Hometown)',
    lineage: 'souris',
    status: 'Open Primary Lead',
    summary:
      'While Peter’s 1942 WWII Draft Card tantalizingly writes "Cythira, Greece" (Kythira island) in Box 6, pulling the full image of his 1944 Hammond, Indiana naturalization petition will confirm his exact Greek village, immigration ship, arrival port, and wife Persephone’s maiden name.',
    nextStep: 'Order or view the full microfilm image linked under FamilySearch ARK QVM8-WFHS (Hammond, Lake County, IN, 1944).',
    sourceUrl: 'https://www.familysearch.org/ark:/61903/1:1:QVM8-WFHS',
    sourceLabel: 'FamilySearch Record QVM8-WFHS'
  },
  {
    id: 'lead-tulcik-1880-film',
    title: 'Tulčík 1880 Catholic Baptism & 1879 Marriage Microfilm (János Haszara & Mária Fedor)',
    lineage: 'hasara',
    status: 'Unverified Lead',
    summary:
      'FamilySearch Tree 273M-TRN connects John George Hasara (b. Jul 25, 1880, Tulčík) to János Haszara (b. 1856) & Mária Fedor (b. 1859, m. Nov 13, 1879). Five younger siblings (1882–1894) are indexed in Tulčík Catholic registers, but the 1879 marriage and July 1880 baptism pages are unindexed.',
    nextStep: 'Browse raw FamilySearch microfilm pages of Slovakia Church and Synagogue Books for Tulčík (Prešov District), Roman Catholic baptisms July 1880 & marriages Nov 1879.',
    sourceUrl: 'https://www.familysearch.org/en/tree/person/details/273M-TRN',
    sourceLabel: 'FamilySearch Tree 273M-TRN'
  },
  {
    id: 'lead-macr-pages-2-6',
    title: 'MACR #1045 Pages 2–6 & MIS-X POW Escape Interrogation File (Steve P. Souris)',
    lineage: 'pow',
    status: 'Archives II Request',
    summary:
      'NARA’s M1380 microfiche filmed only the cover sheet of MACR 1045 (annotated "/ 6", indicating a 6-page report). Pages 2–6 (eyewitness statements of the Oct 9, 1943 shootdown and crash map) plus Steve’s POW debriefing/escape reports ("7 daring escapes") are held at NARA College Park.',
    nextStep: 'Submit a reference request to National Archives at College Park (Archives II) citing RG 92, MACR 1045 (NAID 90900598, 6 pages) and 2nd Lt. Steve T./P. Souris, ASN 0-738592.',
    sourceUrl: 'https://catalog.archives.gov/id/90900598',
    sourceLabel: 'NARA Catalog NAID 90900598'
  },
  {
    id: 'lead-gokart-memory',
    title: 'Family Oral History Check — Go-Kart Track & Anna Pohar’s Village',
    lineage: 'spaliaras',
    status: 'Family Inquiry',
    summary:
      'Directories confirm Souris Bros Gulf Service Station at 3651 W. 4th Ave. (1958–c.1966), leaving open the family recollection of a Lake County go-kart track. On the Hasara side, Anna Pohar’s exact village in Hungary/Slovakia and John & Anna’s 3 unnamed children (of 8) remain to be documented.',
    nextStep: 'Ask Celeste Hasara or uncle Peter Souris about the go-kart track memory; pull Anna (Pohar) Hasara’s 1947 Indiana death certificate and the 1910/1920 Munhall census.'
  }
];
