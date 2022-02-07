import { store } from '../store/ReduxStore.store';

export interface UserAuthResponse {
  address: string;
  city: string;
  contentType: string;
  email: string;
  firstName: string;
  id: string;
  integrationToken: string;
  isVerified: boolean;
  lastName: string;
  mobile: string;
  profilePic: string;
  refreshToken: string;
  registeredOn: string;
  role: string;
  subtitle: string;
  systemFirstName: string;
  systemLastName: string;
  token: string;
  userType: string;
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
