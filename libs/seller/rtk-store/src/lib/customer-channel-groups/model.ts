import { OldChannel } from '../../lib';

export interface CustomerChannelGroupModel {
  customerGroupId: string;
  createdDate: string;
  id: string;
  name: string;
  updatedBy: string;
  updatedDate: string;
  workspaceId: string;
  channels: OldChannel[];
  customerGroups: CustomerChannelGroupModel[];
  isParent?: boolean;
  unreadMessageCount?: number;
}
