import { AppName, DevicePlatform } from '../helpers';
import { Workspace } from '../workspace';

export interface User {
  teamInviteId?: string;
  mobile: string;
  firstName: string;
  lastName: string;
  email?: string;
  id: string;
  role: string;
  profilePic?: string;
  contentType?: string;
  systemFirstName?: string;
  systemLastName?: string;
  city?: string;
  subtitle?: string;
  registeredOn?: string;
  address?: string;
  userType: string;
  token: string;
  refreshToken: string;
  isVerified: boolean;
  integrationToken: string;
  alertMessage?: string;
  attemptsLeft?: number;
  resendAttemptsLeft?: number;
  loginAttemptsLeftmessage?: string;
  lastLoginFailedAttempt?: string;
  uom?: string;
  message?: string;
  timeLeft?: number;
  isEmailVerified?: boolean;
  isPrincipal?: boolean;
  workspaceId?: string;
  workspaceRoles?: string[];
  inviteUserType?: string;
  customerCFADivisions?: ICfaDivision[];
  inviteDetails?: InviteDetails;
  inviteId?: string;
  temptoken?: string;
  isOtpValid?: boolean;
  authChannel?: string;
  mfaAuthChannel?: string;
}
export interface InviteDetails {
  id: string;
  phone: string;
  phone2: string;
  inviteType: string;
  userType?: string;
  isActive: boolean;
  isArchive: boolean;
  senderUserId: string;
  invitedUserId: string;
  senderWorkspaceId: string;
  invitedWorkspaceId: string;
  status: string;
  createdDate: string;
  updatedDate: string;
  inviteDetails: InviteDetaills;
}

export interface InviteDetaills {
  id: string;
  distributorCode: string;
  stateId: string;
  state: { stateCode: string };
}
export interface ICfaDivision {
  id: string;
  cfaDivisionCode: string;
  state: string;
  name: string;
  divisions: IDivision[];
}

export interface IDivision {
  id: string;
  code: string;
  name: string;
  headDivisionId: string;
}

export interface SendOTPRequest {
  mobile?: string;
  authChannel?: 'email' | 'mobile';
  email?: string;
}

export interface VerifyOTPRequest {
  mobile?: string;
  authChannel?: 'email' | 'mobile';
  email?: string;
  otp: string;
  mfaStatus: boolean;
  forPrincipalInvite?: boolean;
  fcmEnabled?: boolean;
}

export interface SendOTPResponse {
  mfaStatus: boolean;
  authChannel: string;
  channel: OTPResponseChannel;
  mobile: OTPResponse;
  email: OTPResponse;
  temptoken: string;
}

export interface OTPResponseChannel {
  isEmailAvailable: boolean;
  isPhoneAvailable: boolean;
}

export interface OTPResponse {
  resendOtpCount: number;
  lastResendAttempt: string;
  message: string;
  attemptsLeft: number;
  timeLeft: number;
  resendAttemptsLeft: number;
  uom: string;
  email?: string;
  userId?: string;
  sendOtp: boolean;
  otp: number;
  status: string;
  communicationUp: boolean;
  tempToken?: string;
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
  sellerWorkspaceId: string;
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

export interface loginOnBehalfRequest {
  mobile: string;
}

export interface UserSendOtpRequest {
  authChannel?: string;
  mobile?: string;
  userId?: string;
  loginType?: string;
  email?: string;
}

export interface UserSendOtpResponse {
  message: string;
  status: string;
  otp: string;
}

interface WorkspaceRole {
  id: string;
  createdDate: string;
  updatedDate: string;
  title: string;
  slug: string;
  isActive: boolean;
  description: string;
  isSeller: boolean;
  isBuyer: boolean;
  parentRoleId: string | null;
}

export interface WorkspaceRoleEntry {
  startDate: string;
  endDate: string;
  id?: string;
  cfaId: string | null;
  userType: string;
  workspace: Workspace;
  workspaceRole: WorkspaceRole;
}
