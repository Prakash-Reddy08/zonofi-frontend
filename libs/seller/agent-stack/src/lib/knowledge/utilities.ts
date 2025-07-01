import React from 'react';
import { SHARED_SVGS } from '@zonofi/shared';

// Group extensions by icon to reduce repetition
export const extensionIconGroups = [
  { extensions: ['doc', 'docx', 'txt'], icon: SHARED_SVGS.DocumentColor },
  { extensions: ['xls', 'xlsx', 'csv'], icon: SHARED_SVGS.DocumentIcon },
  { extensions: ['pdf'], icon: SHARED_SVGS.PdfIcon },
];

export const getDocumentIcon = (ext: string) => {
  if (!ext || typeof ext !== 'string') return SHARED_SVGS.DocumentColor;
  const normalizedExt = ext.trim().toLowerCase();
  const group = extensionIconGroups.find((g) =>
    g.extensions.includes(normalizedExt)
  );
  return group ? group.icon : SHARED_SVGS.DocumentColor;
};
