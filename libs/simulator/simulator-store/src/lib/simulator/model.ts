export interface RegisteredCustomer {
  channelId?: string;
  companyName?: string;
  id?: string;
  inviteDetails: {
    name?: string;
    companyName?: string;
  };
  refreshToken?: string;
  senderUserId?: string;
  senderWorkspace?: { id?: string };
  token?: string;
}
