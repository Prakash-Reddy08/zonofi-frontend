export interface CreateUserRequest {
  firstName: string;
  id: string;
  email?: string;
}

export interface CreateUserResponse {
  firstName: string;
  id: string;
  email?: string;
  updatedAt: string;
  isProfileUpdate: boolean;
}
