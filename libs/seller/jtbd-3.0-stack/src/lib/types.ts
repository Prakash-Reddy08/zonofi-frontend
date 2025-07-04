import {
  ChecklistItemSidebar,
  Expanded,
  JTBDGroupData,
} from '@zonofi/seller-rtk-store';

export interface SidebarChecklistProps {
  expanded: Expanded;
  isChecklistCompleted: (item: number) => boolean;
  handleChange: (
    panel: Expanded
  ) => (event: React.SyntheticEvent, isExpanded: boolean) => void;
  checklistData: ChecklistItemSidebar[];
  handleChecklistItemClick: (item: ChecklistItemSidebar) => void;
}

export interface ChecklistProps {
  checklistData: JTBDGroupData;
  expanded: number;
  handleChange: (
    panel: number
  ) => (event: React.SyntheticEvent, isExpanded: boolean) => void;
  handleItemClick: (path: string) => void;
}
