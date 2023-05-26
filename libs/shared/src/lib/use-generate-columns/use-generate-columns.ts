import { any } from 'prop-types';
import { useState, useCallback } from 'react';

// eslint-disable-next-line @typescript-eslint/no-empty-interface
export interface UseGenerateColumns {
  columns: {id: string; }[];
}

export function useGenerateColumns(rowData: any): UseGenerateColumns {
  const rowElement = rowData[0];
  const columns: { id: string; }[] = [];
  Object.keys(rowElement).forEach(key => {
    columns.push({
      id: key,
    })



  })

  return { columns};
}

export default useGenerateColumns;
