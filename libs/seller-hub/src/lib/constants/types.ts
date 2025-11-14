import { ReactNode } from 'react';

export interface SearchConfig {
  enabled?: boolean;
  showWindow?: boolean;
  setShowWindow?: (val: boolean) => void;
  placeholderText?: string;
  onSearchAction?: () => void;
  customElement?: ReactNode;
  results?: ReactNode;
}
