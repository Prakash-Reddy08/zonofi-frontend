import {
  ChannelType,
  GroupSubTypeEnum,
  GroupTypeEnum,
} from '@zonofi/seller-rtk-store';

export interface GroupType {
  title: string;
  description: string;
  channelType: GroupTypeEnum | null;
  channelSubType: GroupSubTypeEnum | null;
  icon: string;
}

export interface GroupTypeConfig {
  id: string;
  title: string;
  description: string;
  channelType: GroupTypeEnum | null;
  channelSubType?: GroupSubTypeEnum | null;
  icon: string;
  enabled?: boolean;
  platform?: 'internal' | 'whatsapp' | 'broadcast';
  platFormHeader?: string;
}

export interface GroupDetails {
  groupName: string;
  channelType: GroupTypeEnum | null;
  channelSubType?: GroupSubTypeEnum | null;
  description: string;
}
