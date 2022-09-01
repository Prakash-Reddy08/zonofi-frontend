export interface sendOTPPayload {
  mobile: string;
}

export interface verifyOTPPayload {
  mobile: string;
  otp: string;
}
export interface UserPayload {
  isVerified: boolean;
  profilePic: string;
  systemFirstName: string;
  systemLastName: string;
  userType: string;
  id: string;
  mobile: string;
  firstName: string;
  name: string;
  lastName: string;
  company: string;
  subtitle: string;
  email: string;
  isLoggedin: boolean;
  city: string;
  address: address;
  location: string[];
  referralLink: string;
  registeredOn: string | undefined;
  token: string;
  workspaceId: string;
  teamInviteId: string;
  lastMessageTimetoken: string;
  contentType: string;
  integrationToken: string;
  // communityItem: communitiesPayload;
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

// export interface veriifyOTPPayload {
//   mobile: string;
//   otp: string;
// }
