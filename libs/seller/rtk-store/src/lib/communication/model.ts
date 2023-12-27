export interface AddChannelMemberRequest {
  userId: string;
  workspaceId: string;
  channelId: string;
  customerIds?: string[];
  memberIds?: string[];
}
