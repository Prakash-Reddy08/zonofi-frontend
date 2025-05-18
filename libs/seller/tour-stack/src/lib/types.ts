import { Expanded } from '@zonofi/seller-rtk-store';

export interface SidebarChecklistProps {
  expanded: Expanded;
  isChecklistCompleted: (item: string) => boolean;
  handleChange: (
    panel: Expanded
  ) => (event: React.SyntheticEvent, isExpanded: boolean) => void;
  checklistData: any[];
  handleChecklistItemClick: (item: string) => void;
  getActiveChecklistItem: (item: string) => boolean;
}
