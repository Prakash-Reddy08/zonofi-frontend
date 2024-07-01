import { AppType } from '@zonofi/zono-money-helpers';

export interface SendOTPResponse {
  status: string;
  attemptsLeft: number;
  resendAttemptsLeft: number;
  loginAttemptsLeftmessage: string;
  otp: string;
  teamInviteId: string;
  message: string;
  statusCode?: number;
}

export interface SendOTPRequest {
  mobile: string;
  loginType?: string;
}

export interface VerifyOTPRequest {
  mobile: string;
  otp: string;
  inviteId: string;
}

export interface VerifyOTPResponse {
  mobile: string;
  name: string;
  userId: string;
  userRole: string;
  id: string;
  inviteStatus: string;
  cityName: string;
  profilePic: string;
  address: string;
  email: string;
  createdDate: string;
  updatedDate: string;
  senderWorkspace: SenderWorkspace;
  token: string;
  refreshToken: string;
  isVerified: boolean;
  integrationToken: string;
  teamInviteId: string;
  alertMessage?: string;
  attemptsLeft?: number | string;
  appType?: AppType;
}

export interface UserToken {
  token: string;
  refreshToken: string;
}

export interface SenderWorkspace {
  id: string;
  spaceName: string;
  userName: string;
  profilePic: string;
  companyName: string;
}
