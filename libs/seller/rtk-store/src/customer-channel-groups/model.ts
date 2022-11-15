import { Channel } from '../channels';

export interface CustomerChannelGroupModel {
  customerGroupId: string;
  createdDate: string;
  id: string;
  name: string;
  updatedBy: string;
  updatedDate: string;
  workspaceId: string;
  channels: Channel[];
  customerGroups: CustomerChannelGroupModel[];
  isParent?: boolean;
  unreadMessageCount?: number;
}
