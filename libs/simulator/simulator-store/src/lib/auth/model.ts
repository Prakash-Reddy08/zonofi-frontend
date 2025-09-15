export enum AppName {
  SIMULATOR = 'SIMULATOR',
  CS_APP = 'CS_APP',
}

export enum DevicePlatform {
  ANDROID = 'ANDROID',
  IOS = 'IOS',
  WEB = 'WEB',
  APP = 'APP',
}

export interface User {
  mobile: string;
  firstName: string;
  lastName: string;
  email?: string;
  id: string;
  role: string;
  profilePic?: string;
  userType: string;
  token: string;
  refreshToken: string;
  isVerified: boolean;
  integrationToken: string;
  workspaceId?: string;
  workspaceRoles?: string[];
  userProfile?: string;
  loggedInOnBehalfData: {
    isLoggedInOnBehalf: boolean;
    supportUserToken: string;
    supportUserRefereshToken: string;
    workspaceId: string;
  };
}

export interface SendOTPRequest {
  mobile: string;
  appName: AppName;
  devicePlatform: DevicePlatform;
}

export interface SendOTPResponse {
  message: string;
  statusCode: number;
  timeLeft?: number;
  attemptsLeft?: number;
}

export interface VerifyOTPRequest {
  mobile: string;
  otp: string;
  appName: AppName;
  devicePlatform: DevicePlatform;
}

export interface UserTokens {
  token: string;
  refreshToken: string;
}

export interface ResendOTPRequest {
  mobile: string;
  appName: AppName;
  devicePlatform: DevicePlatform;
}

export interface ResendOTPResponse {
  message: string;
  statusCode: number;
  timeLeft?: number;
  resendAttemptsLeft?: number;
}
