import { store } from '../root/ReduxStore.store';

export interface UserAuthResponse {
  mobile: string;
  firstName: string;
  lastName: string;
  email?: string;
  id: string;
  role?: string;
  profilePic: string;
  contentType: string;
  systemFirstName: string;
  systemLastName: string;
  city?: string;
  subtitle?: string;
  registeredOn: string;
  address?: string;
  userType: string;
  token: string;
  refreshToken: string;
  isVerified: boolean;
  integrationToken?: string;
  workspaceExists: boolean;
  workspace: Workspace;
}
export interface Workspace {
  id: string;
  spaceName: string;
  location?: string;
  address?: string;
  userId: string;
  createdDate: string;
  updatedDate: string;
  updatedBy?: string;
  profilePic?: string;
  timeZone: string;
  defaultCurrencyCode: string;
  isoLanguageCode?: string;
  isoCountryCode: string;
}


export interface SendOtpResponse {
  status: string;
  attemptsLeft: number;
  loginAttemptsLeftmessage: string;
  otp: number;
}

export interface UserTokens {
  token: string;
  refreshToken:string;
}

export type RootState = ReturnType<typeof store.getState>;
