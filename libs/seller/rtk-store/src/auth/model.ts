export interface VerifyOTPResponse {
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
