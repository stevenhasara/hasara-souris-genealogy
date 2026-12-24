export type ViewId = 'tree' | 'artifacts' | 'timeline' | 'places' | 'summary';

export type LineageId = 'hasara' | 'lukacs' | 'souris' | 'spaliaras' | 'union' | 'pow';

export type ConfidenceLevel = 'confirmed' | 'probable' | 'lead';

export interface SourceCitation {
  id: string;
  label: string;
  url?: string;
  repository?: string;
  recordId?: string;
}

export interface Person {
  id: string;
  name: string;
  shortName: string;
  displayYears: string;
  alsoKnownAs?: string[];
  gender: 'M' | 'F';
  lineage: LineageId;
  generation: 0 | 1 | 2 | 3; // 0 = Root Couple (Larry & Celeste), 1 = Parents, 2 = Grandparents, 3 = Great-Grandparents / Leads
  relationToRoot: string;
  birthDate?: string;
  birthPlace?: string;
  deathDate?: string;
  deathPlace?: string;
  burialPlace?: string;
  occupation?: string;
  residences?: string[];
  confidence: ConfidenceLevel;
  summary: string;
  story: string[];
  notes: string[];
  parentIds?: string[];
  spouseIds?: string[];
  siblingIds?: string[];
  childrenIds?: string[];
  marriageInfo?: string;
  militaryBadge?: string;
  militarySummary?: {
    branch: string;
    rank: string;
    asn: string;
    unit: string;
    aircraft: string;
    base: string;
    macr: string;
    powCamps: string;
    awards: string[];
  };
  sources: SourceCitation[];
  artifactIds: string[];
  placeIds: string[];
}

export interface BoundingBox {
  id: string;
  label: string;
  extractedText: string;
  significance: string;
  /** Coordinates in percentage (0–100) relative to full image width/height */
  x: number;
  y: number;
  w: number;
  h: number;
  accent?: 'hasara' | 'lukacs' | 'souris' | 'spaliaras' | 'pow' | 'amber';
}

export type ArtifactCategory =
  | 'Hasara Line'
  | 'Souris Line'
  | 'WWII & POW'
  | 'Yearbooks & Directories';

export interface Artifact {
  id: string;
  catalogCode: string;
  title: string;
  shortTitle: string;
  date: string;
  sortYear: number;
  category: ArtifactCategory;
  lineage: LineageId;
  archiveSource: string;
  imagePath?: string; // Relative to public/, e.g. /artifacts/hasara/...
  fullResPath?: string; // Optional high-res link (e.g. 5.4MB MACR)
  htmlDocPath?: string; // Optional HTML correspondence document
  documentType: 'primary-scan' | 'yearbook' | 'directory' | 'photo' | 'correspondence' | 'context-lead';
  badgeText: string;
  summary: string;
  transcription: string[];
  significance: string;
  boundingBoxes: BoundingBox[];
  personIds: string[];
  placeIds: string[];
  sources: SourceCitation[];
}

export type TimelineEraId =
  | 'old-world'
  | 'ellis-steel'
  | 'gary-boom'
  | 'wwii-pow'
  | 'postwar-legacy';

export interface TimelineEvent {
  id: string;
  date: string;
  sortKey: number; // e.g., 19431009
  yearLabel: string;
  era: TimelineEraId;
  title: string;
  subtitle?: string;
  description: string;
  lineage: 'hasara' | 'souris' | 'wwii' | 'union';
  isStory: boolean;
  confidence: ConfidenceLevel;
  placeId?: string;
  placeLabel: string;
  personIds: string[];
  artifactIds: string[];
  sourceUrl?: string;
  sourceLabel?: string;
}

export interface PlaceEventSummary {
  year: string;
  title: string;
  personId?: string;
  personName: string;
  lineage: LineageId;
}

export interface Place {
  id: string;
  number: number; // 1–13 verified locations
  name: string;
  shortName: string;
  region: string;
  country: string;
  dateSpan: string;
  lat: number;
  lng: number;
  lineage: LineageId;
  headline: string;
  description: string;
  addresses?: string[];
  events: PlaceEventSummary[];
  personIds: string[];
  artifactIds: string[];
  sources: SourceCitation[];
}

export interface RouteArc {
  id: 'hasara-migration' | 'souris-migration' | 'wwii-pow';
  label: string;
  subtitle: string;
  color: string;
  dashArray?: string;
  segments: Array<{
    fromPlaceId: string;
    toPlaceId: string;
    label: string;
    curveOffset?: number; // degrees to bend curve nicely
  }>;
}

export interface CrewMember {
  position: string;
  name: string;
  rank: string;
  serial: string;
  hometown: string;
  powCamp: string;
  isSteve?: boolean;
  note?: string;
}

export interface CombatMission {
  missionNumber: number;
  date: string;
  target: string;
  country: string;
  aircraft: string;
  outcome: string;
  isFinal?: boolean;
}

export interface BoxingBout {
  date: string;
  opponent: string;
  venue: string;
  result: 'WIN' | 'LOSS' | 'DRAW';
  method: string;
  note?: string;
}

export interface OpenLead {
  id: string;
  title: string;
  lineage: LineageId;
  status: string;
  summary: string;
  nextStep: string;
  sourceUrl?: string;
  sourceLabel?: string;
}
