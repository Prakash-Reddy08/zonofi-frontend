export interface ChannelPayload {
  accessType: string;
  channelName: string;
  contentType: string;
  createdDate: string;
  description: string;
  id: string;
  isDefault: boolean;
  linkedWorkspaceId: string;
  membersCount: {
    count: number;
  };
  ownerId: string;
  signedUrl: {
    presignedUrl: string;
  };
  updatedDate: string;
  workspaceId: string;
  members: members[];
  channelType: string;
}

interface members {
  id: string;
  role: string;
  user: user;
}

interface user {
  address: address;
  city: string;
  email: string;
  firstName: string;
  id: string;
  lastName: string;
  mobile: string;
  profilePic: string;
  subtitle: string;
  userType: string;
}

interface address {
  id: string;
  apartmentName: string;
  buildingTowerName: string;
  city: string;
  county: string;
  flatUnitNumber: string;
  formatted: string;
  neighbourhood: string;
  postcode: string;
  stateDistrict: string;
  suburb: string;
}
