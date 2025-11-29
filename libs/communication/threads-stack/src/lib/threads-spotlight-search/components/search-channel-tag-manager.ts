// ----------------------------------------------------------
// STATIC COLORS PER SUBTYPE

import { SHARED_SVGS } from '@zonofi/shared';

// ----------------------------------------------------------
const subTypeColors: Record<string, string> = {
  null: '#FFE4B5', // Customer Thread
  THT: '#FFB3B3', // Issue Thread
  THG: '#B3C6FF', // Internal Thread
  INT: '#C5E1FF', // WAHA Internal Group
  CUST: '#C1F5D2', // WAHA Customer Group
  MKTG: '#F3C8FF', // WAHA Marketing Group
  BROD: '#FFD6E0', // WAGR Broadcast Thread
  CAPI: '#D6FFD6', // WAGR CloudAPI Thread
};

// ----------------------------------------------------------
// LABELS PER SUBTYPE
// ----------------------------------------------------------
const subTypeLabels: Record<string, string> = {
  null: 'Customer Thread',
  THT: 'Issue Thread',
  THG: 'Internal Thread',
  INT: 'Internal Group',
  CUST: 'Customer Group',
  MKTG: 'Marketing Group',
  BROD: 'Broadcast Thread',
  CAPI: 'CloudAPI Thread',
};

// ----------------------------------------------------------
// ICONS PER SUBTYPE
// ----------------------------------------------------------
const subTypeIcons: Record<string, string> = {
  null: '',
  THT: '',
  THG: '',
  INT: '',
  CUST: '',
  MKTG: '',
  BROD: '',
  CAPI: '',
};

// ----------------------------------------------------------
// MAIN FUNCTION: RETURNS STATIC COLOR + LABEL + ICON
// ----------------------------------------------------------
export function getTagStyle(subtype: string | null) {
  const key = subtype ?? 'null';

  return {
    bgColor: subTypeColors[key] ?? '#E0E0E0', // static color (subType only)
    label: subTypeLabels[key] ?? 'Unknown',
    icon: subTypeIcons[key] ?? '/icons/default.png',
  };
}
