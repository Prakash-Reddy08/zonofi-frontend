import { useState, useCallback } from 'react';

// eslint-disable-next-line @typescript-eslint/no-empty-interface
export interface UseGenerateTableHeader {
  columnName: string;
  columnValue: unknown;
}

export function useGenerateTableHeader(columnName: string, columnValue: unknown): UseGenerateTableHeader {

  

  return {columnName, columnValue}
}

export default useGenerateTableHeader;
