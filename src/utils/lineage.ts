import { ConfidenceLevel, LineageId } from '../types/genealogy';

export interface LineageStyle {
  label: string;
  hex: string;
  tintHex: string;
  borderHex: string;
  badgeBg: string;
  badgeText: string;
  dotBg: string;
}

export const LINEAGE_STYLES: Record<LineageId, LineageStyle> = {
  hasara: {
    label: 'Hasara Line',
    hex: '#2B5B6C',
    tintHex: '#E7F0F2',
    borderHex: '#BDD1D7',
    badgeBg: 'bg-[#E7F0F2]',
    badgeText: 'text-[#2B5B6C]',
    dotBg: 'bg-[#2B5B6C]'
  },
  lukacs: {
    label: 'Lukacs Line',
    hex: '#B85D3B',
    tintHex: '#F6E9E2',
    borderHex: '#DFBFB1',
    badgeBg: 'bg-[#F6E9E2]',
    badgeText: 'text-[#9B492B]',
    dotBg: 'bg-[#B85D3B]'
  },
  souris: {
    label: 'Souris Line',
    hex: '#26467A',
    tintHex: '#E6ECF5',
    borderHex: '#BCCAE0',
    badgeBg: 'bg-[#E6ECF5]',
    badgeText: 'text-[#26467A]',
    dotBg: 'bg-[#26467A]'
  },
  spaliaras: {
    label: 'Spaliaras Line',
    hex: '#6B7B3C',
    tintHex: '#EEF2E4',
    borderHex: '#CBD4B4',
    badgeBg: 'bg-[#EEF2E4]',
    badgeText: 'text-[#54622D]',
    dotBg: 'bg-[#6B7B3C]'
  },
  pow: {
    label: 'WWII & POW',
    hex: '#9E2A2B',
    tintHex: '#F8E6E6',
    borderHex: '#DFB6B6',
    badgeBg: 'bg-[#F8E6E6]',
    badgeText: 'text-[#9E2A2B]',
    dotBg: 'bg-[#9E2A2B]'
  },
  union: {
    label: 'Hasara & Souris',
    hex: '#524B42',
    tintHex: '#EFE9DD',
    borderHex: '#D5CBB7',
    badgeBg: 'bg-[#EFE9DD]',
    badgeText: 'text-[#4B443B]',
    dotBg: 'bg-[#524B42]'
  }
};

export function getConfidenceBadge(confidence: ConfidenceLevel): {
  label: string;
  className: string;
} {
  switch (confidence) {
    case 'confirmed':
      return {
        label: 'Verified Primary Record',
        className: 'bg-[#EAF2EC] text-[#265B3A] border border-[#C3DEC9]'
      };
    case 'probable':
      return {
        label: 'Probable · Secondary Record',
        className: 'bg-[#F3EFE4] text-[#665E52] border border-[#DDD3BE]'
      };
    case 'lead':
      return {
        label: 'Unverified Lead · Needs Microfilm',
        className: 'bg-[#FDF1DF] text-[#9A5B13] border border-[#EBC993]'
      };
  }
}
