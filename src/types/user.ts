// Enum untuk gender
export enum Gender {
  MALE = 'male',
  FEMALE = 'female'
}

// Enum untuk status
export enum Status {
  ACTIVE = 'active',
  INACTIVE = 'inactive'
}

// Interface untuk User
export interface User {
  id: string;
  name: string;
  email: string;
  gender: Gender;
  status: Status;
}

// Interface untuk request pembuatan user baru
export interface CreateUserRequest {
  name: string;
  email: string;
  gender: Gender;
  status: Status;
}

// Interface untuk response API
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}

// Type untuk response list users
export type UsersResponse = ApiResponse<User[]>;

// Type untuk response single user
export type UserResponse = ApiResponse<User>; 