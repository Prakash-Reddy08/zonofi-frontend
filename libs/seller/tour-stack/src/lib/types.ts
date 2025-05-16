import { Expanded } from '@zonofi/seller-rtk-store';

export interface SidebarCustomerChecklist {
  expanded: Expanded;
  getChecklistItemCompletionStatus: (item: string) => boolean;
  handleChange: (
    panel: Expanded
  ) => (event: React.SyntheticEvent, isExpanded: boolean) => void;
  updatedCachedChecklistItems: string[];
  handleChecklistItemClick: (item: string) => void;
  getActiveChecklistItem: (item: string) => boolean;
}
