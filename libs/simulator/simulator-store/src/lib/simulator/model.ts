export interface Customer {
  channelId?: string;
  companyName?: string;
  id?: string;
  inviteDetails: {
    name?: string;
    companyName?: string;
  };
  refreshToken?: string;
  senderUserId?: string;
  senderWorkspace?: {};
  token?: string;
}
