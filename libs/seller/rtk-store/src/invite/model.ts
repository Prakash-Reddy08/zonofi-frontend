export interface TeamInviteResponse {
  message: string;
  teamInvites: TeamInvite[];
}

export interface TeamInvite {
  mobile: string;
  name: string;
  userId: string;
  userRole: string;
  id: string;
  inviteStatus: string;
  cityName: any;
  profilePic: any;
  address: any;
  email: any;
  customerGroups: any[];
  createdDate: string;
  updatedDate: string;
  senderWorkspace: InviteSenderWorkspace;
}

export interface InviteSenderWorkspace {
  id: string;
  spaceName: string;
  userName: string;
  profilePic: any;
  companyName: string;
}
