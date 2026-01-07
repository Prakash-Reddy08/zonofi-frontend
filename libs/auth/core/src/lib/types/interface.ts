import { SerializedError } from '@reduxjs/toolkit';
import { FetchBaseQueryError } from '@reduxjs/toolkit/dist/query';

export type AuthChannel = 'mobile' | 'email';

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

interface InviteDetails {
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

interface InviteDetaills {
  id: string;
  distributorCode: string;
  stateId: string;
  state: { stateCode: string };
  email?: string;
}

export interface MutationState {
  error?: FetchBaseQueryError | SerializedError;
  isLoading: boolean;
  isUninitialized: boolean;
  isSuccess: boolean;
  isError: boolean;
  status: 'uninitialized' | 'pending' | 'fulfilled' | 'rejected';
  reset: () => void;
}

export interface OTPResponseChannel {
  isEmailAvailable: boolean;
  isPhoneAvailable: boolean;
}

export interface OTPResponseEmail {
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

export interface OTPResponseMobile {
  resendOtpCount: number;
  lastResendAttempt: string;
  message: string;
  attemptsLeft: number;
  timeLeft: number;
  resendAttemptsLeft: number;
  uom: string;
  sendOtp: boolean;
  otp: number;
  status: string;
  communicationUp: boolean;
}

export interface ResendOTPMutationState extends MutationState {
  data?: ResendOTPResponse;
}

export interface ResendOTPResponse {
  resendOtpCount: number;
  lastResendAttempt: string;
  uom: string;
  sendOtp: boolean;
  communicationUp: boolean;
  message?: string;
  timeLeft?: number;
  status: string;
  attemptsLeft: number;
  resendAttemptsLeft: number;
  loginAttemptsLeftMessage: string;
  otp: number;
}

export interface ResendOTPRequest {
  mobile?: string;
  authChannel?: AuthChannel;
  email?: string;
  inviteId?: string;
}

export interface SendOTPMutationState extends MutationState {
  data?: SendOTPResponse;
}

export interface SendOTPResponse {
  mfaStatus: boolean;
  channel: OTPResponseChannel;
  mobile: OTPResponseMobile;
  email: OTPResponseEmail;
  resendOtpCount?: number;
  lastResendAttempt?: string;
  uom?: string;
  sendOtp?: boolean;
  communicationUp?: boolean;
  message?: string;
  timeLeft?: number;
  status?: string;
  attemptsLeft?: number;
  resendAttemptsLeft?: number;
  loginAttemptsLeftMessage?: string;
  otp: number;
  temptoken: string;
}

export interface SendOTPRequest {
  mobile?: string;
  authChannel?: AuthChannel;
  email?: string;
  inviteId?: string;
  doCreateUser?: boolean;
  message?: string;
}

export interface UserData {
  newUser?: boolean;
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
  userProfile?: string;
  loggedInOnBehalfData: {
    isLoggedInOnBehalf: boolean;
    supportUserToken: string;
    supportUserRefereshToken: string;
    workspaceId: string;
  };
  cfaIDs?: string[];
}

export interface VerifyOTPMutationState extends MutationState {
  data?: UserData;
}

export interface VerifyOTPRequest {
  mobile?: string;
  authChannel?: AuthChannel;
  email?: string;
  otp: string;
  mfaStatus: boolean;
  fcmEnabled?: boolean;
}
