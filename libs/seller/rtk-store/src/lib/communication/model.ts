export interface AddChannelMemberRequest {
  userId: string;
  workspaceId: string;
  channelId: string;
  customerIds: string[];
  memberIds: string[];
}

export interface CreateChannelRequest {
  channelName: string;
  workspaceId: string;
  inviteId: string;
  emojiIconId?: string;
}