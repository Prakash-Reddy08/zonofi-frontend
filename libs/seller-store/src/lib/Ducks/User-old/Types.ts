// import {communitiesPayload} from '../Communities/Types';

export interface UserPayload {
  _id: string;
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
  avatar: string;
  localAvatar: string;
  businessType: string | null;
  catagories: string[];
  referralLink: string;
  attributes: attributes;
  communityID: string;
  registeredOn: string | undefined;
  token: string;
  // communityItem: communitiesPayload;
}

export interface attributes {
  userId: string;
  counts: counts;
  location: string[];
}

export interface counts {
  listCount: Number;
  offerReceivedCount: Number;
  rateCardReceivedCount: Number;
  offerCount: Number;
  rateCardCount: Number;
}

interface address {
  _id: string;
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
};

// export interface veriifyOTPPayload {
//   mobile: string;
//   otp: string;
// }
