export interface FirebaseTourProgress {
  id: string;
  status: string;
  order: number;
  createdAt: string;
  category: string;
  templateId: string;
  title: string;
}

export interface JTBDTourData {
  title: string;
  groups: JTBDGroupData[];
}

export interface JTBDGroupData {
  title: string;
  order: number;
  items: JTBDItemData[];
}

export interface JTBDItemData {
  title: string;
  order: number;
  event: string;
  isCompleted?: boolean;
  navigateUrl?: string;
  tooltipConfig?: string;
}

export type Expanded = 'panel1' | 'panel2' | 'panel3' | 'panel4' | null;

export interface ChecklistItemSidebar {
  id: string;
  title: string;
  isCompleted: boolean;
  buttonName: string;
  order: number;
  startCaseName: string;
  imageKey: string;
}
