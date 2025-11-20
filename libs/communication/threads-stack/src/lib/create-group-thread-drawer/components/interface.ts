import { GroupTypeEnum } from '@zonofi/seller-rtk-store';

export interface GroupType {
  title: string;
  description: string;
  groupType: GroupTypeEnum | null;
  icon: string;
}

export interface GroupDetails {
  groupName: string;
  grouptype: GroupTypeEnum | null;
  description: string;
}
