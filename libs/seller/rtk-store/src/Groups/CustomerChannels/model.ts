import { Channel } from '../../channels';

export interface CustomerGroupChannelModel {
  createdDate: string;
  id: string;
  name: string;
  updatedBy: string;
  updatedDate: string;
  workspaceId: string;
  channels: Channel[];
  customerGroups: [];
  isParent?: boolean;
}
