import { AppName, DevicePlatform } from '@zonofi/shared';

export interface User {
  mobile: string;
  firstName: string;
  lastName: string;
  email: string;
  id: string;
  role: string;
  profilePic: string;
  contentType: string;
  systemFirstName: string;
  systemLastName: string;
  city: string;
  subtitle: string;
  registeredOn: string;
  address: string;
  userType: string;
  token: string;
  refreshToken: string;
  isVerified: boolean;
  integrationToken: string;
  alertMessage?: string;
  attemptsLeft?: number;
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
export interface SendOTPRequest {
  mobile: string;
}

export interface VerifyOTPRequest {
  mobile: string;
  otp: string;
}

export interface SendOTPResponse {
  status: string;
  attemptsLeft: number;
  resendAttemptsLeft: number;
  loginAttemptsLeftMessage: string;
  otp: number;
}

export interface UserTokens {
  token: string;
  refreshToken: string;
}

export interface FCMTokenRequest {
  appName: AppName;
  deviceId?: string;
  token: string;
  userId: string;
  workspaceId?: string;
  devicePlatform: DevicePlatform;
}
export interface FCMTokenResponse {
  appName: string;
  deviceId: string;
  token: string;
  inviteId: string;
  workspaceId: string;
  devicePlatform: string;
  lastUpdatedTime: string;
  id: string;
  createdDate: string;
  updatedDate: string;
  statusCode: number;
  responseStatus: string;
}

export interface UpdateUserRequest {
  integrationToken: string;
  id: string;
  contentType?: string;
}

export interface UpdateUserResponse  {
  response: unknown,
  userObj: UpdateUserRequest
}