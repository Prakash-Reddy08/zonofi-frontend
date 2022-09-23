export interface UserModel {
  mobile: string;
  firstName: string;
  lastName: string;
  email: string;
  id: string;
  profilePic: string;
  contentType: string;
  systemFirstName: string;
  systemLastName: string;
  city: string;
  subtitle: string;
  company: string;
  name: string;
  registeredOn: string | undefined;
  address: address;
  userType: string;
  token: string;
  isVerified: boolean;
  integrationToken: null;
  workspaceId: string;
  lastMessageTimetoken: string;
  avatar: avatar;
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

interface avatar {
  mediaID: string;
  channelID: string;
  userID: string;
  mimeType: string;
  contentUrl: string;
  contentType: string;
  isLoading: boolean;
  localPath: string;
  storageStatus: string;
  messageID: string;
}
