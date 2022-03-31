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
  workspace?: Workspace;
}

export interface Workspace {
  id: string;
  spaceName: string;
  location: number[];
  address?: any;
  userId: string;
  createdDate: Date;
  updatedDate: Date;
  updatedBy?: any;
  profilePic?: any;
  timeZone: string;
  defaultCurrencyCode: string;
  isoLanguageCode?: any;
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
