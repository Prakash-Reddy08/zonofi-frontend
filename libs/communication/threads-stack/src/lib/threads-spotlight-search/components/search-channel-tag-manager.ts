// ----------------------------------------------------------
// STATIC COLORS PER SUBTYPE

import { SHARED_SVGS } from '@zonofi/shared';

// ----------------------------------------------------------
const subTypeColors: Record<string, string> = {
  null: '#FFEBC2', // Customer Thread
  THT: '#FFB3B3', // Issue Thread
  THG: '#B3C6FF', // Internal Thread
  INT: '#CCEFE0', // WAHA Internal Group
  CUST: '#C2DBFF', // WAHA Customer Group
  MKTG: '#E3D0FF', // WAHA Marketing Group
  BROD: '#FFD6E0', // WAGR Broadcast Thread
  CAPI: '#D6FFD6', // WAGR CloudAPI Thread
};

// ----------------------------------------------------------
// LABELS PER SUBTYPE
// ----------------------------------------------------------
const subTypeLabels: Record<string, string> = {
  null: 'Thread',
  THT: 'Issue Thread',
  THG: 'Internal Thread',
  INT: 'Internal Com',
  CUST: 'Customer Com',
  MKTG: 'Marketing Com',
  BROD: 'Broadcast Thread',
  CAPI: 'CloudAPI Thread',
};

// ----------------------------------------------------------
// ICONS PER SUBTYPE
// ----------------------------------------------------------
const subTypeIcons: Record<string, string> = {
  null: SHARED_SVGS.customerThreadIcon,
  THT: SHARED_SVGS.searchThreadCUST,
  THG: SHARED_SVGS.searchThreadCUST,
  INT: SHARED_SVGS.SearchGroupIcon,
  CUST: SHARED_SVGS.searchThreadCUST,
  MKTG: SHARED_SVGS.SearchCustomerThread,
  BROD: SHARED_SVGS.SearchGroupIcon,
  CAPI: SHARED_SVGS.SearchGroupIcon,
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
