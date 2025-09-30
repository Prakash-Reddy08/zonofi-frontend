export interface Customer {
  id?: string;
  token?: string;
  refreshToken?: string;
  inviteDetails: {
    name?: string;
    companyName?: string;
  };
  senderWorkspace?: {};
  senderUserId?: string;
  companyName?: string;
}
