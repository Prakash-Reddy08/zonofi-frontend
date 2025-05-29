import { ChecklistItemSidebar, Expanded } from '@zonofi/seller-rtk-store';

export interface SidebarChecklistProps {
  expanded: Expanded;
  isChecklistCompleted: (item: number) => boolean;
  handleChange: (
    panel: Expanded
  ) => (event: React.SyntheticEvent, isExpanded: boolean) => void;
  checklistData: ChecklistItemSidebar[];
  handleChecklistItemClick: (item: ChecklistItemSidebar) => void;
}
