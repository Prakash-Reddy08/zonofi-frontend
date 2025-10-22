export interface FirebaseTourProgress {
  id: string;
  status: string;
  order: number;
  createdAt: string;
  category: string;
  templateId: string;
  title: string;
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

export enum InfoModalEnum {
  ZO_SYNC_INFO_MODAL = 'zo_sync_info_modal',
  ZO_SYNC_PURCHACE_NUDGE_MODAL = 'zo_sync_purchace_nudge_modal',
}
